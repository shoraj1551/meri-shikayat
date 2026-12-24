/**
 * Admin Permissions Page
 */

import { adminService } from '../api/admin.service.js';
import { escapeHtml } from '../utils/html.js';
import { getLanguage, renderLanguageSwitcher, bindLanguageSwitcher } from '../i18n/translations.js';

export function renderAdminPermissionsPage(_params, lifecycle) {
    const app = document.getElementById('app');
    const admin = adminService.getCurrentAdmin();

    if (!admin) {
        window.router.navigate('/admin/login');
        return;
    }

    const lang = getLanguage();
    const isHi = lang === 'hi';
    const permEntries = Object.entries(admin.permissions || {});

    app.innerHTML = `
        <div class="dashboard-layout admin-theme">
            <aside class="sidebar">
                <div class="sidebar-header">
                    <div class="logo">Meri Shikayat</div>
                    <div class="admin-badge">${isHi ? 'एडमिन पोर्टल' : 'ADMIN PORTAL'}</div>
                </div>
                <nav class="sidebar-nav">
                    <a href="/admin/dashboard" class="nav-item">${isHi ? 'डैशबोर्ड' : 'Dashboard'}</a>
                    <a href="/admin/my-permissions" class="nav-item active">${isHi ? 'मेरी पहुंच' : 'My Access'}</a>
                </nav>
            </aside>

            <main class="main-content">
                <header class="top-bar" style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;">
                    <h1 class="page-title">${isHi ? 'मेरी अनुमतियां' : 'My Permissions'}</h1>
                    <div style="display:flex;align-items:center;gap:0.75rem;">
                        ${renderLanguageSwitcher(lang, 'light')}
                        <button class="btn btn-outline" onclick="window.router.navigate('/admin/dashboard')">${isHi ? 'वापस' : 'Back'}</button>
                    </div>
                </header>

                <div class="dashboard-grid">
                    <!-- Current Permissions -->
                    <div class="card admin-card">
                        <h3>${isHi ? 'वर्तमान पहुंच स्तर' : 'Current Access Level'}</h3>
                        <div class="permission-grid">
                            ${permEntries.length ? permEntries.map(([key, value]) => `
                                <div class="permission-item ${value ? 'active' : 'inactive'}">
                                    <span class="status-indicator"></span>
                                    ${escapeHtml(key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()))}
                                </div>
                            `).join('') : `<p>${isHi ? 'कोई अनुमति कॉन्फ़िगर नहीं की गई है।' : 'No permissions configured yet.'}</p>`}
                        </div>
                    </div>

                    <!-- Request New Permissions -->
                    <div class="card admin-card">
                        <h3>${isHi ? 'अतिरिक्त पहुंच का अनुरोध करें' : 'Request Additional Access'}</h3>
                        <form id="permissionRequestForm">
                            <div class="form-group">
                                <label>${isHi ? 'आवश्यक अनुमतियां चुनें:' : 'Select Permissions Needed:'}</label>
                                <div class="checkbox-group">
                                    <label><input type="checkbox" name="perms" value="viewComplaints"> ${isHi ? 'शिकायतें देखें' : 'View Complaints'}</label>
                                    <label><input type="checkbox" name="perms" value="editComplaints"> ${isHi ? 'शिकायतें संपादित करें' : 'Edit Complaints'}</label>
                                    <label><input type="checkbox" name="perms" value="deleteComplaints"> ${isHi ? 'शिकायतें हटाएं' : 'Delete Complaints'}</label>
                                    <label><input type="checkbox" name="perms" value="viewUsers"> ${isHi ? 'उपयोगकर्ता देखें' : 'View Users'}</label>
                                    <label><input type="checkbox" name="perms" value="editUsers"> ${isHi ? 'उपयोगकर्ता संपादित करें' : 'Edit Users'}</label>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="reason">${isHi ? 'कारण' : 'Justification'} *</label>
                                <textarea id="reason" class="form-input" rows="3" required minlength="20" placeholder="${isHi ? 'आपको ये अनुमतियां क्यों चाहिए?' : 'Why do you need these permissions?'}"></textarea>
                            </div>

                            <div id="msg" class="message" style="display:none"></div>

                            <button type="submit" class="btn btn-primary">${isHi ? 'अनुरोध सबमिट करें' : 'Submit Request'}</button>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    `;

    bindLanguageSwitcher(app, lifecycle);

    // Handle form submission
    document.getElementById('permissionRequestForm').addEventListener('submit', async (e) => {
        e.preventDefault();

        const checkboxes = document.querySelectorAll('input[name="perms"]:checked');
        const requestedPermissions = Array.from(checkboxes).map(cb => cb.value);
        const reason = document.getElementById('reason').value;
        const msgDiv = document.getElementById('msg');

        if (requestedPermissions.length === 0) {
            msgDiv.textContent = 'Please select at least one permission';
            msgDiv.className = 'error-message';
            msgDiv.style.display = 'block';
            return;
        }

        try {
            await adminService.requestPermissions({ requestedPermissions, reason });
            msgDiv.textContent = 'Request submitted successfully';
            msgDiv.className = 'success-message';
            msgDiv.style.display = 'block';
            e.target.reset();
        } catch (error) {
            msgDiv.textContent = error.response?.data?.message || 'Failed to submit request';
            msgDiv.className = 'error-message';
            msgDiv.style.display = 'block';
        }
    });

    // Handle navigation
    app.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            window.router.navigate(href);
        });
    });
}
