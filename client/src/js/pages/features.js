/**
 * Features Page
 */

import { getLanguage, renderLanguageSwitcher, bindLanguageSwitcher } from '../i18n/translations.js';

export function renderFeaturesPage(_params, lifecycle) {
    const app = document.getElementById('app');
    const lang = getLanguage();
    const isHi = lang === 'hi';

    app.innerHTML = `
        <div class="platform-page">
            <header class="platform-header">
                <div class="container">
                    <div class="auth-header-actions" style="display:flex;justify-content:space-between;align-items:center;gap:1rem;">
                        <a href="/" class="back-link">← ${isHi ? 'होम पर वापस जाएं' : 'Back to Home'}</a>
                        ${renderLanguageSwitcher(lang, 'light')}
                    </div>
                    <h1 class="animate-fade-up">${isHi ? 'सक्रिय नागरिकों के लिए शक्तिशाली उपकरण' : 'Powerful Tools for Active Citizens'}</h1>
                    <p class="subtitle animate-fade-up delay-100">${isHi ? 'नागरिक समस्याओं को दर्ज करने, ट्रैक करने और हल करने के लिए आवश्यक सब कुछ।' : 'Everything you need to report, track, and resolve civic issues.'}</p>
                </div>
            </header>
            
            <main class="platform-content">
                <div class="container">
                    <!-- Beta Scope Notice -->
                    <div class="info-box" style="margin-bottom: 1.5rem;">
                        <div class="info-icon">ℹ️</div>
                        <div class="info-content">
                            <h3>${isHi ? 'बीटा रिलीज़ सूचना' : 'Beta Release Note'}</h3>
                            <p>${isHi ? 'शिकायत दर्ज करने के लिए पंजीकृत खाता आवश्यक है (बीटा में अतिथि सबमिशन बंद है)। स्वचालित AI श्रेणीकरण वैकल्पिक है और बीटा के दौरान मैनुअल श्रेणी चयन का उपयोग होता है।' : 'A registered account is required to file complaints (guest filing is disabled during beta). Automated AI categorization is optional and off during beta — you select your category directly when submitting.'}</p>
                        </div>
                    </div>

                    <!-- Bento Grid Layout -->
                    <div class="bento-grid">
                        <!-- Feature 1: Multi-Channel -->
                        <div class="bento-card large animate-fade-up">
                            <div class="card-content">
                                <div class="feature-icon">📱</div>
                                <h3>${isHi ? 'मल्टी-चैनल रिपोर्टिंग' : 'Multi-Channel Reporting'}</h3>
                                <p>${isHi ? 'अपनी सुविधा के अनुसार समस्या दर्ज करें — टेक्स्ट, फोटो, वीडियो या ऑडियो नोट के माध्यम से (अधिकतम 20 MB प्रति फ़ाइल, अधिकतम 5 फ़ाइलें)।' : 'Report issues your way. Whether it is text, a photo, a video, or an audio note — upload up to 5 files (20 MB max per file).'}</p>
                                <div class="media-icons">
                                    <span>📷 ${isHi ? 'इमेज' : 'Image'}</span>
                                    <span>🎥 ${isHi ? 'वीडियो' : 'Video'}</span>
                                    <span>🎤 ${isHi ? 'ऑडियो' : 'Audio'}</span>
                                    <span>📝 ${isHi ? 'टेक्स्ट' : 'Text'}</span>
                                </div>
                            </div>
                        </div>

                        <!-- Feature 2: Real-time Tracking -->
                        <div class="bento-card animate-fade-up delay-100">
                            <div class="card-content">
                                <div class="feature-icon">⚡</div>
                                <h3>${isHi ? 'रियल-टाइम ट्रैकिंग' : 'Real-time Tracking'}</h3>
                                <p>${isHi ? 'अपनी शिकायत की स्थिति पर हर चरण में अपडेट प्राप्त करें।' : 'Never wonder about the status of your complaint. Get status updates at every stage of the resolution process.'}</p>
                            </div>
                        </div>

                        <!-- Feature 3: Geo-Tagging -->
                        <div class="bento-card animate-fade-up delay-200">
                            <div class="card-content">
                                <div class="feature-icon">📍</div>
                                <h3>${isHi ? 'स्मार्ट जियो-टैगिंग' : 'Smart Geo-Tagging'}</h3>
                                <p>${isHi ? 'सटीक समाधान के लिए GPS या मैप के माध्यम से समस्या का स्थान चिह्नित करें।' : 'Pinpoint the exact location of the issue using GPS or manual map selection for accurate resolution.'}</p>
                            </div>
                        </div>

                        <!-- Feature 4: AI Categorization -->
                        <div class="bento-card animate-fade-up">
                            <div class="card-content">
                                <div class="feature-icon">🧠</div>
                                <h3>${isHi ? 'AI-सहायक श्रेणीकरण (बीटा के बाद)' : 'AI-Assisted Categorization (Post-Beta)'}</h3>
                                <p>${isHi ? 'बीटा के दौरान आप सीधे सही श्रेणी चुन सकते हैं। भविष्य के संस्करण में वैकल्पिक AI मॉडल स्वचालित सुझाव देगा।' : 'During beta, you pick the department category directly. An optional ML categorizer is built in and will be enabled after beta training completes.'}</p>
                            </div>
                        </div>

                        <!-- Feature 5: Privacy -->
                        <div class="bento-card large animate-fade-up delay-100">
                            <div class="card-content">
                                <div class="feature-icon">🛡️</div>
                                <h3>${isHi ? 'सुरक्षित और निजी' : 'Secure & Private'}</h3>
                                <p>${isHi ? 'आपका डेटा सुरक्षित रखा जाता है और सार्वजनिक खोज में आपका ईमेल या फोन नंबर साझा नहीं किया जाता।' : 'Your account is protected with strict validation and role-based access. Your email and phone number are never exposed in public citizen discovery.'}</p>
                            </div>
                        </div>
                        
                        <!-- Feature 6: Analytics -->
                        <div class="bento-card animate-fade-up delay-200">
                            <div class="card-content">
                                <div class="feature-icon">📊</div>
                                <h3>${isHi ? 'सत्यापित प्रभाव आंकड़े' : 'Verified Impact Stats'}</h3>
                                <p>${isHi ? 'वास्तविक दर्ज और हल की गई शिकायतों से गणना किए गए पारदर्शी आंकड़े देखें।' : 'View transparent platform metrics calculated directly from persisted complaints and resolutions.'}</p>
                            </div>
                        </div>
                    </div>

                    <!-- CTA Section -->
                    <section class="platform-cta animate-fade-up">
                        <h2>${isHi ? 'मेरी शिकायत का उपयोग शुरू करें' : 'Experience Meri Shikayat'}</h2>
                        <p>${isHi ? 'अपने समुदाय को बेहतर बनाने के लिए आज ही खाता बनाएं।' : 'Start using these features today to improve your city.'}</p>
                        <a href="/register" class="btn btn-primary btn-lg">${isHi ? 'शुरू करें' : 'Get Started'}</a>
                    </section>
                </div>
            </main>
        </div>
    `;

    bindLanguageSwitcher(app, lifecycle);

    // Add event listener for back link
    app.querySelector('.back-link').addEventListener('click', (e) => {
        e.preventDefault();
        window.history.pushState({}, '', '/');
        window.dispatchEvent(new PopStateEvent('popstate'));
    });

    // Add event listener for register button
    app.querySelector('.btn-primary').addEventListener('click', (e) => {
        e.preventDefault();
        window.history.pushState({}, '', '/register');
        window.dispatchEvent(new PopStateEvent('popstate'));
    });
}
