import { authService } from '../api/auth.service.js';
import { escapeHtml } from '../utils/html.js';
import { t, getLanguage, renderLanguageSwitcher, bindLanguageSwitcher } from '../i18n/translations.js';

export function renderForgotPasswordPage(_params, lifecycle) {
    const app = document.getElementById('app');
    const lang = getLanguage();

    app.innerHTML = `
        <div class="auth-page">
            <div class="auth-container">
                <div class="auth-card">
                    <div class="auth-header-actions">
                        <a href="/login" class="auth-back-link" data-i18n="auth.backLogin">${t('auth.backLogin', lang)}</a>
                        ${renderLanguageSwitcher(lang, 'light')}
                    </div>
                    <h2 class="auth-title" data-i18n="forgot.title">${t('forgot.title', lang)}</h2>
                    <p class="auth-subtitle" data-i18n="forgot.subtitle">${t('forgot.subtitle', lang)}</p>

                    <form id="forgotPasswordForm" class="auth-form" autocomplete="on">
                        <div class="form-group">
                            <label for="identifier" data-i18n="login.identifier">${t('login.identifier', lang)}</label>
                            <input
                                type="text"
                                id="identifier"
                                name="identifier"
                                class="form-input"
                                placeholder="${t('login.identifierPlaceholder', lang)}"
                                autocomplete="username"
                                required
                            />
                            <small class="form-hint" data-i18n="forgot.hint">${t('forgot.hint', lang)}</small>
                        </div>

                        <div id="errorMessage" class="error-message" style="display: none;"></div>
                        <div id="successMessage" class="success-message" style="display: none;"></div>

                        <button type="submit" class="btn btn-primary btn-block" id="resetBtn">
                            <span class="btn-text" data-i18n="forgot.send">${t('forgot.send', lang)}</span>
                            <span class="btn-loader" style="display: none;">
                                <span class="spinner"></span> ${t('forgot.sending', lang)}
                            </span>
                        </button>
                    </form>

                    <p class="auth-footer">
                        <span data-i18n="forgot.remember">${t('forgot.remember', lang)}</span>
                        <a href="/login" class="auth-link" data-i18n="nav.login">${t('nav.login', lang)}</a>
                    </p>
                </div>
            </div>
        </div>
    `;

    bindLanguageSwitcher(app, lifecycle);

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
