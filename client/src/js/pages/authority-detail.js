/**
 * Individual Authority Detail Page - API Integrated
 * Shows detailed information about a specific department with real-time data
 */

import { fetchDepartmentByCode } from '../services/authorities.service.js';
import { Loading } from '../components/loading.js';
import { escapeHtml } from '../utils/html.js';
import { t, getLanguage, renderLanguageSwitcher, bindLanguageSwitcher } from '../i18n/translations.js';

const safeColor = (color) => /^#[0-9a-fA-F]{3,8}$/.test(String(color || '').trim()) ? String(color).trim() : '#667eea';

export async function renderAuthorityDetailPage(params, lifecycle) {
    const app = document.getElementById('app');
    const lang = getLanguage();
    const authorityId = params.id;

    // Show loading state
    app.innerHTML = `<main class="legal-page authority-detail-page">${Loading.state('loading', { message: t('authDetail.loading', lang), count: 3 })}</main>`;

    try {
        // Fetch real data from API
        const authority = await fetchDepartmentByCode(authorityId);

        if (!authority) {
            app.innerHTML = `<main class="legal-page container">${Loading.empty(t('authDetail.notFound', lang), t('authDetail.notFoundDesc', lang))}</main>`;
            return;
        }

        const primaryName = lang === 'hi' ? (authority.nameHindi || authority.name) : authority.name;

        // Render page with real data
        app.innerHTML = `
            <div class="legal-page authority-detail-page">
                <header class="legal-header" style="background: linear-gradient(135deg, ${safeColor(authority.color)} 0%, ${adjustColor(safeColor(authority.color), -20)} 100%)">
                    <div class="container">
                        <div class="auth-header-actions">
                            <a href="/authorities" class="back-link">${t('authDetail.back', lang)}</a>
                            ${renderLanguageSwitcher(lang, 'dark')}
                        </div>
                        <div class="authority-header-content">
                            <div class="authority-icon-large">${escapeHtml(authority.icon)}</div>
                            <div>
                                <h1 class="page-title">${escapeHtml(primaryName)}</h1>
                                <p class="page-subtitle" lang="hi">${escapeHtml(authority.nameHindi)}</p>
                            </div>
                        </div>
                    </div>
                </header>
                
                <main class="legal-content">
                    <div class="container">
                        ${authority.statistics ? renderStatistics(authority.statistics, lang) : ''}
                        ${authority.offices && authority.offices.length > 0 ? renderOffices(authority.offices, lang) : ''}
                        ${authority.personnel && authority.personnel.length > 0 ? renderPersonnel(authority.personnel, lang) : ''}
                        ${renderCTA(authority, lang)}
                    </div>
                </main>
            </div>
        `;

        bindLanguageSwitcher(app, lifecycle);
        // Add event listener for back link
        app.querySelector('.back-link').addEventListener('click', (e) => {
            e.preventDefault();
            window.history.pushState({}, '', '/authorities');
            window.dispatchEvent(new PopStateEvent('popstate'));
        });
    } catch (error) {
        console.error('Error loading authority details:', error);
        app.innerHTML = `<main class="legal-page container">${Loading.error(t('authDetail.errorTitle', lang), t('authDetail.errorDesc', lang), { actionLabel: t('common.retry', lang) })}</main>`;
        app.querySelector('[data-state-action="retry"]')?.addEventListener('click', () => renderAuthorityDetailPage(params, lifecycle));
    }
}

// Render statistics dashboard
function renderStatistics(stats, lang) {
    return `
        <section class="legal-section">
            <div class="section-header">
                <h2>${t('authDetail.statsTitle', lang)}</h2>
            </div>
            
            <div class="dept-stats-grid">
                <div class="dept-stat-card received">
                    <div class="dept-stat-icon">📥</div>
                    <div class="dept-stat-number">${stats.received.toLocaleString(lang === 'hi' ? 'hi-IN' : 'en-IN')}</div>
                    <div class="dept-stat-label">${t('authDetail.received', lang)}</div>
                </div>
                <div class="dept-stat-card in-progress">
                    <div class="dept-stat-icon">⏳</div>
                    <div class="dept-stat-number">${stats.inProgress.toLocaleString(lang === 'hi' ? 'hi-IN' : 'en-IN')}</div>
                    <div class="dept-stat-label">${t('authDetail.inProgress', lang)}</div>
                </div>
                <div class="dept-stat-card resolved">
                    <div class="dept-stat-icon">✅</div>
                    <div class="dept-stat-number">${stats.resolved.toLocaleString(lang === 'hi' ? 'hi-IN' : 'en-IN')}</div>
                    <div class="dept-stat-label">${t('authDetail.resolved', lang)}</div>
                </div>
                <div class="dept-stat-card response-time">
                    <div class="dept-stat-icon">⏱️</div>
                    <div class="dept-stat-number">${escapeHtml(stats.avgResponseTime)}</div>
                    <div class="dept-stat-label">${t('authDetail.avgResponse', lang)}</div>
                </div>
                <div class="dept-stat-card resolution-time">
                    <div class="dept-stat-icon">🕐</div>
                    <div class="dept-stat-number">${escapeHtml(stats.avgResolutionTime)}</div>
                    <div class="dept-stat-label">${t('authDetail.avgResolution', lang)}</div>
                </div>
                <div class="dept-stat-card rating">
                    <div class="dept-stat-icon">⭐</div>
                    <div class="dept-stat-number">${escapeHtml(stats.avgRating)}</div>
                    <div class="dept-stat-label">${t('authDetail.avgRating', lang)}</div>
                </div>
            </div>
        </section>
    `;
}

// Render offices list
function renderOffices(offices, lang) {
    return `
        <section class="legal-section">
            <div class="section-header">
                <span class="section-number">1</span>
                <h2>${t('authDetail.officesTitle', lang)}</h2>
            </div>
            
            <div class="offices-grid">
                ${offices.map(office => `
                    <div class="office-card">
                        <h4>${escapeHtml(lang === 'hi' ? (office.nameHindi || office.name) : office.name)}</h4>
                        ${office.nameHindi ? `<p class="hindi-name" lang="hi">${escapeHtml(office.nameHindi)}</p>` : ''}
                        
                        <div class="office-details">
                            <div class="office-detail-item">
                                <span class="detail-icon">📍</span>
                                <div>
                                    <strong>${t('authDetail.address', lang)}</strong>
                                    <p>${escapeHtml(office.address)}</p>
                                    ${office.city ? `<p>${escapeHtml(office.city)}, ${escapeHtml(office.state)} - ${escapeHtml(office.pincode)}</p>` : ''}
                                </div>
                            </div>
                            
                            ${office.phones && office.phones.length > 0 ? `
                                <div class="office-detail-item">
                                    <span class="detail-icon">📞</span>
                                    <div>
                                        <strong>${t('authDetail.phones', lang)}</strong>
                                        ${office.phones.map(phone => `
                                            <p><a href="tel:${escapeHtml(phone)}">${escapeHtml(phone)}</a></p>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}
                            
                            ${office.emails && office.emails.length > 0 ? `
                                <div class="office-detail-item">
                                    <span class="detail-icon">📧</span>
                                    <div>
                                        <strong>${t('authDetail.emails', lang)}</strong>
                                        ${office.emails.map(email => `
                                            <p><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}
                            
                            <div class="office-detail-item">
                                <span class="detail-icon">🕐</span>
                                <div>
                                    <strong>${t('authDetail.hours', lang)}</strong>
                                    <p>${escapeHtml(office.officeHours)}</p>
                                    ${office.is24x7 ? `<span class="badge-24x7">${t('authDetail.available247', lang)}</span>` : ''}
                                </div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
}

// Render personnel directory
function renderPersonnel(personnel, lang) {
    return `
        <section class="legal-section">
            <div class="section-header">
                <span class="section-number">2</span>
                <h2>${t('authDetail.personnelTitle', lang)}</h2>
            </div>
            
            <div class="personnel-grid">
                ${personnel.map(person => `
                    <div class="personnel-card">
                        <div class="personnel-avatar">👤</div>
                        <h4>${escapeHtml(lang === 'hi' ? (person.designationHindi || person.designation) : person.designation)}</h4>
                        ${person.designationHindi ? `<p class="designation-hindi" lang="hi">${escapeHtml(person.designationHindi)}</p>` : ''}
                        <p class="personnel-name">${escapeHtml(person.name)}</p>
                        <div class="personnel-contact">
                            ${person.email ? `
                                <a href="mailto:${escapeHtml(person.email)}" class="personnel-email">
                                    📧 ${escapeHtml(person.email)}
                                </a>
                            ` : ''}
                            ${person.phone ? `
                                <a href="tel:${escapeHtml(person.phone)}" class="personnel-phone">
                                    📞 ${escapeHtml(person.phone)}
                                </a>
                            ` : ''}
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
}

// Render CTA section
function renderCTA(authority, lang) {
    const label = lang === 'hi' ? (authority.nameHindi || authority.name) : authority.name;
    return `
        <section class="support-cta" style="background: linear-gradient(135deg, ${safeColor(authority.color)}15 0%, ${safeColor(authority.color)}05 100%)">
            <h2>${t('authDetail.ctaTitle', lang)}</h2>
            <p>${t('authDetail.ctaDesc', lang)} ${escapeHtml(label)}</p>
            <div class="support-buttons">
                <a href="/submit-complaint?dept=${escapeHtml(encodeURIComponent(authority.code))}" class="btn btn-primary" style="background: ${safeColor(authority.color)}">
                    ${t('authDetail.ctaBtn', lang)} ${escapeHtml(label)}
                </a>
                <a href="/authorities" class="btn btn-outline-primary">${t('authDetail.viewAll', lang)}</a>
            </div>
        </section>
    `;
}

// Helper function to adjust color brightness
function adjustColor(color, amount) {
    const clamp = (num) => Math.min(Math.max(num, 0), 255);
    const num = parseInt(color.replace('#', ''), 16);
    const r = clamp((num >> 16) + amount);
    const g = clamp(((num >> 8) & 0x00FF) + amount);
    const b = clamp((num & 0x0000FF) + amount);
    return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}
