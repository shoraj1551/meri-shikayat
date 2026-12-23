/**
 * Notification Service
 * Handles email notifications for admin approval/rejection workflows.
 */

import logger from '../utils/logger.js';
import { sendEmail } from './email.service.js';

const getClientBaseUrl = () => {
    const raw = process.env.CLIENT_URL || process.env.CORS_ORIGIN?.split(',')[0]?.trim() || 'http://localhost:3000';
    return raw.replace(/\/+$/, '');
};

const escapeHtml = (value) => String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

/**
 * Send approval notification to admin
 * @param {Object} admin - Admin object
 * @param {String} role - Assigned role
 */
export const sendAdminApprovalEmail = async (admin, role) => {
    try {
        const loginUrl = `${getClientBaseUrl()}/admin/login`;
        const safeRole = String(role || 'viewer').toUpperCase();
        const text = [
            `Dear ${admin.firstName} ${admin.lastName},`,
            '',
            'Congratulations! Your admin account has been approved.',
            '',
            `Admin ID: ${admin.adminId}`,
            `Email: ${admin.email}`,
            `Assigned Role: ${safeRole}`,
            'Status: Active',
            '',
            `Login to the admin portal at: ${loginUrl}`,
            '',
            'Best regards,',
            'Meri Shikayat Team'
        ].join('\n');

        const html = `
            <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px">
                <h2>Admin Account Approved</h2>
                <p>Dear ${escapeHtml(admin.firstName)} ${escapeHtml(admin.lastName)},</p>
                <p>Your administrator account has been approved.</p>
                <ul>
                    <li><strong>Admin ID:</strong> ${escapeHtml(admin.adminId)}</li>
                    <li><strong>Assigned Role:</strong> ${escapeHtml(safeRole)}</li>
                    <li><strong>Status:</strong> Active</li>
                </ul>
                <p><a href="${escapeHtml(loginUrl)}">Sign in to the admin portal</a> and complete 2-step OTP verification.</p>
                <p>Best regards,<br>Meri Shikayat Team</p>
            </div>
        `;

        const result = await sendEmail({
            to: admin.email,
            subject: 'Your Admin Account Has Been Approved - Meri Shikayat',
            text,
            html
        });

        logger.info('Admin approval notification processed', {
            adminId: admin.adminId,
            emailDomain: String(admin.email || '').split('@')[1],
            role: safeRole,
            delivered: result.success
        });

        return result;
    } catch (error) {
        logger.error('Error sending approval notification', { error: error.message });
        return { success: false, message: 'Failed to send notification' };
    }
};

/**
 * Send rejection notification to admin
 * @param {Object} admin - Admin object
 * @param {String} reason - Rejection reason
 */
export const sendAdminRejectionEmail = async (admin, reason) => {
    try {
        const appliedDate = new Date(admin.createdAt).toLocaleDateString('en-IN');
        const text = [
            `Dear ${admin.firstName} ${admin.lastName},`,
            '',
            'We regret to inform you that your admin account application has been rejected.',
            '',
            `Admin ID: ${admin.adminId}`,
            `Application Date: ${appliedDate}`,
            `Reason: ${reason}`,
            '',
            'Best regards,',
            'Meri Shikayat Team'
        ].join('\n');

        const html = `
            <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px">
                <h2>Admin Application Update</h2>
                <p>Dear ${escapeHtml(admin.firstName)} ${escapeHtml(admin.lastName)},</p>
                <p>Your administrator account application could not be approved at this time.</p>
                <ul>
                    <li><strong>Admin ID:</strong> ${escapeHtml(admin.adminId)}</li>
                    <li><strong>Application Date:</strong> ${escapeHtml(appliedDate)}</li>
                </ul>
                <p><strong>Reason:</strong> ${escapeHtml(reason)}</p>
                <p>Best regards,<br>Meri Shikayat Team</p>
            </div>
        `;

        const result = await sendEmail({
            to: admin.email,
            subject: 'Admin Account Application Status - Meri Shikayat',
            text,
            html
        });

        logger.info('Admin rejection notification processed', {
            adminId: admin.adminId,
            emailDomain: String(admin.email || '').split('@')[1],
            delivered: result.success
        });

        return result;
    } catch (error) {
        logger.error('Error sending rejection notification', { error: error.message });
        return { success: false, message: 'Failed to send notification' };
    }
};
