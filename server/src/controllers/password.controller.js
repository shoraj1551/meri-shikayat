/**
 * Password Reset Controller
 * Handles forgot password flow: request OTP, verify OTP, reset password
 */

import User from '../models/User.js';
import { generateOTP, hashOTP, verifyOTP, getOTPExpiry, isOTPExpired, isMaxAttemptsExceeded } from '../services/otp.service.js';
import { generateResetToken, verifyResetToken } from '../services/token.service.js';
import { sendPasswordResetOTP, sendPasswordResetConfirmation } from '../services/email.service.js';
import { sendOTPSMS } from '../services/sms.service.js';
import logger from '../utils/logger.js';
import { logAuth } from '../services/audit.service.js';

/**
 * @route   POST /api/auth/forgot-password
 * @desc    Request password reset OTP
 * @access  Public
 */
export async function requestPasswordReset(req, res) {
    try {
        const { identifier } = req.body;

        if (!identifier) {
            return res.status(400).json({
                success: false,
                message: 'Email or phone number is required'
            });
        }

        // Find user by email or phone
        const user = await User.findOne({
            $or: [
                { email: identifier.toLowerCase() },
                { phone: identifier }
            ]
        });

        // Always return success (don't reveal if user exists - security)
        const genericResponse = {
            success: true,
            message: 'If an account exists with this identifier, you will receive an OTP shortly',
            data: {
                expiresIn: 600 // 10 minutes in seconds (updated from 5)
            }
        };

        if (!user) {
            // Log potential account enumeration attempt
            logger.security('Password reset requested for non-existent account', {
                identifier: identifier.substring(0, 3) + '***', // Partial identifier for security
                ip: req.ip,
                userAgent: req.get('user-agent')
            });

            return res.status(200).json(genericResponse);
        }

        // Enforce per-account cooldown between OTP requests (IP rate limiting is enforced on the route)
        const cooldownMs = 60 * 1000;
        if (user.lastPasswordResetRequest && (Date.now() - user.lastPasswordResetRequest.getTime()) < cooldownMs) {
            logger.security('Password reset cooldown active', {
                userId: user._id,
                email: user.email,
                ip: req.ip
            });

            return res.status(429).json({
                success: false,
                message: 'Please wait a moment before requesting another OTP.'
            });
        }

        // Generate OTP
        const otp = generateOTP();
        const hashedOTP = await hashOTP(otp);

        // Update user with OTP
        user.passwordResetOTP = hashedOTP;
        user.passwordResetOTPExpiry = getOTPExpiry();
        user.passwordResetAttempts = 0;
        user.lastPasswordResetRequest = new Date();
        await user.save();

        // Log security event
        logger.security('Password reset OTP generated', {
            userId: user._id,
            email: user.email,
            expiresAt: user.passwordResetOTPExpiry,
            ip: req.ip
        });

        // Send OTP via email or SMS
        if (user.email) {
            await sendPasswordResetOTP(user.email, otp, user.firstName);
            logger.info(`Password Reset OTP sent to ${user.email}`);
        } else if (user.phone) {
            await sendOTPSMS(user.phone, otp);
            logger.info('Password Reset OTP dispatched via SMS', { userId: user._id });
        } else {
            logger.warn('No contact method available for password reset OTP', { userId: user._id });
        }

        res.status(200).json(genericResponse);
    } catch (error) {
        logger.error('Error in requestPasswordReset', {
            error: error.message,
            stack: error.stack,
            ip: req.ip
        });

        res.status(500).json({
            success: false,
            message: 'Server error. Please try again later.'
        });
    }
}

/**
 * @route   POST /api/auth/verify-reset-otp
 * @desc    Verify OTP and get reset token
 * @access  Public
 */
export async function verifyResetOTP(req, res) {
    try {
        const { identifier, otp } = req.body;

        if (!identifier || !otp) {
            return res.status(400).json({
                success: false,
                message: 'Identifier and OTP are required'
            });
        }

        // Find user
        const user = await User.findOne({
            $or: [
                { email: identifier.toLowerCase() },
                { phone: identifier }
            ]
        });

        if (!user || !user.passwordResetOTP) {
            return res.status(400).json({
                success: false,
                message: 'Invalid or expired OTP'
            });
        }

        // Check if max attempts exceeded
        if (isMaxAttemptsExceeded(user.passwordResetAttempts)) {
            user.passwordResetOTP = undefined;
            user.passwordResetOTPExpiry = undefined;
            user.passwordResetAttempts = 0;
            await user.save();

            return res.status(400).json({
                success: false,
                message: 'Maximum OTP verification attempts exceeded. Please request a new OTP.'
            });
        }

        // Check if OTP expired
        if (isOTPExpired(user.passwordResetOTPExpiry)) {
            return res.status(400).json({
                success: false,
                message: 'OTP has expired. Please request a new one.'
            });
        }

        // Verify OTP
        const isValid = await verifyOTP(otp, user.passwordResetOTP);

        if (!isValid) {
            user.passwordResetAttempts += 1;
            await user.save();

            return res.status(400).json({
                success: false,
                message: `Invalid OTP. ${5 - user.passwordResetAttempts} attempts remaining.`
            });
        }

        // OTP verified - generate temporary reset token
        const resetToken = generateResetToken(user._id);

        // Clear OTP (it's been used)
        user.passwordResetOTP = undefined;
        user.passwordResetOTPExpiry = undefined;
        user.passwordResetAttempts = 0;
        await user.save();

        res.status(200).json({
            success: true,
            message: 'OTP verified successfully',
            data: {
                resetToken
            }
        });
    } catch (error) {
        logger.error('Error in verifyResetOTP', { error: error.message, stack: error.stack });
        res.status(500).json({
            success: false,
            message: 'Server error. Please try again later.'
        });
    }
}

/**
 * @route   POST /api/auth/reset-password
 * @desc    Reset password with reset token
 * @access  Public
 */
export async function resetPassword(req, res) {
    try {
        const { resetToken, newPassword } = req.body;

        if (!resetToken || !newPassword) {
            return res.status(400).json({
                success: false,
                message: 'Reset token and new password are required'
            });
        }

        // Validate password strength
        if (newPassword.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Password must be at least 8 characters long'
            });
        }

        // Verify reset token
        let decoded;
        try {
            decoded = verifyResetToken(resetToken);
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: 'Invalid or expired reset token'
            });
        }

        // Find user
        const user = await User.findById(decoded.userId).select('+password');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Update password
        user.password = newPassword;
        user.lastPasswordChange = new Date();
        user.tokenVersion = (user.tokenVersion || 0) + 1;

        // Invalidate all refresh tokens (force re-login on all devices)
        user.refreshTokens = [];

        await user.save();

        // Log password reset
        await logAuth('change_password', user._id, req, {
            method: 'reset',
            email: user.email,
            phone: user.phone
        });

        // Send confirmation email
        if (user.email) {
            await sendPasswordResetConfirmation(user.email, user.firstName);
        }

        res.status(200).json({
            success: true,
            message: 'Password reset successful. Please login with your new password.'
        });
    } catch (error) {
        logger.error('Error in resetPassword', { error: error.message, stack: error.stack });
        res.status(500).json({
            success: false,
            message: 'Server error. Please try again later.'
        });
    }
}
