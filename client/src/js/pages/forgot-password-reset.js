import { authService } from '../api/auth.service.js';
import { escapeHtml } from '../utils/html.js';
import { t, getLanguage, renderLanguageSwitcher, bindLanguageSwitcher } from '../i18n/translations.js';
import {
    initPasswordToggle,
    initPasswordStrength,
    initPasswordRequirements
} from '../utils/form-utils.js';

const PASSWORD_POLICY = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,128}$/;

export function renderForgotPasswordResetPage(_params, lifecycle) {
    const app = document.getElementById('app');
    const lang = getLanguage();

    const resetToken = sessionStorage.getItem('resetToken');
    if (!resetToken) {
        window.router.navigate('/forgot-password');
        return;
    }

    const identifier = sessionStorage.getItem('resetIdentifier') || 'your account';

    app.innerHTML = `
        <div class="auth-page">
            <div class="auth-container">
                <div class="auth-card">
                    <div class="auth-header-actions">
                        <a href="/login" class="auth-back-link" data-i18n="auth.backLogin">${t('auth.backLogin', lang)}</a>
                        ${renderLanguageSwitcher(lang, 'light')}
                    </div>
                    <h2 class="auth-title" data-i18n="forgot.title">${t('forgot.title', lang)}</h2>
                    <p class="auth-subtitle">Enter your new password for <strong>${escapeHtml(identifier)}</strong></p>

                    <form id="resetPasswordForm" class="auth-form">
                        <div class="form-group">
                            <label for="password">New Password *</label>
                            <div class="password-input-wrapper">
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    class="form-input"
                                    placeholder="Create a strong password"
                                    autocomplete="new-password"
                                    required
                                    minlength="8"
                                    maxlength="128"
                                />
                                <button type="button" class="password-toggle" id="togglePassword" tabindex="-1" title="Show password">
                                    <span class="toggle-icon">👁️</span>
                                </button>
                            </div>
                            <div id="passwordStrength" style="display: none; margin-top: 8px;">
                                <div class="password-strength">
                                    <div class="password-strength-bar"></div>
                                </div>
                                <div class="password-strength-text"></div>
                            </div>
                            <div class="password-requirements" id="passwordRequirements">
                                <small>Password must contain:</small>
                                <ul>
                                    <li>At least 8 characters</li>
                                    <li>One uppercase and one lowercase letter</li>
                                    <li>One number</li>
                                    <li>One special character (@$!%*?&)</li>
                                </ul>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="confirmPassword">Confirm Password *</label>
                            <div class="password-input-wrapper">
                                <input
                                    type="password"
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    class="form-input"
                                    placeholder="Re-enter your password"
                                    autocomplete="new-password"
                                    required
                                />
                                <button type="button" class="password-toggle" id="toggleConfirmPassword" tabindex="-1" title="Show password">
                                    <span class="toggle-icon">👁️</span>
                                </button>
                            </div>
                        </div>

                        <div id="errorMessage" class="error-message" style="display: none;"></div>

                        <button type="submit" class="btn btn-primary btn-block" id="resetBtn">
                            <span class="btn-text" data-i18n="forgot.resetBtn">${t('forgot.resetBtn', lang)}</span>
                            <span class="btn-loader" style="display: none;">
                                <span class="spinner"></span> ${t('forgot.resetting', lang)}
                            </span>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    `;

    bindLanguageSwitcher(app, lifecycle);
    initPasswordToggle('password', 'togglePassword');
    initPasswordToggle('confirmPassword', 'toggleConfirmPassword');
    initPasswordStrength('password', 'passwordStrength');
    initPasswordRequirements('password', 'passwordRequirements');

    const form = document.getElementById('resetPasswordForm');
    const resetBtn = document.getElementById('resetBtn');
    const btnText = resetBtn.querySelector('.btn-text');
    const btnLoader = resetBtn.querySelector('.btn-loader');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const errorMsg = document.getElementById('errorMessage');

        errorMsg.style.display = 'none';

        if (password !== confirmPassword) {
            errorMsg.textContent = 'Passwords do not match';
            errorMsg.style.display = 'block';
            return;
        }

        if (!PASSWORD_POLICY.test(password)) {
            errorMsg.textContent = 'Password must be 8-128 characters and include uppercase, lowercase, a number, and a special character (@$!%*?&).';
            errorMsg.style.display = 'block';
            return;
        }

        resetBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline-flex';

        try {
            await authService.resetPassword(resetToken, password);

            sessionStorage.removeItem('resetIdentifier');
            sessionStorage.removeItem('resetToken');
            sessionStorage.removeItem('resetOTP');
            sessionStorage.removeItem('otpExpiry');
            sessionStorage.removeItem('otpVerified');

            window.appFeedback.notify('Password reset successfully. You can now sign in with your new password.', { type: 'success' });
            window.router.navigate('/login');
        } catch (error) {
            errorMsg.textContent = error?.response?.data?.message || 'Unable to reset password. Your reset link may have expired.';
            errorMsg.style.display = 'block';
        } finally {
            resetBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoader.style.display = 'none';
        }
    });
}
