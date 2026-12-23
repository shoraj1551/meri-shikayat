import { complaintService } from '../api/complaint.service.js';
import { storiesService } from '../api/stories.service.js';
import { Loading } from '../components/loading.js';
import { escapeHtml, escapeHtmlDeep, safeUrl } from '../utils/html.js';
import { t, getLanguage, renderLanguageSwitcher, bindLanguageSwitcher } from '../i18n/translations.js';

export async function renderDashboardPage(_params, lifecycle) {
    const app = document.getElementById('app');
    const lang = getLanguage();

    // Check authentication
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;

    // Redirect to login if not authenticated
    if (!token || !user || !user.id) {
        window.router.navigate('/login?redirect=/dashboard');
        return;
    }

    // Initial Skeleton State
    app.innerHTML = `
        <div class="dashboard-page">
            <div class="container">
                <div class="dashboard-header">
                    <div class="dashboard-welcome">
                        <div class="skeleton-text" style="width: 200px; height: 32px; margin-bottom: 8px;"></div>
                        <div class="skeleton-text" style="width: 150px;"></div>
                    </div>
                </div>
                <div class="stats-grid-premium">
                    ${[1, 2, 3].map(() => `
                        <div class="stat-card-premium" style="height: 140px;">
                            <div class="skeleton-text" style="width: 30%; height: 20px; margin-bottom: 20px;"></div>
                            <div class="skeleton-text" style="width: 60%; height: 30px;"></div>
                        </div>
                    `).join('')}
                </div>
                <div class="dashboard-layout">
                    <div class="main-content">
                        <div class="skeleton-text" style="width: 100%; height: 300px;"></div>
                    </div>
                    <div class="sidebar">
                        <div class="skeleton-text" style="width: 100%; height: 200px;"></div>
                    </div>
                </div>
            </div>
        </div>
    `;

    app.innerHTML = `<main class="dashboard-page container">${Loading.state('loading', { message: t('dashboard.loading', lang), count: 5 })}</main>`;

    try {
        // Fetch data
        const myComplaintsResponse = await complaintService.getMyComplaints();
        const myComplaints = myComplaintsResponse.data || [];

        // Calculate Stats
        const stats = {
            total: myComplaints.length,
            pending: myComplaints.filter(c => c.status === 'pending' || c.status === 'in_progress').length,
            resolved: myComplaints.filter(c => c.status === 'resolved').length,
            rejected: myComplaints.filter(c => c.status === 'rejected').length
        };

        // Render Premium Dashboard
        renderPremiumContent(app, user, myComplaints, stats, lang, lifecycle);

    } catch (error) {
        console.error('Dashboard Error:', error);
        app.innerHTML = `<main class="dashboard-page container">${Loading.error(t('dashboard.errorTitle', lang), t('dashboard.errorDesc', lang), { actionLabel: t('common.retry', lang) })}</main>`;
        app.querySelector('[data-state-action="retry"]')?.addEventListener('click', () => renderDashboardPage(_params, lifecycle));
    }
}

function renderPremiumContent(app, user, complaints, stats, lang, lifecycle) {
    const dateStr = new Date().toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const fullName = escapeHtml(`${user.firstName || 'User'} ${user.lastName || ''}`.trim());
    const initials = escapeHtml(`${user.firstName?.[0] || 'U'}${user.lastName?.[0] || ''}`);
    const locationText = user.location
        ? `${escapeHtml(user.location.city || '')}, ${escapeHtml(user.location.district || '')} - ${escapeHtml(user.location.pincode || '')}`
        : '';

    app.innerHTML = `
        <div class="dashboard-page">
            <div class="container">
                <!-- Enhanced Header -->
                <div class="dashboard-header-enhanced">
                    <div class="header-left">
                        <h1 class="welcome-title">${t('dashboard.welcome', lang)}, ${fullName}! 👋</h1>
                        <div class="header-meta">
                            <span class="header-date">📅 ${escapeHtml(dateStr)}</span>
                            ${locationText ? `<span class="header-location">📍 ${locationText}</span>` : ''}
                        </div>
                    </div>
                    <div class="header-right">
                        ${renderLanguageSwitcher(lang, 'light')}
                        <button class="btn-profile-enhanced" onclick="window.router.navigate('/profile')" title="${t('dashboard.profile', lang)}">
                            <span class="profile-avatar">${initials}</span>
                            <span class="profile-text">${t('dashboard.profile', lang)}</span>
                        </button>
                        <button class="btn-logout" id="logoutBtn" title="${t('dashboard.logout', lang)}">
                            <span class="logout-icon">🚪</span>
                            <span class="logout-text">${t('dashboard.logout', lang)}</span>
                        </button>
                    </div>
                </div>

                <!-- Verification Banner -->
                ${!user.isVerified || !user.verificationStatus?.email || !user.verificationStatus?.phone ? `
                    <div class="verification-banner">
                        <div class="banner-content">
                            <div class="banner-icon">⚠️</div>
                            <div class="banner-text">
                                <strong>${t('dashboard.verifyTitle', lang)}</strong>
                                <p>
                                    ${user.userType === 'general_user'
                ? t('dashboard.verifySingle', lang)
                : t('dashboard.verifyBoth', lang)}
                                </p>
                            </div>
                            <button class="btn btn-primary" onclick="window.router.navigate('/verify-account')">
                                ${t('dashboard.verifyNow', lang)}
                            </button>
                        </div>
                    </div>
                ` : ''}

                <!-- Enhanced CTA Button -->
                <div class="cta-section">
                    <button class="btn-cta-primary-large" onclick="window.router.navigate('/submit-complaint')">
                        <span class="cta-icon-large">📝</span>
                        <div class="cta-content">
                            <strong>${t('dashboard.reportIssue', lang)}</strong>
                            <small>${t('dashboard.reportHint', lang)}</small>
                        </div>
                    </button>
                </div>

                <!-- Stats Grid -->
                <div class="stats-grid-premium">
                    <div class="stat-card-premium stat-card-total">
                        <div class="stat-header">
                            <span class="stat-label">${t('dashboard.totalIssues', lang)}</span>
                            <div class="stat-icon-wrapper">📊</div>
                        </div>
                        <div class="stat-value-big count-up" data-target="${stats.total}">0</div>
                        <div class="stat-trend neutral">
                            <span>${t('dashboard.lifetime', lang)}</span>
                        </div>
                    </div>

                    <div class="stat-card-premium stat-card-pending">
                        <div class="stat-header">
                            <span class="stat-label">${t('dashboard.inProgress', lang)}</span>
                            <div class="stat-icon-wrapper">⏳</div>
                        </div>
                        <div class="stat-value-big count-up" data-target="${stats.pending}">0</div>
                        <div class="stat-trend neutral">
                            <span>${t('dashboard.awaiting', lang)}</span>
                        </div>
                    </div>

                    <div class="stat-card-premium stat-card-resolved">
                        <div class="stat-header">
                            <span class="stat-label">${t('dashboard.resolved', lang)}</span>
                            <div class="stat-icon-wrapper">✅</div>
                        </div>
                        <div class="stat-value-big count-up" data-target="${stats.resolved}">0</div>
                        <div class="stat-trend positive">
                            <span>${t('dashboard.successRate', lang)}: ${stats.total > 0 ? Math.round((stats.resolved / stats.total) * 100) : 0}%</span>
                        </div>
                    </div>
                </div>

                <!-- Main Layout -->
                <div class="dashboard-layout">
                    <!-- Left Column: My Complaints --  -->
                    <div class="main-content">
                        <div class="my-complaints-header">
                            <h2 class="section-title">${t('dashboard.myComplaints', lang)}</h2>
                            <div class="complaint-filters">
                                <button class="filter-btn active" data-filter="all">
                                    ${t('dashboard.filterAll', lang)} <span class="filter-count">${stats.total}</span>
                                </button>
                                <button class="filter-btn" data-filter="pending">
                                    ${t('dashboard.filterPending', lang)} <span class="filter-count">${stats.pending}</span>
                                </button>
                                <button class="filter-btn" data-filter="resolved">
                                    ${t('dashboard.filterResolved', lang)} <span class="filter-count">${stats.resolved}</span>
                                </button>
                                <button class="filter-btn" data-filter="rejected">
                                    ${t('dashboard.filterRejected', lang)} <span class="filter-count">${stats.rejected}</span>
                                </button>
                            </div>
                        </div>

                        ${complaints.length > 0 ? `
                            <div class="complaints-list-premium" id="complaintsGrid">
                                ${complaints.map(c => renderPremiumComplaintCard(escapeHtmlDeep(c))).join('')}
                            </div>
                        ` : renderEmptyState()}
                    </div>

                    <!-- Community Feed Section - Full Width Below -->
                    <div class="community-feed-section-full">
                        <div class="community-feed-card">
                            <div class="feed-header">
                                <h3 class="section-title">Community Feed</h3>
                                <button class="btn-change-location" id="changePinBtn" title="Change location filter">
                                    📍 ${user.location?.pincode || '110001'} <span class="change-icon">⚙️</span>
                                </button>
                            </div>
                            
                            <div class="feed-container" id="communityFeed">
                                <!-- Feed items will be loaded here -->
                                <div class="feed-loading">
                                    <div class="skeleton-text" style="width: 100%; height: 120px; margin-bottom: 1rem;"></div>
                                    <div class="skeleton-text" style="width: 100%; height: 120px; margin-bottom: 1rem;"></div>
                                    <div class="skeleton-text" style="width: 100%; height: 120px;"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <dialog id="complaintDetailDialog" class="complaint-detail-dialog" aria-labelledby="complaintDetailTitle"></dialog>

                <!-- Dashboard Footer - Matching Home Page -->
                <footer class="enhanced-footer">
                    <div class="container">
                        <div class="footer-grid">
                            <div class="footer-col footer-about">
                                <div class="footer-logo">
                                    <h2 lang="hi">मेरी शिकायत</h2>
                                    <p>Empowering citizens to report and resolve community issues.</p>
                                </div>
                                <div class="about-section">
                                    <h4>About Us</h4>
                                    <p>Meri Shikayat is a citizen-centric platform connecting people directly with government authorities. We believe in transparency, accountability, and quick resolution.</p>
                                </div>
                            </div>
                            <div class="footer-col">
                                <h3>Quick Links</h3>
                                <ul class="footer-links-list">
                                    <li><a href="#" onclick="window.router.navigate('/about')">About Us</a></li>
                                    <li><a href="#" onclick="window.router.navigate('/how-it-works')">How It Works</a></li>
                                    <li><a href="#" onclick="window.router.navigate('/success-stories')">Success Stories</a></li>
                                    <li><a href="#" onclick="window.router.navigate('/contact')">Contact</a></li>
                                    <li><a href="#" onclick="window.router.navigate('/faq')">FAQ</a></li>
                                </ul>
                            </div>
                            <div class="footer-col">
                                <h3>Legal</h3>
                                <ul class="footer-links-list">
                                    <li><a href="#" onclick="window.router.navigate('/privacy')">Privacy Policy</a></li>
                                    <li><a href="#" onclick="window.router.navigate('/terms')">Terms of Service</a></li>
                                    <li><a href="#" onclick="window.router.navigate('/disclaimer')">Disclaimer</a></li>
                                    <li><a href="#" onclick="window.router.navigate('/guidelines')">Community Guidelines</a></li>
                                </ul>
                            </div>
                            <div class="footer-col">
                                <h3>Contact Us</h3>
                                <ul class="footer-links-list">
                                    <li><a href="#" onclick="window.router.navigate('/contact')">Contact Page</a></li>
                                    <li><a href="#" onclick="window.router.navigate('/help')">Help Center</a></li>
                                </ul>
                            </div>
                        </div>
                        
                        <!-- Social Media Section -->
                        <div class="footer-social-section">
                            <h3 class="social-title">Social Media</h3>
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
                            <a href="/follow-us" class="view-all-feeds">View All Feeds</a>
                        </div>
                        
                        <div class="footer-bottom">
                            <p>&copy; ${new Date().getFullYear()} Meri Shikayat. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    `;

    // Bind language switcher & Initialize Animations
    bindLanguageSwitcher(app, lifecycle);
    animateCounters();

    // Logout handler
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            // Clear session
            localStorage.removeItem('token');
            localStorage.removeItem('user');

            // Redirect to home
            window.router.navigate('/');
        });
    }

    // Complaint filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    const complaintsGrid = document.getElementById('complaintsGrid');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            const allCards = complaintsGrid?.querySelectorAll('.complaint-card-premium');

            if (!allCards) return;

            allCards.forEach(card => {
                if (filter === 'all') {
                    card.style.display = 'flex';
                } else {
                    const statusBadge = card.querySelector('.status-badge-premium');
                    const status = statusBadge?.textContent.trim().toLowerCase();

                    if (status && status.includes(filter)) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });

    // Load community feed
    loadCommunityFeed(user.location?.pincode || '110001');

    // PIN code change handler
    const changePinBtn = document.getElementById('changePinBtn');
    if (changePinBtn) {
        changePinBtn.addEventListener('click', async () => {
            const newPin = await window.appFeedback.requestText({
                title: 'Change community location',
                message: 'Enter a six-digit PIN code to update the nearby community feed.',
                label: 'PIN code',
                defaultValue: user.location?.pincode || '110001',
                multiline: false,
                confirmLabel: 'Update location',
                validate: value => /^\d{6}$/.test(value) ? '' : 'Enter a valid six-digit PIN code.'
            });
            if (newPin) {
                loadCommunityFeed(newPin);
                changePinBtn.innerHTML = `📍 ${newPin} <span class="change-icon">⚙️</span>`;
            }
        });
    }

    document.querySelectorAll('.complaint-card-premium[data-complaint-id]').forEach(card => {
        const openDetails = () => {
            const complaint = complaints.find(item => item._id === card.dataset.complaintId);
            if (complaint) openComplaintDetails(complaint);
        };
        card.addEventListener('click', openDetails);
        card.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openDetails();
            }
        });
    });
}

function renderPremiumComplaintCard(complaint) {
    const icon = getCategoryIcon(complaint.category);
    const date = new Date(complaint.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    const statusLower = complaint.status.toLowerCase();

    // Determine progress width
    let progressWidth = '10%';
    let fillClass = 'pending';
    if (statusLower === 'resolved') {
        progressWidth = '100%';
        fillClass = 'resolved';
    } else if (statusLower === 'rejected') {
        progressWidth = '100%';
        fillClass = 'rejected';
    } else if (statusLower === 'in_progress') {
        progressWidth = '60%';
        fillClass = 'inprogress';
    } else {
        // Pending
        progressWidth = '33%';
        fillClass = 'pending';
    }

    return `
        <div class="complaint-card-premium" data-complaint-id="${complaint._id}" role="button" tabindex="0" style="cursor: pointer;" aria-label="View details for ${complaint.title || 'complaint'}">
            <div class="complaint-icon-box">
                ${icon}
            </div>
            
            <div class="complaint-info">
                <h4>${complaint.title || 'Untitled Issue'}</h4>
                <div class="complaint-meta">
                    <span>📅 ${date}</span>
                    <span>📍 ${complaint.location?.city || 'Unknown Location'}</span>
                    <span>🆔 #${complaint._id.substring(complaint._id.length - 6).toUpperCase()}</span>
                </div>
            </div>

            <div class="status-tracker-mini">
                <span class="status-badge-premium ${statusLower}">
                    ${statusLower === 'resolved' ? '✅' : statusLower === 'rejected' ? '❌' : '⏳'} 
                    ${statusLower === 'in_progress' ? 'In Progress' : statusLower.charAt(0).toUpperCase() + statusLower.slice(1)}
                </span>
                <div class="tracker-bar">
                    <div class="tracker-fill ${fillClass}" style="width: ${progressWidth}"></div>
                </div>
            </div>
        </div>
    `;
}

function openComplaintDetails(rawComplaint) {
    const complaint = escapeHtmlDeep(rawComplaint);
    const dialog = document.getElementById('complaintDetailDialog');
    if (!dialog) return;
    const category = complaint.category?.name || complaint.category || 'Uncategorized';
    const status = String(complaint.status || 'pending').replace('_', ' ');
    const media = Array.isArray(rawComplaint.media) ? rawComplaint.media : [];
    const mediaMarkup = media.map(item => renderComplaintMedia(item)).join('');

    dialog.innerHTML = `
        <div class="complaint-detail-dialog__header">
            <div>
                <span class="status-badge-premium ${complaint.status}">${status}</span>
                <h2 id="complaintDetailTitle">${complaint.title || 'Complaint details'}</h2>
                <p>${complaint.complaintId || `#${String(complaint._id).slice(-6).toUpperCase()}`}</p>
            </div>
            <button type="button" class="complaint-detail-dialog__close" aria-label="Close complaint details">&times;</button>
        </div>
        <dl class="complaint-detail-dialog__meta">
            <div><dt>Category</dt><dd>${category}</dd></div>
            <div><dt>Priority</dt><dd>${complaint.priority || 'Normal'}</dd></div>
            <div><dt>Submitted</dt><dd>${new Date(rawComplaint.createdAt).toLocaleString()}</dd></div>
            <div><dt>Location</dt><dd>${complaint.location?.address || complaint.location?.city || 'Not provided'}</dd></div>
        </dl>
        <section><h3>Description</h3><p>${complaint.description || 'No description provided.'}</p></section>
        ${mediaMarkup ? `<section><h3>Attachments</h3><div class="complaint-detail-dialog__media">${mediaMarkup}</div></section>` : ''}
    `;
    dialog.querySelector('.complaint-detail-dialog__close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    }, { once: true });
    dialog.showModal();
}

function renderComplaintMedia(rawMedia) {
    const url = safeUrl(rawMedia?.url);
    if (!url) return '';
    const label = escapeHtml(rawMedia.filename || 'Complaint attachment');
    if (rawMedia.type === 'image') return `<img src="${url}" alt="${label}" loading="lazy" decoding="async">`;
    if (rawMedia.type === 'video') return `<video src="${url}" controls preload="metadata" aria-label="${label}"></video>`;
    if (rawMedia.type === 'audio') return `<audio src="${url}" controls preload="metadata" aria-label="${label}"></audio>`;
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">Open ${label}</a>`;
}

function renderEmptyState() {
    return `
        <div class="empty-state-premium" style="text-align: center; padding: 3rem; background: white; border-radius: 16px; border: 1px dashed var(--border-color);">
            <div style="font-size: 3rem; margin-bottom: 1rem;">🍃</div>
            <h3>No complaints yet</h3>
            <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">You haven't reported any issues. Be a hero for your community!</p>
            <button class="btn btn-primary" onclick="window.router.navigate('/submit-complaint')">
                Get Started
            </button>
        </div>
    `;
}

function getCategoryIcon(category) {
    const icons = {
        'Roads': '🛣️',
        'Electricity': '⚡',
        'Water': '💧',
        'Sanitation': '🗑️',
        'Street Lights': '💡',
        'Parks': '🌳',
        'Police': '👮',
        'Other': '📝'
    };
    return icons[category] || '📝';
}

function animateCounters() {
    const counters = document.querySelectorAll('.count-up');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 1500; // ms
        const increment = target / (duration / 16); // 60fps

        let current = 0;
        const updateCount = () => {
            current += increment;
            if (current < target) {
                counter.innerText = Math.ceil(current);
                requestAnimationFrame(updateCount);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
}

// ========================================
// COMMUNITY FEED FUNCTIONS
// ========================================

function renderFeedItem(complaint) {
    const timeAgo = getTimeAgo(complaint.createdAt);
    const userInitials = `${complaint.user?.firstName?.[0] || 'U'}${complaint.user?.lastName?.[0] || ''}`;

    return `
        <div class="feed-item" data-id="${complaint._id}">
            <div class="feed-item-header">
                <div class="feed-user-info">
                    <div class="feed-user-avatar">${userInitials}</div>
                    <div class="feed-user-details">
                        <strong class="feed-user-name">${complaint.user?.firstName || 'Anonymous'}</strong>
                        <span class="feed-time">${timeAgo}</span>
                    </div>
                </div>
                <span class="feed-category-badge">${complaint.category || 'Other'}</span>
            </div>
            
            <div class="feed-content">
                <h4 class="feed-title">${complaint.title || 'Untitled'}</h4>
                <p class="feed-description">${truncateText(complaint.description, 100)}</p>
                ${complaint.media && complaint.media.length > 0 ? `
                    <div class="feed-media-preview">
                        <img src="${safeUrl(complaint.media[0])}" alt="Complaint media" loading="lazy" decoding="async" />
                    </div>
                ` : ''}
            </div>
            
            <div class="feed-location">
                📍 ${complaint.location?.city || 'Unknown'}, ${complaint.location?.district || ''}
            </div>
            
            <div class="feed-actions">
                <button class="feed-action-btn like-btn ${complaint.isLiked ? 'active' : ''}" data-action="like" data-id="${complaint._id}">
                    <span class="action-icon">👍</span>
                    <span class="action-count">${complaint.likes || 0}</span>
                </button>
                <button class="feed-action-btn comment-btn" data-action="comment" data-id="${complaint._id}">
                    <span class="action-icon">💬</span>
                    <span class="action-count">${complaint.comments?.length || 0}</span>
                </button>
                <button class="feed-action-btn hype-btn ${complaint.isHyped ? 'active' : ''}" data-action="hype" data-id="${complaint._id}">
                    <span class="action-icon">🔥</span>
                    <span class="action-count">${complaint.hype || 0}</span>
                </button>
                <button class="feed-action-btn share-btn" data-action="share" data-id="${complaint._id}">
                    <span class="action-icon">📤</span>
                    <span class="action-text">Share</span>
                </button>
            </div>
            
            <div class="feed-comments-section" id="comments-${complaint._id}" style="display: none;">
                <div class="comments-list">
                    ${complaint.comments && complaint.comments.length > 0 ?
            complaint.comments.map(c => `
                            <div class="comment-item">
                                <strong>${c.user?.firstName || 'User'}:</strong> ${c.text}
                            </div>
                        `).join('') :
            '<p class="no-comments">No comments yet. Be the first!</p>'
        }
                </div>
                <div class="comment-input-wrapper">
                    <input type="text" class="comment-input" placeholder="Add a comment..." data-id="${complaint._id}">
                    <button class="btn-send-comment" data-id="${complaint._id}">Send</button>
                </div>
            </div>
        </div>
    `;
}

function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);

    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + 'y ago';

    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + 'mo ago';

    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + 'd ago';

    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + 'h ago';

    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + 'm ago';

    return Math.floor(seconds) + 's ago';
}

function truncateText(text, maxLength) {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

async function loadCommunityFeed(pincode) {
    const feedContainer = document.getElementById('communityFeed');

    try {
        const response = await storiesService.getFeed();
        const currentUserId = JSON.parse(localStorage.getItem('user') || '{}').id;
        const feed = escapeHtmlDeep((response.data || []).map(story => ({
            ...story,
            category: story.category?.name,
            hype: story.hypes?.length || 0,
            isHyped: story.hypes?.some(id => String(id) === String(currentUserId)),
            media: []
        })));
        feedContainer.innerHTML = feed.length
            ? feed.map(item => renderFeedItem(item)).join('')
            : Loading.empty('No community stories yet', 'Resolved complaint stories will appear here.', { compact: true });
        attachFeedActionListeners();

    } catch (error) {
        console.error('Error loading feed:', error);
        feedContainer.innerHTML = Loading.error('Community feed unavailable', 'We could not load nearby stories.', { compact: true, actionLabel: 'Try again' });
        feedContainer.querySelector('[data-state-action="retry"]')?.addEventListener('click', () => loadCommunityFeed(pincode));
    }
}

function attachFeedActionListeners() {
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.remove();
    });

    document.querySelectorAll('.hype-btn').forEach(btn => {
        btn.addEventListener('click', async function (e) {
            e.stopPropagation();
            const result = await storiesService.toggleHype(this.dataset.id);
            this.classList.toggle('active', result.isHyped);
            this.querySelector('.action-count').textContent = result.hypes;
        });
    });

    document.querySelectorAll('.comment-btn').forEach(btn => {
        btn.addEventListener('click', async function (e) {
            e.stopPropagation();
            const id = this.dataset.id;
            const commentsSection = document.getElementById(`comments-${id}`);
            commentsSection.style.display = commentsSection.style.display === 'none' ? 'block' : 'none';
        });
    });

    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', async function (e) {
            e.stopPropagation();
            const id = this.dataset.id;
            const shareUrl = `${window.location.origin}/complaint/${id}`;
            await navigator.clipboard.writeText(shareUrl);
            await storiesService.trackShare(id);
            window.appFeedback.notify('Link copied to clipboard.', { type: 'success' });
        });
    });

    document.querySelectorAll('.btn-send-comment').forEach(btn => {
        btn.addEventListener('click', async function (e) {
            e.stopPropagation();
            const id = this.dataset.id;
            const input = document.querySelector(`.comment-input[data-id="${id}"]`);
            const text = input.value.trim();

            if (text) {
                const result = await storiesService.addComment(id, text);
                const commentsList = document.querySelector(`#comments-${id} .comments-list`);

                const noComments = commentsList.querySelector('.no-comments');
                if (noComments) noComments.remove();

                const commentHTML = `
                    <div class="comment-item">
                        <strong>${escapeHtml(result.data.user?.firstName || 'You')}:</strong> ${escapeHtml(result.data.text)}
                    </div>
                `;
                commentsList.insertAdjacentHTML('beforeend', commentHTML);

                const commentBtn = document.querySelector(`.comment-btn[data-id="${id}"]`);
                const countSpan = commentBtn.querySelector('.action-count');
                countSpan.textContent = parseInt(countSpan.textContent) + 1;

                input.value = '';
            }
        });
    });
}
