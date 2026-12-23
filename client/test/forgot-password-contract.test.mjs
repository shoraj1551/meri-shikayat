import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = relative => readFile(new URL(relative, import.meta.url), 'utf8');

test('forgot-password pages call backend APIs and never simulate OTPs in sessionStorage', async () => {
    const [requestPage, verifyPage, resetPage, authService, validator, controller] = await Promise.all([
        read('../src/js/pages/forgot-password.js'),
        read('../src/js/pages/forgot-password-verify.js'),
        read('../src/js/pages/forgot-password-reset.js'),
        read('../src/js/api/auth.service.js'),
        read('../../server/src/validators/auth.validator.js'),
        read('../../server/src/controllers/password.controller.js')
    ]);

    // Client pages use authService and shared HTML escaping.
    for (const [name, source] of [
        ['forgot-password.js', requestPage],
        ['forgot-password-verify.js', verifyPage],
        ['forgot-password-reset.js', resetPage]
    ]) {
        assert.match(source, /authService\./, `${name} must call authService`);
        assert.match(source, /escapeHtml/, `${name} must escape dynamic values`);
        assert.doesNotMatch(source, /Simulate|setTimeout\(|Math\.random\(|console\.log\(/, `${name} must not simulate flows or log OTPs`);
        assert.doesNotMatch(source, /setItem\('resetOTP'/, `${name} must not persist OTPs in sessionStorage`);
    }

    assert.match(requestPage, /authService\.requestPasswordReset/);
    assert.match(verifyPage, /authService\.verifyResetOtp/);
    assert.match(verifyPage, /setItem\('resetToken'/);
    assert.match(resetPage, /authService\.resetPassword\(resetToken,/);

    // Client service and server validator match controller contract.
    assert.match(authService, /\/auth\/forgot-password/);
    assert.match(authService, /\/auth\/verify-reset-otp/);
    assert.match(authService, /\/auth\/reset-password/);
    assert.match(validator, /passwordResetSchema[\s\S]*resetToken[\s\S]*newPassword/);
    assert.match(controller, /sendOTPSMS/);
    assert.doesNotMatch(controller, /requestsInLastHour >= 3/);
});
