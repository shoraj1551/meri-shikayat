/**
 * Home page component
 * Full bilingual (EN / HI) support and polished responsive civic UI.
 */

import { t, getLanguage, renderLanguageSwitcher, bindLanguageSwitcher } from '../i18n/translations.js';
import { storiesService } from '../api/stories.service.js';
import { initializeMobileDrawer } from '../components/mobile-drawer.js';

export function renderHomePage(_params, lifecycle) {
    const app = document.getElementById('app');
    const currentLang = getLanguage();

    app.innerHTML = generateHomeHTML(currentLang);
    initializeEventListeners(lifecycle);
    loadPersistedImpact(currentLang);
}

function generateHomeHTML(lang) {
    return `
        <div class="home-page">
            <!-- Header -->
            <header class="home-header">
                <div class="container">
                    <nav class="home-navbar">
                        <div class="logo">
                            <a href="/" style="text-decoration: none; color: inherit;">
                                <h1 class="logo-gradient" lang="hi">मेरी शिकायत</h1>
                                <p class="tagline" data-i18n="brand.tagline">${t('brand.tagline', lang)}</p>
                            </a>
                        </div>

                        <!-- Desktop Navigation Links -->
                        <div class="home-nav-links">
                            <a href="/how-it-works" class="nav-link-item" data-i18n="nav.howItWorks">${t('nav.howItWorks', lang)}</a>
                            <a href="/authorities" class="nav-link-item" data-i18n="nav.authorities">${t('nav.authorities', lang)}</a>
                            <a href="/about" class="nav-link-item" data-i18n="nav.about">${t('nav.about', lang)}</a>
                            <a href="/faq" class="nav-link-item" data-i18n="nav.faq">${t('nav.faq', lang)}</a>
                            <a href="/contact" class="nav-link-item" data-i18n="nav.contact">${t('nav.contact', lang)}</a>
                        </div>

                        <!-- Desktop Actions -->
                        <div class="nav-actions">
                            ${renderLanguageSwitcher(lang, 'dark')}
                            <a href="/login" class="btn btn-outline-light" data-i18n="nav.login">${t('nav.login', lang)}</a>
                            <a href="/register" class="btn btn-primary" data-i18n="nav.signup">${t('nav.signup', lang)}</a>
                        </div>

                        <!-- Mobile Menu Toggle -->
                        <button class="mobile-menu-toggle" type="button" aria-label="${t('nav.openMenu', lang)}" aria-expanded="false" aria-controls="home-mobile-navigation">
                            <span></span>
                            <span></span>
                            <span></span>
                        </button>
                    </nav>
                </div>
            </header>

            <!-- Mobile Navigation Drawer -->
            <div class="mobile-nav-overlay" aria-hidden="true"></div>
            <nav class="mobile-nav" id="home-mobile-navigation" aria-label="Mobile navigation" aria-hidden="true" tabindex="-1" inert>
                <div class="mobile-nav-items">
                    <div class="mobile-nav-lang">${renderLanguageSwitcher(lang, 'light')}</div>
                    <a href="/" class="mobile-nav-link">🏠 <span data-i18n="nav.home">${t('nav.home', lang)}</span></a>
                    <a href="/how-it-works" class="mobile-nav-link">📖 <span data-i18n="nav.howItWorks">${t('nav.howItWorks', lang)}</span></a>
                    <a href="/authorities" class="mobile-nav-link">🏛️ <span data-i18n="nav.authorities">${t('nav.authorities', lang)}</span></a>
                    <a href="/about" class="mobile-nav-link">ℹ️ <span data-i18n="nav.about">${t('nav.about', lang)}</span></a>
                    <a href="/faq" class="mobile-nav-link">❓ <span data-i18n="nav.faq">${t('nav.faq', lang)}</span></a>
                    <a href="/contact" class="mobile-nav-link">📞 <span data-i18n="nav.contact">${t('nav.contact', lang)}</span></a>
                    <div class="mobile-nav-divider"></div>
                    <a href="/login" class="btn btn-outline-light" data-i18n="nav.login">${t('nav.login', lang)}</a>
                    <a href="/register" class="btn btn-primary" data-i18n="nav.signup">${t('nav.signup', lang)}</a>
                </div>
            </nav>

            <!-- Hero Section -->
            <section class="enhanced-hero">
                <div class="container">
                    <div class="hero-content-wrapper">
                        <div class="hero-eyebrow" data-i18n="hero.eyebrow">${t('hero.eyebrow', lang)}</div>
                        <h2 class="hero-main-title" data-i18n="hero.title">${t('hero.title', lang)}</h2>
                        <p class="hero-description" data-i18n="hero.subtitle">
                            ${t('hero.subtitle', lang)}
                        </p>
                        <div class="hero-cta-group">
                            <a href="/submit-complaint" class="btn btn-primary btn-lg">
                                📝 <span data-i18n="hero.cta.primary">${t('hero.cta.primary', lang)}</span>
                            </a>
                            <a href="/how-it-works" class="btn btn-outline-primary btn-lg">
                                ℹ️ <span data-i18n="hero.cta.secondary">${t('hero.cta.secondary', lang)}</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Trust & Aggregate Metrics Section -->
            <section class="trust-section">
                <div class="container">
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-icon">📝</div>
                            <div class="stat-number" id="homeComplaintsFiled">—</div>
                            <div class="stat-label" data-i18n="trust.complaints.label">${t('trust.complaints.label', lang)}</div>
                            <div class="stat-description" data-i18n="trust.complaints.desc">${t('trust.complaints.desc', lang)}</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon">✅</div>
                            <div class="stat-number" id="homeIssuesResolved">—</div>
                            <div class="stat-label" data-i18n="trust.resolved.label">${t('trust.resolved.label', lang)}</div>
                            <div class="stat-description" data-i18n="trust.resolved.desc">${t('trust.resolved.desc', lang)}</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon">⚡</div>
                            <div class="stat-number" id="homeAverageResolution">—</div>
                            <div class="stat-label" data-i18n="trust.resolution.label">${t('trust.resolution.label', lang)}</div>
                            <div class="stat-description" data-i18n="trust.resolution.desc">${t('trust.resolution.desc', lang)}</div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- How It Works Section -->
            <section class="how-it-works-section" id="how-it-works">
                <div class="container">
                    <h2 class="section-title" data-i18n="how.title">${t('how.title', lang)}</h2>
                    <div class="steps-container">
                        <div class="step-card">
                            <div class="step-number">1</div>
                            <div class="step-icon">📋</div>
                            <h3 class="step-title" data-i18n="how.step1.title">${t('how.step1.title', lang)}</h3>
                            <p class="step-description" data-i18n="how.step1.desc">${t('how.step1.desc', lang)}</p>
                        </div>
                        <div class="step-card">
                            <div class="step-number">2</div>
                            <div class="step-icon">⚙️</div>
                            <h3 class="step-title" data-i18n="how.step2.title">${t('how.step2.title', lang)}</h3>
                            <p class="step-description" data-i18n="how.step2.desc">${t('how.step2.desc', lang)}</p>
                        </div>
                        <div class="step-card">
                            <div class="step-number">3</div>
                            <div class="step-icon">🎯</div>
                            <h3 class="step-title" data-i18n="how.step3.title">${t('how.step3.title', lang)}</h3>
                            <p class="step-description" data-i18n="how.step3.desc">${t('how.step3.desc', lang)}</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Feature Showcase Section -->
            <section class="features-section">
                <div class="container">
                    <h2 class="section-title" data-i18n="features.title">${t('features.title', lang)}</h2>
                    <div class="features-grid">
                        <div class="feature-card">
                            <div class="feature-icon">📝</div>
                            <h3 data-i18n="features.multimodal.title">${t('features.multimodal.title', lang)}</h3>
                            <p data-i18n="features.multimodal.desc">${t('features.multimodal.desc', lang)}</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">⏱️</div>
                            <h3 data-i18n="features.realtime.title">${t('features.realtime.title', lang)}</h3>
                            <p data-i18n="features.realtime.desc">${t('features.realtime.desc', lang)}</p>
                        </div>
                        <div class="feature-card highlight-feature">
                            <div class="feature-badge" data-i18n="features.new">${t('features.new', lang)}</div>
                            <div class="feature-icon">🤖</div>
                            <h3 data-i18n="features.ai.title">${t('features.ai.title', lang)}</h3>
                            <p data-i18n="features.ai.desc">${t('features.ai.desc', lang)}</p>
                        </div>
                        <div class="feature-card highlight-feature">
                            <div class="feature-badge" data-i18n="features.new">${t('features.new', lang)}</div>
                            <div class="feature-icon">🎮</div>
                            <h3 data-i18n="features.gamification.title">${t('features.gamification.title', lang)}</h3>
                            <p data-i18n="features.gamification.desc">${t('features.gamification.desc', lang)}</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">🔒</div>
                            <h3 data-i18n="features.secure.title">${t('features.secure.title', lang)}</h3>
                            <p data-i18n="features.secure.desc">${t('features.secure.desc', lang)}</p>
                        </div>
                        <div class="feature-card highlight-feature">
                            <div class="feature-badge" data-i18n="features.new">${t('features.new', lang)}</div>
                            <div class="feature-icon">💬</div>
                            <h3 data-i18n="features.social.title">${t('features.social.title', lang)}</h3>
                            <p data-i18n="features.social.desc">${t('features.social.desc', lang)}</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Connected Authorities Section -->
            <section class="authorities-section">
                <div class="container">
                    <h2 class="section-title" data-i18n="authorities.title">${t('authorities.title', lang)}</h2>
                    <p class="section-subtitle" data-i18n="authorities.subtitle">${t('authorities.subtitle', lang)}</p>
                    <div class="authorities-logos">
                        <a href="/authorities/municipal" class="authority-logo">
                            <div class="authority-mark">${authorityMark('municipal')}</div>
                            <span data-i18n="authorities.municipal">${t('authorities.municipal', lang)}</span>
                        </a>
                        <a href="/authorities/police" class="authority-logo">
                            <div class="authority-mark">${authorityMark('police')}</div>
                            <span data-i18n="authorities.police">${t('authorities.police', lang)}</span>
                        </a>
                        <a href="/authorities/electricity" class="authority-logo">
                            <div class="authority-mark">${authorityMark('electricity')}</div>
                            <span data-i18n="authorities.electricity">${t('authorities.electricity', lang)}</span>
                        </a>
                        <a href="/authorities/water" class="authority-logo">
                            <div class="authority-mark">${authorityMark('water')}</div>
                            <span data-i18n="authorities.water">${t('authorities.water', lang)}</span>
                        </a>
                        <a href="/authorities" class="authority-logo and-more">
                            <div class="authority-mark">${authorityMark('all')}</div>
                            <span data-i18n="authorities.more">${t('authorities.more', lang)}</span>
                        </a>
                    </div>
                </div>
            </section>

            <!-- Recent Community Impact Section -->
            <section class="impact-section">
                <div class="container">
                    <h2 class="section-title" data-i18n="impact.title">${t('impact.title', lang)}</h2>
                    <div class="impact-feed-container">
                        <div class="impact-feed" id="impactFeed">
                            <div class="impact-card">
                                <p class="impact-text" data-i18n="impact.empty">${t('impact.empty', lang)}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- User Feedback Section -->
            <section class="feedback-section">
                <div class="container">
                    <h2 class="section-title" data-i18n="testimonials.title">${t('testimonials.title', lang)}</h2>
                    <div class="feedback-carousel">
                        <div class="feedback-card active">
                            <p class="feedback-text" data-i18n="testimonials.empty">${t('testimonials.empty', lang)}</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Scope of Service Section -->
            <section class="scope-section">
                <div class="container">
                    <h2 class="section-title" data-i18n="scope.title">${t('scope.title', lang)}</h2>
                    <div class="scope-grid">
                        <div class="scope-column yes-scope">
                            <div class="scope-header">
                                <span class="scope-icon">✅</span>
                                <h3 data-i18n="scope.yes.title">${t('scope.yes.title', lang)}</h3>
                            </div>
                            <ul class="scope-list">
                                <li data-i18n="scope.yes.1">${t('scope.yes.1', lang)}</li>
                                <li data-i18n="scope.yes.2">${t('scope.yes.2', lang)}</li>
                                <li data-i18n="scope.yes.3">${t('scope.yes.3', lang)}</li>
                                <li data-i18n="scope.yes.4">${t('scope.yes.4', lang)}</li>
                                <li data-i18n="scope.yes.5">${t('scope.yes.5', lang)}</li>
                            </ul>
                        </div>
                        <div class="scope-column no-scope">
                            <div class="scope-header">
                                <span class="scope-icon">❌</span>
                                <h3 data-i18n="scope.no.title">${t('scope.no.title', lang)}</h3>
                            </div>
                            <ul class="scope-list">
                                <li data-i18n="scope.no.1">${t('scope.no.1', lang)}</li>
                                <li data-i18n="scope.no.2">${t('scope.no.2', lang)}</li>
                                <li class="emergency-item" data-i18n="scope.no.3">${t('scope.no.3', lang)}</li>
                                <li data-i18n="scope.no.4">${t('scope.no.4', lang)}</li>
                                <li class="emergency-item" data-i18n="scope.emergency">${t('scope.emergency', lang)}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Footer -->
            <footer class="enhanced-footer">
                <div class="container">
                    <div class="footer-grid">
                        <div class="footer-col footer-about">
                            <div class="footer-logo">
                                <h2 lang="hi">मेरी शिकायत</h2>
                                <p data-i18n="footer.tagline">${t('footer.tagline', lang)}</p>
                            </div>
                            <div class="about-section">
                                <h4 data-i18n="footer.about.title">${t('footer.about.title', lang)}</h4>
                                <p data-i18n="footer.about.desc">${t('footer.about.desc', lang)}</p>
                            </div>
                        </div>
                        <div class="footer-col">
                            <h3 data-i18n="footer.quick.title">${t('footer.quick.title', lang)}</h3>
                            <ul class="footer-links-list">
                                <li><a href="/about" data-i18n="footer.quick.about">${t('footer.quick.about', lang)}</a></li>
                                <li><a href="/how-it-works" data-i18n="footer.quick.howItWorks">${t('footer.quick.howItWorks', lang)}</a></li>
                                <li><a href="/success-stories" data-i18n="footer.quick.stories">${t('footer.quick.stories', lang)}</a></li>
                                <li><a href="/contact" data-i18n="footer.quick.contact">${t('footer.quick.contact', lang)}</a></li>
                                <li><a href="/faq" data-i18n="footer.quick.faq">${t('footer.quick.faq', lang)}</a></li>
                            </ul>
                        </div>
                        <div class="footer-col">
                            <h3 data-i18n="footer.legal.title">${t('footer.legal.title', lang)}</h3>
                            <ul class="footer-links-list">
                                <li><a href="/privacy" data-i18n="footer.legal.privacy">${t('footer.legal.privacy', lang)}</a></li>
                                <li><a href="/terms" data-i18n="footer.legal.terms">${t('footer.legal.terms', lang)}</a></li>
                                <li><a href="/disclaimer" data-i18n="footer.legal.disclaimer">${t('footer.legal.disclaimer', lang)}</a></li>
                                <li><a href="/guidelines" data-i18n="footer.legal.guidelines">${t('footer.legal.guidelines', lang)}</a></li>
                            </ul>
                        </div>
                        <div class="footer-col">
                            <h3 data-i18n="footer.contact.title">${t('footer.contact.title', lang)}</h3>
                            <ul class="footer-links-list">
                                <li><a href="/contact" data-i18n="footer.contact.page">${t('footer.contact.page', lang)}</a></li>
                                <li><a href="/help" data-i18n="footer.contact.help">${t('footer.contact.help', lang)}</a></li>
                            </ul>
                        </div>
                    </div>

                    <div class="footer-social-section">
                        <h3 class="social-title" data-i18n="footer.social.title">${t('footer.social.title', lang)}</h3>
                        <div class="footer-social-icons">
                            <a href="https://facebook.com/merishikayat" target="_blank" rel="noopener noreferrer" class="social-icon facebook" title="Facebook">
                                <span>📘</span>
                            </a>
                            <a href="https://instagram.com/merishikayat" target="_blank" rel="noopener noreferrer" class="social-icon instagram" title="Instagram">
                                <span>📷</span>
                            </a>
                            <a href="https://twitter.com/merishikayat" target="_blank" rel="noopener noreferrer" class="social-icon twitter" title="X (Twitter)">
                                <span>𝕏</span>
                            </a>
                            <a href="https://reddit.com/user/merishikayat" target="_blank" rel="noopener noreferrer" class="social-icon reddit" title="Reddit">
                                <span>🤖</span>
                            </a>
                            <a href="https://youtube.com/@merishikayat" target="_blank" rel="noopener noreferrer" class="social-icon youtube" title="YouTube">
                                <span>▶️</span>
                            </a>
                        </div>
                        <a href="/follow-us" class="view-all-feeds" data-i18n="footer.social.viewAll">${t('footer.social.viewAll', lang)}</a>
                    </div>

                    <div class="footer-bottom">
                        <p data-i18n="footer.copyright">${t('footer.copyright', lang)}</p>
                    </div>
                </div>
            </footer>
        </div>
    `;
}

function authorityMark(type) {
    const paths = {
        municipal: '<path d="M4 9h16M6 9V6l6-3 6 3v3M6 21h12M8 9v8m4-8v8m4-8v8"/>',
        police: '<path d="M12 3l7 3v5c0 4.6-2.8 8-7 10-4.2-2-7-5.4-7-10V6l7-3zm-2 9l1.5 1.5L15 10"/>',
        electricity: '<path d="M13 2L5 14h6l-1 8 9-13h-6V2z"/>',
        water: '<path d="M12 2s6 7 6 12a6 6 0 01-12 0c0-5 6-12 6-12z"/>',
        all: '<path d="M12 5v14M5 12h14"/>'
    };
    return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[type]}</svg>`;
}

async function loadPersistedImpact(lang) {
    const locale = lang === 'hi' ? 'hi-IN' : 'en-IN';
    try {
        const impact = (await storiesService.getImpact()).data;
        const filedEl = document.getElementById('homeComplaintsFiled');
        const resolvedEl = document.getElementById('homeIssuesResolved');
        const avgEl = document.getElementById('homeAverageResolution');
        if (filedEl) filedEl.textContent = new Intl.NumberFormat(locale).format(impact.complaintsFiled);
        if (resolvedEl) resolvedEl.textContent = new Intl.NumberFormat(locale).format(impact.issuesResolved);
        if (avgEl) avgEl.textContent = String(impact.averageResolutionDays);
    } catch {
        for (const id of ['homeComplaintsFiled', 'homeIssuesResolved', 'homeAverageResolution']) {
            const element = document.getElementById(id);
            if (element) element.textContent = t('common.unavailable', lang);
        }
    }
}

function initializeEventListeners(lifecycle) {
    const app = document.getElementById('app');

    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');

    initializeMobileDrawer({ toggle: mobileMenuToggle, drawer: mobileNav, overlay: mobileNavOverlay, lifecycle });
    bindLanguageSwitcher(app, lifecycle);

    const feedbackCards = app.querySelectorAll('.feedback-card');
    if (feedbackCards.length > 1) {
        let currentFeedback = 0;
        const rotateFeedback = () => {
            feedbackCards[currentFeedback].classList.remove('active');
            currentFeedback = (currentFeedback + 1) % feedbackCards.length;
            feedbackCards[currentFeedback].classList.add('active');
        };
        if (lifecycle) lifecycle.setInterval(rotateFeedback, 5000);
        else setInterval(rotateFeedback, 5000);
    }
}
