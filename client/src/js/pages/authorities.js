/**
 * Authorities Directory - Main Page - API Integrated
 * Shows all connected government departments with real data
 */

import { fetchAllDepartments } from '../services/authorities.service.js';
import { Loading } from '../components/loading.js';
import { escapeHtml } from '../utils/html.js';
import { t, getLanguage, renderLanguageSwitcher, bindLanguageSwitcher } from '../i18n/translations.js';

const safeColor = (color) => /^#[0-9a-fA-F]{3,8}$/.test(String(color || '').trim()) ? String(color).trim() : '#667eea';

export async function renderAuthoritiesPage(_params, lifecycle) {
    const app = document.getElementById('app');
    const lang = getLanguage();

    // Show loading state
    app.innerHTML = `<main class="legal-page authorities-page">${Loading.state('loading', { message: t('authDir.loading', lang), count: 4 })}</main>`;

    try {
        // Fetch real data from API
        const allAuthorities = await fetchAllDepartments();
        if (allAuthorities.length === 0) {
            app.innerHTML = `<main class="legal-page container">${Loading.empty(t('authDir.emptyTitle', lang), t('authDir.emptyDesc', lang))}</main>`;
            return;
        }
        const primaryAuthorities = allAuthorities.filter(auth => auth.category === 'Primary');
        const additionalAuthorities = allAuthorities.filter(auth => auth.category === 'Additional');

        // Calculate stats
        const stats = {
            totalDepartments: allAuthorities.length,
            totalComplaints: 0,
            totalResolved: 0,
            avgResolutionRate: 0
        };

        app.innerHTML = `
            <div class="legal-page authorities-page">
                <header class="legal-header">
                    <div class="container">
                        <div class="auth-header-actions">
                            <a href="/" class="back-link">${t('auth.backHome', lang)}</a>
                            ${renderLanguageSwitcher(lang, 'dark')}
                        </div>
                        <h1 class="page-title">${t('authDir.title', lang)}</h1>
                        <p class="page-subtitle">${t('authDir.subtitle', lang)}</p>
                    </div>
                </header>
                
                <main class="legal-content">
                    <div class="container">
                        <!-- Stats Overview -->
                        <section class="legal-section intro-section">
                            <div class="authorities-stats-grid">
                                <div class="auth-stat-card">
                                    <div class="stat-icon">🏛️</div>
                                    <div class="stat-number">${escapeHtml(stats.totalDepartments)}</div>
                                    <div class="stat-label">${t('authDir.connectedDepts', lang)}</div>
                                </div>
                                <div class="auth-stat-card">
                                    <div class="stat-icon">📝</div>
                                    <div class="stat-number">Real-Time</div>
                                    <div class="stat-label">${t('authDir.liveStats', lang)}</div>
                                </div>
                                <div class="auth-stat-card">
                                    <div class="stat-icon">✅</div>
                                    <div class="stat-number">Active</div>
                                    <div class="stat-label">${t('authDir.allActive', lang)}</div>
                                </div>
                                <div class="auth-stat-card">
                                    <div class="stat-icon">⭐</div>
                                    <div class="stat-number">24/7</div>
                                    <div class="stat-label">${t('authDir.support247', lang)}</div>
                                </div>
                            </div>
                        </section>

                        <!-- Primary Authorities -->
                        <section class="legal-section">
                            <div class="section-header">
                                <h2>${t('authDir.primaryTitle', lang)}</h2>
                            </div>
                            
                            <div class="authorities-grid">
                                ${primaryAuthorities.map(auth => `
                                    <a href="/authorities/${escapeHtml(encodeURIComponent(auth.code))}" class="authority-card" data-id="${escapeHtml(auth.code)}">
                                        <div class="authority-icon" style="background: ${safeColor(auth.color)}">
                                            ${escapeHtml(auth.icon)}
                                        </div>
                                        <h3>${escapeHtml(lang === 'hi' ? (auth.nameHindi || auth.name) : auth.name)}</h3>
                                        <p class="hindi-name" lang="hi">${escapeHtml(auth.nameHindi)}</p>
                                        <div class="view-details">${t('authDir.viewDetails', lang)}</div>
                                    </a>
                                `).join('')}
                            </div>
                        </section>

                        <!-- Additional Authorities -->
                        ${additionalAuthorities.length > 0 ? `
                            <section class="legal-section">
                                <div class="section-header">
                                    <h2>${t('authDir.additionalTitle', lang)}</h2>
                                </div>
                                
                                <div class="authorities-grid">
                                    ${additionalAuthorities.map(auth => `
                                        <a href="/authorities/${escapeHtml(encodeURIComponent(auth.code))}" class="authority-card" data-id="${escapeHtml(auth.code)}">
                                            <div class="authority-icon" style="background: ${safeColor(auth.color)}">
                                                ${escapeHtml(auth.icon)}
                                            </div>
                                            <h3>${escapeHtml(lang === 'hi' ? (auth.nameHindi || auth.name) : auth.name)}</h3>
                                            <p class="hindi-name" lang="hi">${escapeHtml(auth.nameHindi)}</p>
                                            <div class="view-details">${t('authDir.viewDetails', lang)}</div>
                                        </a>
                                    `).join('')}
                                </div>
                            </section>
                        ` : ''}

                        <!-- CTA Section -->
                        <section class="support-cta">
                            <h2>${t('authDir.ctaTitle', lang)}</h2>
                            <p>${t('authDir.ctaDesc', lang)}</p>
                            <div class="support-buttons">
                                <a href="/submit-complaint" class="btn btn-primary">${t('hero.cta.primary', lang)}</a>
                                <a href="/how-it-works" class="btn btn-outline-primary">${t('nav.howItWorks', lang)}</a>
                            </div>
                        </section>
                    </div>
                </main>
            </div>
        `;

        // Bind language switcher and back link
        bindLanguageSwitcher(app, lifecycle);
        app.querySelector('.back-link').addEventListener('click', (e) => {
            e.preventDefault();
            window.history.back();
        });

        // Add click handlers for authority cards
        const authorityCards = app.querySelectorAll('.authority-card');
        authorityCards.forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                const id = card.dataset.id;
                window.history.pushState({}, '', `/authorities/${id}`);
                window.dispatchEvent(new PopStateEvent('popstate'));
            });
        });
    } catch (error) {
        console.error('Error loading authorities:', error);
        app.innerHTML = `<main class="legal-page container">${Loading.error(t('authDir.errorTitle', lang), t('authDir.errorDesc', lang), { actionLabel: t('common.retry', lang) })}</main>`;
        app.querySelector('[data-state-action="retry"]')?.addEventListener('click', () => renderAuthoritiesPage(_params, lifecycle));
    }
}
