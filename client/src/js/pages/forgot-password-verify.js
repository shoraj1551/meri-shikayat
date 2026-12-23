import { authService } from '../api/auth.service.js';
import { escapeHtml } from '../utils/html.js';
import { t, getLanguage, renderLanguageSwitcher, bindLanguageSwitcher } from '../i18n/translations.js';

export function renderForgotPasswordVerifyPage(_params, lifecycle) {
    const app = document.getElementById('app');
    const lang = getLanguage();

    const identifier = sessionStorage.getItem('resetIdentifier');
    if (!identifier) {
        window.router.navigate('/forgot-password');
        return;
    }

    app.innerHTML = `
        <div class="auth-page">
            <div class="auth-container">
                <div class="auth-card">
                    <div class="auth-header-actions">
                        <a href="/forgot-password" class="auth-back-link" data-i18n="auth.back">${t('auth.back', lang)}</a>
                        ${renderLanguageSwitcher(lang, 'light')}
                    </div>
                    <h2 class="auth-title" data-i18n="forgot.verifyTitle">${t('forgot.verifyTitle', lang)}</h2>
                    <p class="auth-subtitle">Enter the 6-digit code sent to <strong>${escapeHtml(identifier)}</strong></p>

                    <form id="verifyOtpForm" class="auth-form">
                        <div class="form-group">
                            <label for="otp">Enter OTP</label>
                            <input
                                type="text"
                                id="otp"
                                name="otp"
                                class="form-input"
                                placeholder="000000"
                                maxlength="6"
                                pattern="[0-9]{6}"
                                inputmode="numeric"
                                autocomplete="one-time-code"
                                required
                                style="text-align: center; font-size: 1.5rem; letter-spacing: 0.5rem;"
                            />
                        </div>

                        <div class="otp-timer" id="otpTimer">
                            <span class="timer-icon">⏱️</span>
                            <span class="timer-text">OTP expires in <strong id="timerCount">10:00</strong></span>
                        </div>

                        <div id="errorMessage" class="error-message" style="display: none;"></div>

                        <button type="submit" class="btn btn-primary btn-block" id="verifyBtn">
                            <span class="btn-text" data-i18n="forgot.verifyBtn">${t('forgot.verifyBtn', lang)}</span>
                            <span class="btn-loader" style="display: none;">
                                <span class="spinner"></span> ${t('forgot.verifying', lang)}
                            </span>
                        </button>

                        <button type="button" class="btn-resend-otp" id="resendOtpBtn" disabled>
                            <span class="resend-icon">🔄</span> <span data-i18n="forgot.resend">${t('forgot.resend', lang)}</span>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    `;

    bindLanguageSwitcher(app, lifecycle);
    const timerCount = document.getElementById('timerCount');
    const resendBtn = document.getElementById('resendOtpBtn');
    const parsedExpiry = parseInt(sessionStorage.getItem('otpExpiry'), 10);
    const expiryTime = Number.isFinite(parsedExpiry) ? parsedExpiry : Date.now() + 600 * 1000;
    let timeLeft = Math.max(0, Math.floor((expiryTime - Date.now()) / 1000));

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainder = seconds % 60;
        return `${minutes}:${remainder.toString().padStart(2, '0')}`;
    };

    const markExpired = () => {
        timerCount.textContent = 'Expired';
        timerCount.style.color = '#ef4444';
        resendBtn.disabled = false;
        resendBtn.style.opacity = '1';
    };

    let timerInterval = null;
    if (timeLeft <= 0) {
        markExpired();
    } else {
        timerCount.textContent = formatTime(timeLeft);
        const tickTimer = () => {
            timeLeft--;
            if (timeLeft <= 0) {
                if (timerInterval) clearInterval(timerInterval);
                markExpired();
                return;
            }
            timerCount.textContent = formatTime(timeLeft);
        };
        timerInterval = lifecycle ? lifecycle.setInterval(tickTimer, 1000) : setInterval(tickTimer, 1000);
    }

    const form = document.getElementById('verifyOtpForm');
    const verifyBtn = document.getElementById('verifyBtn');
    const btnText = verifyBtn.querySelector('.btn-text');
    const btnLoader = verifyBtn.querySelector('.btn-loader');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const enteredOtp = document.getElementById('otp').value.trim();
        const errorMsg = document.getElementById('errorMessage');
        errorMsg.style.display = 'none';

        if (!/^\d{6}$/.test(enteredOtp)) {
            errorMsg.textContent = 'Please enter a valid 6-digit OTP.';
            errorMsg.style.display = 'block';
            return;
        }

        if (timeLeft <= 0) {
            errorMsg.textContent = 'OTP has expired. Please request a new one.';
            errorMsg.style.display = 'block';
            return;
        }

        verifyBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline-flex';

        try {
            const response = await authService.verifyResetOtp(identifier, enteredOtp);
            const resetToken = response?.data?.resetToken;
            if (!resetToken) {
                throw new Error('Missing reset token in server response');
            }

            sessionStorage.setItem('resetToken', resetToken);
            sessionStorage.removeItem('resetOTP');
            sessionStorage.removeItem('otpVerified');
            window.router.navigate('/forgot-password-reset');
        } catch (error) {
            errorMsg.textContent = error?.response?.data?.message || 'Invalid or expired OTP. Please try again.';
            errorMsg.style.display = 'block';
        } finally {
            verifyBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoader.style.display = 'none';
        }
    });

    resendBtn.addEventListener('click', async () => {
        const errorMsg = document.getElementById('errorMessage');
        errorMsg.style.display = 'none';
        resendBtn.disabled = true;

        try {
            const response = await authService.requestPasswordReset(identifier);
            const expiresInSeconds = Number(response?.data?.expiresIn) || 600;
            sessionStorage.setItem('otpExpiry', String(Date.now() + expiresInSeconds * 1000));
            window.appFeedback.notify('A new OTP has been sent if an account exists.', { type: 'success' });
            window.router.navigate('/forgot-password-verify');
        } catch (error) {
            errorMsg.textContent = error?.response?.data?.message || 'Unable to resend OTP right now. Please try again.';
            errorMsg.style.display = 'block';
            resendBtn.disabled = false;
        }
    });

    app.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            window.router.navigate(link.getAttribute('href'));
        });
    });
}
