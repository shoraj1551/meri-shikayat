/**
 * Main entry point for Meri Shikayat client application
 */

import './styles/tokens/design-tokens.css';
import './styles/main.css';
import { initializeApp } from './js/app.js';
import { bottomNav } from './js/components/BottomNav.js';
import './js/utils/pwa.js'; // Initialize PWA features
import { installAccessibilityEnhancements } from './js/components/accessibility.js';
import { initLanguage } from './js/i18n/translations.js';
import * as appFeedback from './js/components/feedback.js';

// Shared feedback API for page modules and legacy event handlers.
window.appFeedback = appFeedback;
initLanguage();

// Re-render active route and mobile bottom navigation whenever the user switches language.
window.addEventListener('languagechange', () => {
    bottomNav.render(window.location.pathname);
    if (window.router?.currentRoute) {
        const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
        window.router.navigate(currentUrl, {
            updateHistory: false,
            scroll: [window.scrollX || 0, window.scrollY || 0]
        });
    }
});

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    installAccessibilityEnhancements();
    initializeApp();
    bottomNav.initialize(window.router);
});
