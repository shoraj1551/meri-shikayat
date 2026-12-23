/**
 * Shared Navigation Component
 * Provides consistent navigation and EN/HI language switching across all pages
 */
import { initializeMobileDrawer } from './mobile-drawer.js';
import { getLanguage, t, renderLanguageSwitcher, bindLanguageSwitcher } from '../i18n/translations.js';

/**
 * Generate navigation HTML
 * @param {Object} options - Configuration options
 * @param {boolean} options.showAuth - Show login/signup buttons (default: true)
 * @returns {string} Navigation HTML
 */
export function generateNavbar(options = {}) {
    const { showAuth = true } = options;
    const lang = getLanguage();

    return `
        <header class="home-header">
            <div class="container">
                <nav class="home-navbar">
                    <div class="logo">
                        <a href="/" style="text-decoration: none; color: inherit;">
                            <h1 class="logo-gradient" lang="hi">मेरी शिकायत</h1>
                            <p class="tagline" data-i18n="brand.tagline">${t('brand.tagline', lang)}</p>
                        </a>
                    </div>

                    <!-- Desktop Links -->
                    <div class="home-nav-links">
                        <a href="/how-it-works" class="nav-link-item" data-i18n="nav.howItWorks">${t('nav.howItWorks', lang)}</a>
                        <a href="/authorities" class="nav-link-item" data-i18n="nav.authorities">${t('nav.authorities', lang)}</a>
                        <a href="/about" class="nav-link-item" data-i18n="nav.about">${t('nav.about', lang)}</a>
                        <a href="/faq" class="nav-link-item" data-i18n="nav.faq">${t('nav.faq', lang)}</a>
                        <a href="/contact" class="nav-link-item" data-i18n="nav.contact">${t('nav.contact', lang)}</a>
                    </div>

                    <!-- Desktop Navigation -->
                    <div class="nav-actions">
                        ${renderLanguageSwitcher(lang, 'dark')}
                        ${showAuth ? `
                        <a href="/login" class="btn btn-outline-light" data-i18n="nav.login">${t('nav.login', lang)}</a>
                        <a href="/register" class="btn btn-primary" data-i18n="nav.signup">${t('nav.signup', lang)}</a>
                        ` : ''}
                    </div>

                    <!-- Mobile Menu Toggle -->
                    <button class="mobile-menu-toggle" type="button" aria-label="${t('nav.openMenu', lang)}" aria-expanded="false" aria-controls="mobile-navigation">
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </nav>
            </div>
        </header>

        <!-- Mobile Navigation Drawer -->
        <div class="mobile-nav-overlay" aria-hidden="true"></div>
        <nav class="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation" aria-hidden="true" tabindex="-1" inert>
            <div class="mobile-nav-items">
                <div class="mobile-nav-lang">${renderLanguageSwitcher(lang, 'light')}</div>
                <a href="/" class="mobile-nav-link">🏠 <span data-i18n="nav.home">${t('nav.home', lang)}</span></a>
                <a href="/about" class="mobile-nav-link">ℹ️ <span data-i18n="nav.about">${t('nav.about', lang)}</span></a>
                <a href="/how-it-works" class="mobile-nav-link">📖 <span data-i18n="nav.howItWorks">${t('nav.howItWorks', lang)}</span></a>
                <a href="/authorities" class="mobile-nav-link">🏛️ <span data-i18n="nav.authorities">${t('nav.authorities', lang)}</span></a>
                <a href="/faq" class="mobile-nav-link">❓ <span data-i18n="nav.faq">${t('nav.faq', lang)}</span></a>
                <a href="/contact" class="mobile-nav-link">📞 <span data-i18n="nav.contact">${t('nav.contact', lang)}</span></a>
                <div class="mobile-nav-divider"></div>
                ${showAuth ? `
                <a href="/login" class="btn btn-outline-light" data-i18n="nav.login">${t('nav.login', lang)}</a>
                <a href="/register" class="btn btn-primary" data-i18n="nav.signup">${t('nav.signup', lang)}</a>
                ` : ''}
            </div>
        </nav>
    `;
}

/**
 * Initialize navigation event listeners
 * Must be called after navbar is rendered to DOM
 */
export function initializeNavbar(lifecycle) {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');

    initializeMobileDrawer({ toggle: mobileMenuToggle, drawer: mobileNav, overlay: mobileNavOverlay, lifecycle });
    bindLanguageSwitcher(document, lifecycle);
}
