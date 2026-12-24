import apiClient from '../api/client.js';
import { escapeHtmlDeep } from '../utils/html.js';
import { getLanguage, renderLanguageSwitcher, bindLanguageSwitcher } from '../i18n/translations.js';

const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(Number(value) || 0);

export async function renderContractorDashboard(_params, lifecycle) {
    const app = document.getElementById('app');
    const lang = getLanguage();
    const isHi = lang === 'hi';
    app.innerHTML = `<div class="dashboard-page"><div class="dashboard-container"><p>${isHi ? 'ठेकेदार डैशबोर्ड लोड हो रहा है...' : 'Loading contractor dashboard...'}</p></div></div>`;

    try {
        const { data: response } = await apiClient.get('/contractors/dashboard/me');
        const data = escapeHtmlDeep(response.data || {});
        const stats = data.stats || {};
        const assignments = Array.isArray(data.assignments) ? data.assignments : [];

        app.innerHTML = `
            <div class="dashboard-page"><div class="dashboard-container">
                <header class="dashboard-header" style="display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;">
                    <div class="header-content">
                        <h1>${isHi ? 'ठेकेदार डैशबोर्ड' : 'Contractor Dashboard'}</h1>
                        <p>${data.contractor?.companyName || (isHi ? 'ठेकेदार खाता' : 'Contractor account')}</p>
                    </div>
                    <div style="display:flex;align-items:center;gap:0.75rem;">
                        ${renderLanguageSwitcher(lang, 'light')}
                        <a href="/" class="btn btn-outline">${isHi ? 'होम' : 'Home'}</a>
                    </div>
                </header>
                <div class="stats-grid">
                    <div class="stat-card"><div class="stat-content"><h3 class="stat-value">${stats.assigned ?? 0}</h3><p>${isHi ? 'सौंपे गए कार्य' : 'Assigned Jobs'}</p></div></div>
                    <div class="stat-card"><div class="stat-content"><h3 class="stat-value">${stats.inProgress ?? 0}</h3><p>${isHi ? 'प्रगति में' : 'In Progress'}</p></div></div>
                    <div class="stat-card"><div class="stat-content"><h3 class="stat-value">${stats.completed ?? 0}</h3><p>${isHi ? 'पूर्ण' : 'Completed'}</p></div></div>
                    <div class="stat-card"><div class="stat-content"><h3 class="stat-value">${money(stats.totalEarnings)}</h3><p>${isHi ? 'कुल आय' : 'Total Earnings'}</p></div></div>
                </div>
                <section class="content-section"><h2>${isHi ? 'सौंपे गए कार्य' : 'Assigned Jobs'}</h2><div class="jobs-list">
                    ${assignments.length ? assignments.map(item => `<article class="glass-card">
                        <h3>${item.complaint?.title || (isHi ? 'शिकायत उपलब्ध नहीं' : 'Complaint unavailable')}</h3>
                        <p>${item.complaint?.complaintId || ''} · ${item.status || ''}</p>
                        <p>${item.workDescription || (isHi ? 'कोई कार्य निर्देश उपलब्ध नहीं है।' : 'No work instructions provided.')}</p>
                    </article>`).join('') : `<div class="empty-state"><h3>${isHi ? 'अभी कोई कार्य नहीं सौंपा गया है' : 'No assigned jobs yet'}</h3><p>${isHi ? 'एडमिन द्वारा कार्य सौंपे जाने पर वे यहां दिखाई देंगे।' : 'Jobs will appear after an administrator assigns them.'}</p></div>`}
                </div></section>
            </div></div>`;
        bindLanguageSwitcher(app, lifecycle);
    } catch (error) {
        app.innerHTML = `<div class="dashboard-page"><div class="dashboard-container"><div class="error-state">
            <h1>${isHi ? 'ठेकेदार डैशबोर्ड उपलब्ध नहीं' : 'Contractor dashboard unavailable'}</h1>
            <p>${isHi ? 'ठेकेदार डेटा लोड नहीं हो सका। कृपया पुनः प्रयास करें।' : 'Unable to load persisted contractor data.'}</p>
            <div style="display:flex;gap:0.75rem;justify-content:center;margin-top:1rem;">
                <button type="button" class="btn btn-primary" id="retryContractorBtn">${isHi ? 'पुनः प्रयास करें' : 'Try again'}</button>
                <a href="/login" class="btn btn-outline">${isHi ? 'लॉगिन' : 'Login'}</a>
            </div>
        </div></div></div>`;
        app.querySelector('#retryContractorBtn')?.addEventListener('click', () => renderContractorDashboard(_params, lifecycle));
    }
}
