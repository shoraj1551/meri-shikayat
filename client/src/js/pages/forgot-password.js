import { authService } from '../api/auth.service.js';
import { escapeHtml } from '../utils/html.js';

export function renderForgotPasswordPage() {
    const app = document.getElementById('app');

    app.innerHTML = `
        <div class="auth-page">
            <div class="auth-container">
                <div class="auth-card">
                    <div class="auth-header-actions">
                        <a href="/login" class="auth-back-link">← Back to Login</a>
                    </div>
                    <h2 class="auth-title">Reset Your Password</h2>
                    <p class="auth-subtitle">Enter your email or phone number to receive a verification code</p>

                    <form id="forgotPasswordForm" class="auth-form" autocomplete="on">
                        <div class="form-group">
                            <label for="identifier">Email or Phone Number</label>
                            <input
                                type="text"
                                id="identifier"
                                name="identifier"
                                class="form-input"
                                placeholder="your@email.com or 10-digit phone"
                                autocomplete="username"
                                required
                            />
                            <small class="form-hint">We'll send a 6-digit OTP to reset your password</small>
                        </div>

                        <div id="errorMessage" class="error-message" style="display: none;"></div>
                        <div id="successMessage" class="success-message" style="display: none;"></div>

                        <button type="submit" class="btn btn-primary btn-block" id="resetBtn">
                            <span class="btn-text">Send Reset Code</span>
                            <span class="btn-loader" style="display: none;">
                                <span class="spinner"></span> Sending...
                            </span>
                        </button>
                    </form>

                    <p class="auth-footer">
                        Remember your password?
                        <a href="/login" class="auth-link">Login here</a>
                    </p>
                </div>
            </div>
        </div>
    `;

    const form = document.getElementById('forgotPasswordForm');
    const resetBtn = document.getElementById('resetBtn');
    const btnText = resetBtn.querySelector('.btn-text');
    const btnLoader = resetBtn.querySelector('.btn-loader');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const identifier = document.getElementById('identifier').value.trim();
        const errorMsg = document.getElementById('errorMessage');
        const successMsg = document.getElementById('successMessage');

        errorMsg.style.display = 'none';
        successMsg.style.display = 'none';

        if (!identifier) {
            errorMsg.textContent = 'Please enter your email or phone number.';
            errorMsg.style.display = 'block';
            return;
        }

        resetBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline-flex';

        try {
            const response = await authService.requestPasswordReset(identifier);
            const expiresInSeconds = Number(response?.data?.expiresIn) || 600;

            sessionStorage.setItem('resetIdentifier', identifier);
            sessionStorage.setItem('otpExpiry', String(Date.now() + expiresInSeconds * 1000));
            sessionStorage.removeItem('resetToken');
            sessionStorage.removeItem('resetOTP');
            sessionStorage.removeItem('otpVerified');

            successMsg.innerHTML = `
                <strong>Code Sent!</strong><br>
                If an account exists for <strong>${escapeHtml(identifier)}</strong>, a 6-digit OTP has been sent.
            `;
            successMsg.style.display = 'block';

            window.router.navigate('/forgot-password-verify');
        } catch (error) {
            errorMsg.textContent = error?.response?.data?.message || 'Unable to send reset code right now. Please try again.';
            errorMsg.style.display = 'block';
        } finally {
            resetBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoader.style.display = 'none';
        }
    });

    app.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            window.router.navigate(link.getAttribute('href'));
        });
    });
}
