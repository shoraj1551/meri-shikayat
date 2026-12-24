import { storiesService } from '../api/stories.service.js';
import { escapeHtmlDeep } from '../utils/html.js';
import { getLanguage, renderLanguageSwitcher, bindLanguageSwitcher } from '../i18n/translations.js';

const number = value => new Intl.NumberFormat('en-IN').format(Number(value) || 0);

export async function renderSuccessStoriesPage(_params, lifecycle) {
    const app = document.getElementById('app');
    const lang = getLanguage();
    const isHi = lang === 'hi';
    app.innerHTML = `<div class="success-stories-page"><main class="container"><p>${isHi ? 'सत्यापित प्रभाव आंकड़े लोड हो रहे हैं...' : 'Loading verified impact data...'}</p></main></div>`;

    try {
        const impact = (await storiesService.getImpact()).data;
        let stories = [];
        if (localStorage.getItem('token')) {
            stories = (await storiesService.getFeed()).data || [];
        }
        const safeStories = escapeHtmlDeep(stories);

        app.innerHTML = `
            <div class="success-stories-page">
                <header class="success-header"><div class="container"><nav class="success-navbar" style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;">
                    <div class="logo"><h1>Meri Shikayat</h1></div>
                    <div class="nav-links" style="display:flex;align-items:center;gap:1rem;">
                        <a href="/">${isHi ? 'होम' : 'Home'}</a>
                        <a href="/dashboard">${isHi ? 'डैशबोर्ड' : 'Dashboard'}</a>
                        ${renderLanguageSwitcher(lang, 'light')}
                    </div>
                </nav></div></header>
                <section class="success-hero"><div class="container"><div class="hero-content">
                    <h1 class="hero-title">${isHi ? 'सत्यापित मंच प्रभाव' : 'Verified Platform Impact'}</h1>
                    <p class="hero-subtitle">${isHi ? 'ये आंकड़े वास्तविक दर्ज शिकायतों से गणना किए गए हैं।' : 'These figures are calculated from persisted complaints.'}</p>
                    <div class="impact-stats">
                        <div class="stat-box"><div class="stat-number">${number(impact.complaintsFiled)}</div><div class="stat-label">${isHi ? 'दर्ज शिकायतें' : 'Complaints Filed'}</div></div>
                        <div class="stat-box"><div class="stat-number">${number(impact.issuesResolved)}</div><div class="stat-label">${isHi ? 'हल की गई समस्याएं' : 'Issues Resolved'}</div></div>
                        <div class="stat-box"><div class="stat-number">${impact.resolutionRate}%</div><div class="stat-label">${isHi ? 'समाधान दर' : 'Resolution Rate'}</div></div>
                        <div class="stat-box"><div class="stat-number">${impact.averageResolutionDays}</div><div class="stat-label">${isHi ? 'औसत दिन' : 'Average Days'}</div></div>
                    </div>
                </div></div></section>
                <section class="featured-stories"><div class="container">
                    <h2 class="section-title">${isHi ? 'हल की गई सामुदायिक कहानियां' : 'Resolved Community Stories'}</h2>
                    ${safeStories.length ? `<div class="stories-grid">${safeStories.map(story => `
                        <article class="story-card">
                            <div class="story-header"><span class="category-badge">${story.category?.name || (isHi ? 'अन्य' : 'Other')}</span><span class="resolution-time">${isHi ? 'हल' : 'Resolved'}</span></div>
                            <h3>${story.title}</h3><p>${story.description}</p>
                            <div class="story-author"><strong>${story.user?.firstName || (isHi ? 'नागरिक' : 'Citizen')} ${story.user?.lastName || ''}</strong></div>
                            <div class="story-stats"><span>${new Date(story.updatedAt).toLocaleDateString(isHi ? 'hi-IN' : 'en-IN')}</span><span>${story.hypes?.length || 0} ${isHi ? 'समर्थन' : 'community hypes'}</span></div>
                        </article>`).join('')}</div>` : `<div class="empty-state"><p>${localStorage.getItem('token')
                            ? (isHi ? 'अभी तक कोई हल की गई कहानी प्रकाशित नहीं हुई है।' : 'No resolved stories have been published yet.')
                            : (isHi ? 'प्रकाशित हल की गई कहानियां देखने के लिए लॉगिन करें।' : 'Sign in to view published resolved stories.')}</p></div>`}
                </div></section>
            </div>`;
        bindLanguageSwitcher(app, lifecycle);
    } catch (error) {
        app.innerHTML = `<div class="success-stories-page"><main class="container"><div class="error-state"><h1>${isHi ? 'प्रभाव आंकड़े उपलब्ध नहीं' : 'Impact data unavailable'}</h1><p>${isHi ? 'सत्यापित प्रभाव जानकारी लोड नहीं हो सकी।' : 'Persisted impact information could not be loaded.'}</p><button type="button" class="btn btn-primary" id="retryImpactBtn">${isHi ? 'पुनः प्रयास करें' : 'Try again'}</button></div></main></div>`;
        app.querySelector('#retryImpactBtn')?.addEventListener('click', () => renderSuccessStoriesPage(_params, lifecycle));
    }
}
