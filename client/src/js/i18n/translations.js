/**
 * Bilingual (English & Hindi) copy catalog and runtime i18n utilities for Meri Shikayat.
 * Both locales maintain 100% key parity (enforced by client/test/accessibility-contract.test.mjs).
 */

export const SUPPORTED_LANGUAGES = ['en', 'hi'];
const STORAGE_KEY = 'language';

export const translations = {
    en: {
        // Brand & Navigation
        'brand.tagline': 'Your Voice, Our Priority',
        'nav.home': 'Home',
        'nav.features': 'Features',
        'nav.howItWorks': 'How It Works',
        'nav.authorities': 'Authorities',
        'nav.about': 'About',
        'nav.faq': 'FAQ',
        'nav.help': 'Help Center',
        'nav.contact': 'Contact',
        'nav.login': 'Login',
        'nav.signup': 'Sign Up',
        'nav.dashboard': 'Dashboard',
        'nav.submitComplaint': 'Submit Complaint',
        'nav.community': 'Community',
        'nav.profile': 'Profile',
        'nav.language': 'Language',
        'nav.openMenu': 'Open navigation menu',

        // Bottom Navigation
        'bottomNav.aria': 'Primary mobile navigation',
        'bottomNav.home': 'Home',
        'bottomNav.dashboard': 'Dashboard',
        'bottomNav.fileComplaint': 'File complaint',
        'bottomNav.community': 'Community',
        'bottomNav.profile': 'Profile',

        // Hero Section
        'hero.eyebrow': 'Transparent Civic Grievance Platform',
        'hero.title': 'Voice Your Concerns, Drive Change',
        'hero.subtitle': 'A transparent platform to register and track your complaints with government authorities',
        'hero.cta.primary': 'Register Complaint',
        'hero.cta.secondary': 'Learn More',

        // Trust Section
        'trust.title': 'Trusted by Citizens Across India',
        'trust.complaints.label': 'Complaints Registered',
        'trust.complaints.desc': 'Filed by citizens',
        'trust.resolved.label': 'Successfully Resolved',
        'trust.resolved.desc': 'Verified resolutions',
        'trust.resolution.label': 'Days Avg. Resolution Time',
        'trust.resolution.desc': 'Quick response',
        'trust.users.label': 'Active Users',

        // How It Works
        'how.title': 'How It Works',
        'how.step1.title': 'Register Your Complaint',
        'how.step1.desc': 'Submit your complaint through text, image, audio, or video',
        'how.step2.title': 'Track Progress',
        'how.step2.desc': 'Monitor the status of your complaint in real-time',
        'how.step3.title': 'Get Resolution',
        'how.step3.desc': 'Receive updates and resolution from authorities',

        // Features
        'features.title': 'Powerful Features',
        'features.new': 'NEW',
        'features.multimodal.title': 'Multi-Modal Submission',
        'features.multimodal.desc': 'Submit complaints via text, image, audio, or video',
        'features.realtime.title': 'Real-Time Tracking',
        'features.realtime.desc': 'Track your complaint status with live updates',
        'features.ai.title': 'AI/ML Powered',
        'features.ai.desc': 'Smart categorization and prioritization to route complaints faster',
        'features.gamification.title': 'Civic Impact Score',
        'features.gamification.desc': 'Earn badges, impact scores, and achievements for participation',
        'features.secure.title': 'Secure & Private',
        'features.secure.desc': 'Your data is encrypted and protected',
        'features.social.title': 'Community Engagement',
        'features.social.desc': 'Comment, hype, and share resolved stories with your neighbourhood',
        'features.transparent.title': 'Transparent Process',
        'features.transparent.desc': 'Complete visibility into complaint handling',

        // Authorities Section
        'authorities.title': 'Connected Authorities',
        'authorities.subtitle': 'We work with government departments to ensure your complaints reach the right people',
        'authorities.police': 'Police Department',
        'authorities.municipal': 'Municipal Corporation',
        'authorities.electricity': 'Electricity Board',
        'authorities.water': 'Water Supply',
        'authorities.more': 'View All Departments',

        // Impact & Testimonials
        'impact.title': 'Community Impact',
        'impact.recent': 'Recent Activities',
        'impact.empty': 'Verified aggregate impact is shown above. Sign in to view published resolved stories.',
        'testimonials.title': 'What Citizens Say',
        'testimonials.empty': 'No verified citizen testimonials have been published yet.',

        // Scope Section
        'scope.title': 'Scope of Service',
        'scope.yes.title': 'We Handle',
        'scope.yes.1': 'Public infrastructure issues',
        'scope.yes.2': 'Civic amenities complaints',
        'scope.yes.3': 'Government service issues',
        'scope.yes.4': 'Public safety concerns',
        'scope.yes.5': 'Environmental violations',
        'scope.no.title': 'We Don\'t Handle',
        'scope.no.1': 'Private disputes',
        'scope.no.2': 'Legal matters',
        'scope.no.3': 'Medical emergencies',
        'scope.no.4': 'Personal grievances',
        'scope.emergency': 'For emergencies, call 112',

        // Footer
        'footer.tagline': 'Empowering citizens to voice their concerns',
        'footer.about.title': 'About Us',
        'footer.about.desc': 'Meri Shikayat is a citizen-centric platform connecting people directly with government authorities. We believe in transparency, accountability, and quick resolution.',
        'footer.quick.title': 'Quick Links',
        'footer.quick.home': 'Home',
        'footer.quick.about': 'About Us',
        'footer.quick.howItWorks': 'How It Works',
        'footer.quick.stories': 'Success Stories',
        'footer.quick.contact': 'Contact',
        'footer.quick.faq': 'FAQ',
        'footer.legal.title': 'Legal',
        'footer.legal.privacy': 'Privacy Policy',
        'footer.legal.terms': 'Terms of Service',
        'footer.legal.disclaimer': 'Disclaimer',
        'footer.legal.guidelines': 'Community Guidelines',
        'footer.contact.title': 'Contact Us',
        'footer.contact.page': 'Contact Page',
        'footer.contact.help': 'Help Center',
        'footer.contact.email': 'Email',
        'footer.contact.phone': 'Phone',
        'footer.social.title': 'Social Media',
        'footer.social.viewAll': 'View All Feeds',
        'footer.copyright': '© 2026 Meri Shikayat. All rights reserved.',

        // Auth & Login
        'auth.backHome': '← Back to Home',
        'auth.backLogin': '← Back to Login',
        'auth.back': '← Back',
        'login.welcome': 'Welcome Back!',
        'login.chooseRole': 'Choose your account type to login',
        'login.changeRole': '← Change Account Type',
        'login.title': 'Login',
        'login.subtitle': 'Enter your credentials to continue',
        'login.identifier': 'Email or Phone Number',
        'login.identifierPlaceholder': 'yourname@example.com or 9876543210',
        'login.identifierHint': 'Example: rahul@gmail.com or 9876543210',
        'login.password': 'Password',
        'login.passwordPlaceholder': 'Enter your password',
        'login.rememberMe': 'Remember me',
        'login.forgotPassword': 'Forgot Password?',
        'login.submit': 'Login to Your Account',
        'login.noAccount': 'Don\'t have an account?',
        'login.registerLink': 'Register here',
        'login.roleNote': 'Select your account type to access the appropriate dashboard and features.',
        'login.role.citizen': 'General User',
        'login.role.citizenDesc': 'Login to file and track your complaints',
        'login.role.admin': 'Admin',
        'login.role.adminDesc': 'Access admin dashboard and manage complaints',
        'login.role.contractor': 'Contractor',
        'login.role.contractorDesc': 'Access assigned jobs and update progress',
        'login.role.superAdmin': 'Super Admin',
        'login.role.superAdminDesc': 'Full system access and control',
        'login.roleForm.citizenTitle': 'General User Login',
        'login.roleForm.citizenSubtitle': 'Login to access your account and manage complaints',
        'login.roleForm.adminTitle': 'Admin Login',
        'login.roleForm.adminSubtitle': 'Access admin dashboard and manage system',
        'login.roleForm.contractorTitle': 'Contractor Login',
        'login.roleForm.contractorSubtitle': 'Access your assigned jobs and update progress',
        'login.roleForm.superAdminTitle': 'Super Admin Login',
        'login.roleForm.superAdminSubtitle': 'Full system access and control',
        'login.adminPortalNotice': 'Administrators must verify with two-step email OTP via the dedicated portal.',
        'login.adminPortalLink': 'Open Admin Portal Login →',

        // Forgot Password
        'forgot.title': 'Reset Your Password',
        'forgot.subtitle': 'Enter your email or phone number to receive a verification code',
        'forgot.hint': 'We\'ll send a 6-digit OTP to reset your password',
        'forgot.send': 'Send Reset Code',
        'forgot.sending': 'Sending...',
        'forgot.remember': 'Remember your password?',
        'forgot.verifyTitle': 'Verify OTP',
        'forgot.verifyBtn': 'Verify OTP',
        'forgot.verifying': 'Verifying...',
        'forgot.resend': 'Resend OTP',
        'forgot.resetBtn': 'Reset Password',
        'forgot.resetting': 'Resetting...',

        // Common
        'common.loading': 'Loading...',
        'common.error': 'Something went wrong',
        'common.success': 'Success!',
        'common.unavailable': 'Unavailable',
        'common.retry': 'Try Again',
        'common.cancel': 'Cancel',
        'common.close': 'Close',
        'common.save': 'Save',

        // Dashboard
        'dashboard.loading': 'Loading your dashboard',
        'dashboard.welcome': 'Welcome back',
        'dashboard.profile': 'Profile',
        'dashboard.logout': 'Logout',
        'dashboard.verifyTitle': 'Account Verification Required',
        'dashboard.verifySingle': 'Please verify your email or phone number to fully activate your account.',
        'dashboard.verifyBoth': 'Please verify both your email and phone number to fully activate your account.',
        'dashboard.verifyNow': 'Verify Now',
        'dashboard.reportIssue': 'Report an Issue',
        'dashboard.reportHint': 'Help improve your community',
        'dashboard.totalIssues': 'Total Issues',
        'dashboard.lifetime': 'Lifetime submissions',
        'dashboard.inProgress': 'In Progress',
        'dashboard.awaiting': 'Awaiting resolution',
        'dashboard.resolved': 'Resolved',
        'dashboard.successRate': 'Success rate',
        'dashboard.myComplaints': 'My Complaints',
        'dashboard.filterAll': 'All',
        'dashboard.filterPending': 'Pending',
        'dashboard.filterResolved': 'Resolved',
        'dashboard.filterRejected': 'Rejected',
        'dashboard.errorTitle': 'Dashboard unavailable',
        'dashboard.errorDesc': 'We could not load your complaints and statistics. Please try again.',

        // Complaint Submission
        'complaint.header': 'Register Your Complaint',
        'complaint.subtitle': 'Your voice matters. Help us make your community better.',
        'complaint.titleLabel': 'Complaint title',
        'complaint.titlePlaceholder': 'Briefly summarize the issue',
        'complaint.descLabel': 'Describe Your Issue',
        'complaint.descPlaceholder': 'Please describe the problem in detail...',
        'complaint.categoryLabel': 'Select Category',
        'complaint.chooseCategory': 'Choose a category...',
        'complaint.otherCategory': 'Other (Specify below)',
        'complaint.customCategoryPlaceholder': 'Enter your category...',
        'complaint.evidenceLabel': 'Add Evidence (Optional)',
        'complaint.photo': 'Photo',
        'complaint.photoDesc': 'Upload or capture',
        'complaint.video': 'Video',
        'complaint.videoDesc': 'Upload or record',

        // Profile
        'profile.loading': 'Loading your profile...',
        'profile.back': '← Back to Dashboard',
        'profile.title': 'My Profile',
        'profile.completion': 'Profile Completion',
        'profile.completePrompt': 'Complete your profile:',
        'profile.completeMsg': 'Your profile is complete!',
        'profile.memberSince': 'Member since',
        'profile.errorTitle': 'Failed to load profile',

        // Authorities Directory
        'authDir.loading': 'Loading departments',
        'authDir.emptyTitle': 'No departments available',
        'authDir.emptyDesc': 'Connected government departments will appear here when they become available.',
        'authDir.errorTitle': 'Departments unavailable',
        'authDir.errorDesc': 'We could not load the department directory. Please try again.',
        'authDir.title': 'Connected Authorities',
        'authDir.subtitle': 'Government departments working with Meri Shikayat',
        'authDir.connectedDepts': 'Connected Departments',
        'authDir.liveStats': 'Live Statistics',
        'authDir.allActive': 'All Departments Active',
        'authDir.support247': 'Support Available',
        'authDir.primaryTitle': 'Primary Departments',
        'authDir.additionalTitle': 'Additional Departments',
        'authDir.viewDetails': 'View Details →',
        'authDir.ctaTitle': 'Need to File a Complaint?',
        'authDir.ctaDesc': 'Our connected departments are ready to help resolve your issues',

        // Authority Detail
        'authDetail.loading': 'Loading department information',
        'authDetail.notFound': 'Department not found',
        'authDetail.notFoundDesc': 'The requested department is unavailable or may have been removed.',
        'authDetail.errorTitle': 'Department unavailable',
        'authDetail.errorDesc': 'We could not load this department. Please try again.',
        'authDetail.back': '← Back to Authorities',
        'authDetail.statsTitle': 'Performance Statistics',
        'authDetail.received': 'Received',
        'authDetail.inProgress': 'In Progress',
        'authDetail.resolved': 'Resolved',
        'authDetail.avgResponse': 'Avg Response Time',
        'authDetail.avgResolution': 'Avg Resolution Time',
        'authDetail.avgRating': 'Average Rating',
        'authDetail.officesTitle': 'Offices & Contact Information',
        'authDetail.address': 'Address',
        'authDetail.phones': 'Phone Numbers',
        'authDetail.emails': 'Email Addresses',
        'authDetail.hours': 'Office Hours',
        'authDetail.available247': '24/7 Available',
        'authDetail.personnelTitle': 'Key Personnel',
        'authDetail.ctaTitle': 'Need to File a Complaint?',
        'authDetail.ctaDesc': 'Report issues related to',
        'authDetail.ctaBtn': 'File Complaint with',
        'authDetail.viewAll': 'View All Departments',

        // Verify Account
        'verify.title': 'Verify Your Account',
        'verify.both': 'Please verify both your email and phone number to activate your account.',
        'verify.either': 'Please verify your email or phone number to activate your account.',
        'verify.errorTitle': 'Error Loading Verification',
        'verify.errorDesc': 'Please try again or contact support.',
        'verify.goDashboard': 'Go to Dashboard',
        'verify.doneTitle': 'Account Verified!',
        'verify.doneDesc': 'Your account has been successfully verified.',
        'verify.emailTitle': 'Email Verification',
        'verify.phoneTitle': 'Phone Verification',
        'verify.verified': 'Verified',

        // Admin Dashboard
        'adminDash.portal': 'ADMIN PORTAL',
        'adminDash.title': 'Admin Dashboard',
        'adminDash.complaints': 'Complaints',
        'adminDash.pendingAdmins': 'Pending Admins',
        'adminDash.permissions': 'Permissions',
        'adminDash.myAccess': 'My Access',
        'adminDash.welcome': 'Welcome back',
        'adminDash.totalComplaints': 'Total Complaints',
        'adminDash.pending': 'Pending',
        'adminDash.resolved': 'Resolved',
        'adminDash.activeUsers': 'Active Users',

        // Registration
        'reg.step1': 'Select Role',
        'reg.step2': 'Basic Info',
        'reg.step3': 'Complete',
        'reg.alreadyHave': 'Already have an account?',
        'reg.loginHere': 'Login here'
    },

    hi: {
        // Brand & Navigation
        'brand.tagline': 'आपकी आवाज़, हमारी प्राथमिकता',
        'nav.home': 'होम',
        'nav.features': 'विशेषताएं',
        'nav.howItWorks': 'यह कैसे काम करता है',
        'nav.authorities': 'विभाग',
        'nav.about': 'हमारे बारे में',
        'nav.faq': 'अक्सर पूछे जाने वाले प्रश्न',
        'nav.help': 'सहायता केंद्र',
        'nav.contact': 'संपर्क करें',
        'nav.login': 'लॉगिन',
        'nav.signup': 'साइन अप',
        'nav.dashboard': 'डैशबोर्ड',
        'nav.submitComplaint': 'शिकायत दर्ज करें',
        'nav.community': 'समुदाय',
        'nav.profile': 'प्रोफ़ाइल',
        'nav.language': 'भाषा',
        'nav.openMenu': 'नेविगेशन मेनू खोलें',

        // Bottom Navigation
        'bottomNav.aria': 'मुख्य मोबाइल नेविगेशन',
        'bottomNav.home': 'होम',
        'bottomNav.dashboard': 'डैशबोर्ड',
        'bottomNav.fileComplaint': 'शिकायत दर्ज करें',
        'bottomNav.community': 'समुदाय',
        'bottomNav.profile': 'प्रोफ़ाइल',

        // Hero Section
        'hero.eyebrow': 'पारदर्शी नागरिक शिकायत निवारण मंच',
        'hero.title': 'अपनी चिंताओं को आवाज़ दें, बदलाव लाएं',
        'hero.subtitle': 'सरकारी अधिकारियों के साथ अपनी शिकायतें दर्ज करने और ट्रैक करने के लिए एक पारदर्शी मंच',
        'hero.cta.primary': 'शिकायत दर्ज करें',
        'hero.cta.secondary': 'और जानें',

        // Trust Section
        'trust.title': 'पूरे भारत में नागरिकों द्वारा विश्वसनीय',
        'trust.complaints.label': 'दर्ज शिकायतें',
        'trust.complaints.desc': 'नागरिकों द्वारा दर्ज',
        'trust.resolved.label': 'सफलतापूर्वक हल',
        'trust.resolved.desc': 'सत्यापित समाधान',
        'trust.resolution.label': 'दिन औसत समाधान समय',
        'trust.resolution.desc': 'तेज़ प्रतिक्रिया',
        'trust.users.label': 'सक्रिय उपयोगकर्ता',

        // How It Works
        'how.title': 'यह कैसे काम करता है',
        'how.step1.title': 'अपनी शिकायत दर्ज करें',
        'how.step1.desc': 'टेक्स्ट, इमेज, ऑडियो या वीडियो के माध्यम से अपनी शिकायत सबमिट करें',
        'how.step2.title': 'प्रगति ट्रैक करें',
        'how.step2.desc': 'रियल-टाइम में अपनी शिकायत की स्थिति की निगरानी करें',
        'how.step3.title': 'समाधान प्राप्त करें',
        'how.step3.desc': 'अधिकारियों से अपडेट और समाधान प्राप्त करें',

        // Features
        'features.title': 'शक्तिशाली विशेषताएं',
        'features.new': 'नया',
        'features.multimodal.title': 'मल्टी-मोडल सबमिशन',
        'features.multimodal.desc': 'टेक्स्ट, इमेज, ऑडियो या वीडियो के माध्यम से शिकायत दर्ज करें',
        'features.realtime.title': 'रियल-टाइम ट्रैकिंग',
        'features.realtime.desc': 'लाइव अपडेट के साथ अपनी शिकायत की स्थिति ट्रैक करें',
        'features.ai.title': 'AI/ML संचालित',
        'features.ai.desc': 'शिकायतों को तेजी से सही विभाग तक पहुंचाने के लिए स्मार्ट श्रेणीकरण',
        'features.gamification.title': 'नागरिक प्रभाव स्कोर',
        'features.gamification.desc': 'सहभागिता के लिए बैज, प्रभाव स्कोर और उपलब्धियां पाएं',
        'features.secure.title': 'सुरक्षित और निजी',
        'features.secure.desc': 'आपका डेटा एन्क्रिप्टेड और सुरक्षित है',
        'features.social.title': 'सामुदायिक जुड़ाव',
        'features.social.desc': 'हल की गई कहानियों पर टिप्पणी करें, समर्थन दें और साझा करें',
        'features.transparent.title': 'पारदर्शी प्रक्रिया',
        'features.transparent.desc': 'शिकायत प्रबंधन में पूर्ण दृश्यता',

        // Authorities Section
        'authorities.title': 'जुड़े हुए विभाग',
        'authorities.subtitle': 'हम सरकारी विभागों के साथ काम करते हैं ताकि आपकी शिकायतें सही लोगों तक पहुंचें',
        'authorities.police': 'पुलिस विभाग',
        'authorities.municipal': 'नगर निगम',
        'authorities.electricity': 'बिजली बोर्ड',
        'authorities.water': 'जल आपूर्ति',
        'authorities.more': 'सभी विभाग देखें',

        // Impact & Testimonials
        'impact.title': 'सामुदायिक प्रभाव',
        'impact.recent': 'हाल की गतिविधियां',
        'impact.empty': 'सत्यापित प्रभाव आंकड़े ऊपर दिखाए गए हैं। प्रकाशित कहानियां देखने के लिए लॉगिन करें।',
        'testimonials.title': 'नागरिक क्या कहते हैं',
        'testimonials.empty': 'अभी तक कोई सत्यापित नागरिक प्रशंसापत्र प्रकाशित नहीं हुआ है।',

        // Scope Section
        'scope.title': 'सेवा का दायरा',
        'scope.yes.title': 'हम संभालते हैं',
        'scope.yes.1': 'सार्वजनिक बुनियादी ढांचे के मुद्दे',
        'scope.yes.2': 'नागरिक सुविधाओं की शिकायतें',
        'scope.yes.3': 'सरकारी सेवा के मुद्दे',
        'scope.yes.4': 'सार्वजनिक सुरक्षा चिंताएं',
        'scope.yes.5': 'पर्यावरण उल्लंघन',
        'scope.no.title': 'हम नहीं संभालते',
        'scope.no.1': 'निजी विवाद',
        'scope.no.2': 'कानूनी मामले',
        'scope.no.3': 'चिकित्सा आपातकाल',
        'scope.no.4': 'व्यक्तिगत शिकायतें',
        'scope.emergency': 'आपातकाल के लिए, 112 पर कॉल करें',

        // Footer
        'footer.tagline': 'नागरिकों को अपनी चिंताओं को आवाज़ देने के लिए सशक्त बनाना',
        'footer.about.title': 'हमारे बारे में',
        'footer.about.desc': 'मेरी शिकायत एक नागरिक-केंद्रित मंच है जो नागरिकों को सरकारी अधिकारियों के साथ सीधे जोड़ता है। हम पारदर्शिता, जवाबदेही और तेज़ समाधान में विश्वास करते हैं।',
        'footer.quick.title': 'त्वरित लिंक',
        'footer.quick.home': 'होम',
        'footer.quick.about': 'हमारे बारे में',
        'footer.quick.howItWorks': 'यह कैसे काम करता है',
        'footer.quick.stories': 'सफलता की कहानियां',
        'footer.quick.contact': 'संपर्क करें',
        'footer.quick.faq': 'अक्सर पूछे जाने वाले प्रश्न',
        'footer.legal.title': 'कानूनी',
        'footer.legal.privacy': 'गोपनीयता नीति',
        'footer.legal.terms': 'सेवा की शर्तें',
        'footer.legal.disclaimer': 'अस्वीकरण',
        'footer.legal.guidelines': 'सामुदायिक दिशानिर्देश',
        'footer.contact.title': 'संपर्क करें',
        'footer.contact.page': 'संपर्क पृष्ठ',
        'footer.contact.help': 'सहायता केंद्र',
        'footer.contact.email': 'ईमेल',
        'footer.contact.phone': 'फोन',
        'footer.social.title': 'सोशल मीडिया',
        'footer.social.viewAll': 'सभी फीड देखें',
        'footer.copyright': '© 2026 मेरी शिकायत। सर्वाधिकार सुरक्षित।',

        // Auth & Login
        'auth.backHome': '← होम पर वापस जाएं',
        'auth.backLogin': '← लॉगिन पर वापस जाएं',
        'auth.back': '← वापस',
        'login.welcome': 'वापसी पर स्वागत है!',
        'login.chooseRole': 'लॉगिन करने के लिए अपना खाता प्रकार चुनें',
        'login.changeRole': '← खाता प्रकार बदलें',
        'login.title': 'लॉगिन',
        'login.subtitle': 'जारी रखने के लिए अपना विवरण दर्ज करें',
        'login.identifier': 'ईमेल या फोन नंबर',
        'login.identifierPlaceholder': 'yourname@example.com या 9876543210',
        'login.identifierHint': 'उदाहरण: rahul@gmail.com या 9876543210',
        'login.password': 'पासवर्ड',
        'login.passwordPlaceholder': 'अपना पासवर्ड दर्ज करें',
        'login.rememberMe': 'मुझे याद रखें',
        'login.forgotPassword': 'पासवर्ड भूल गए?',
        'login.submit': 'लॉगिन करें',
        'login.noAccount': 'खाता नहीं है?',
        'login.registerLink': 'यहां पंजीकरण करें',
        'login.roleNote': 'सही डैशबोर्ड और सुविधाओं के लिए अपना खाता प्रकार चुनें।',
        'login.role.citizen': 'सामान्य उपयोगकर्ता',
        'login.role.citizenDesc': 'शिकायत दर्ज करने और ट्रैक करने के लिए लॉगिन करें',
        'login.role.admin': 'एडमिन',
        'login.role.adminDesc': 'एडमिन डैशबोर्ड खोलें और शिकायतें प्रबंधित करें',
        'login.role.contractor': 'ठेकेदार',
        'login.role.contractorDesc': 'सौंपे गए कार्य देखें और प्रगति अपडेट करें',
        'login.role.superAdmin': 'सुपर एडमिन',
        'login.role.superAdminDesc': 'पूर्ण सिस्टम नियंत्रण और प्रबंधन',
        'login.roleForm.citizenTitle': 'सामान्य उपयोगकर्ता लॉगिन',
        'login.roleForm.citizenSubtitle': 'अपना खाता खोलने और शिकायतें प्रबंधित करने के लिए लॉगिन करें',
        'login.roleForm.adminTitle': 'एडमिन लॉगिन',
        'login.roleForm.adminSubtitle': 'एडमिन डैशबोर्ड खोलें और सिस्टम प्रबंधित करें',
        'login.roleForm.contractorTitle': 'ठेकेदार लॉगिन',
        'login.roleForm.contractorSubtitle': 'सौंपे गए कार्य देखें और प्रगति अपडेट करें',
        'login.roleForm.superAdminTitle': 'सुपर एडमिन लॉगिन',
        'login.roleForm.superAdminSubtitle': 'पूर्ण सिस्टम नियंत्रण और प्रबंधन',
        'login.adminPortalNotice': 'एडमिन को समर्पित पोर्टल के माध्यम से टू-स्टेप ईमेल OTP से सत्यापन करना होगा।',
        'login.adminPortalLink': 'एडमिन पोर्टल लॉगिन खोलें →',

        // Forgot Password
        'forgot.title': 'अपना पासवर्ड रीसेट करें',
        'forgot.subtitle': 'सत्यापन कोड प्राप्त करने के लिए अपना ईमेल या फोन नंबर दर्ज करें',
        'forgot.hint': 'हम पासवर्ड रीसेट करने के लिए 6 अंकों का OTP भेजेंगे',
        'forgot.send': 'रीसेट कोड भेजें',
        'forgot.sending': 'भेजा जा रहा है...',
        'forgot.remember': 'पासवर्ड याद है?',
        'forgot.verifyTitle': 'OTP सत्यापित करें',
        'forgot.verifyBtn': 'OTP सत्यापित करें',
        'forgot.verifying': 'सत्यापित किया जा रहा है...',
        'forgot.resend': 'OTP पुनः भेजें',
        'forgot.resetBtn': 'पासवर्ड रीसेट करें',
        'forgot.resetting': 'रीसेट हो रहा है...',

        // Common
        'common.loading': 'लोड हो रहा है...',
        'common.error': 'कुछ गलत हो गया',
        'common.success': 'सफलता!',
        'common.unavailable': 'उपलब्ध नहीं',
        'common.retry': 'पुनः प्रयास करें',
        'common.cancel': 'रद्द करें',
        'common.close': 'बंद करें',
        'common.save': 'सहेजें',

        // Dashboard
        'dashboard.loading': 'आपका डैशबोर्ड लोड हो रहा है',
        'dashboard.welcome': 'वापसी पर स्वागत है',
        'dashboard.profile': 'प्रोफ़ाइल',
        'dashboard.logout': 'लॉगआउट',
        'dashboard.verifyTitle': 'खाता सत्यापन आवश्यक है',
        'dashboard.verifySingle': 'अपना खाता पूरी तरह सक्रिय करने के लिए कृपया अपना ईमेल या फोन नंबर सत्यापित करें।',
        'dashboard.verifyBoth': 'अपना खाता पूरी तरह सक्रिय करने के लिए कृपया अपना ईमेल और फोन नंबर दोनों सत्यापित करें।',
        'dashboard.verifyNow': 'अभी सत्यापित करें',
        'dashboard.reportIssue': 'समस्या दर्ज करें',
        'dashboard.reportHint': 'अपने समुदाय को बेहतर बनाने में मदद करें',
        'dashboard.totalIssues': 'कुल शिकायतें',
        'dashboard.lifetime': 'अब तक दर्ज',
        'dashboard.inProgress': 'प्रगति में',
        'dashboard.awaiting': 'समाधान की प्रतीक्षा में',
        'dashboard.resolved': 'हल की गईं',
        'dashboard.successRate': 'सफलता दर',
        'dashboard.myComplaints': 'मेरी शिकायतें',
        'dashboard.filterAll': 'सभी',
        'dashboard.filterPending': 'लंबित',
        'dashboard.filterResolved': 'हल',
        'dashboard.filterRejected': 'अस्वीकृत',
        'dashboard.errorTitle': 'डैशबोर्ड उपलब्ध नहीं',
        'dashboard.errorDesc': 'हम आपकी शिकायतें और आंकड़े लोड नहीं कर सके। कृपया पुनः प्रयास करें।',

        // Complaint Submission
        'complaint.header': 'अपनी शिकायत दर्ज करें',
        'complaint.subtitle': 'आपकी आवाज़ महत्वपूर्ण है। अपने समुदाय को बेहतर बनाने में मदद करें।',
        'complaint.titleLabel': 'शिकायत का शीर्षक',
        'complaint.titlePlaceholder': 'समस्या को संक्षेप में लिखें',
        'complaint.descLabel': 'अपनी समस्या का वर्णन करें',
        'complaint.descPlaceholder': 'कृपया समस्या का विस्तार से वर्णन करें...',
        'complaint.categoryLabel': 'श्रेणी चुनें',
        'complaint.chooseCategory': 'एक श्रेणी चुनें...',
        'complaint.otherCategory': 'अन्य (नीचे लिखें)',
        'complaint.customCategoryPlaceholder': 'अपनी श्रेणी दर्ज करें...',
        'complaint.evidenceLabel': 'प्रमाण जोड़ें (वैकल्पिक)',
        'complaint.photo': 'फ़ोटो',
        'complaint.photoDesc': 'अपलोड करें या खींचें',
        'complaint.video': 'वीडियो',
        'complaint.videoDesc': 'अपलोड करें या रिकॉर्ड करें',

        // Profile
        'profile.loading': 'आपकी प्रोफ़ाइल लोड हो रही है...',
        'profile.back': '← डैशबोर्ड पर वापस जाएं',
        'profile.title': 'मेरी प्रोफ़ाइल',
        'profile.completion': 'प्रोफ़ाइल पूर्णता',
        'profile.completePrompt': 'अपनी प्रोफ़ाइल पूरी करें:',
        'profile.completeMsg': 'आपकी प्रोफ़ाइल पूरी हो गई है!',
        'profile.memberSince': 'सदस्य बने',
        'profile.errorTitle': 'प्रोफ़ाइल लोड नहीं हो सकी',

        // Authorities Directory
        'authDir.loading': 'विभाग लोड हो रहे हैं',
        'authDir.emptyTitle': 'कोई विभाग उपलब्ध नहीं है',
        'authDir.emptyDesc': 'जुड़े हुए सरकारी विभाग उपलब्ध होने पर यहां दिखाई देंगे।',
        'authDir.errorTitle': 'विभाग उपलब्ध नहीं',
        'authDir.errorDesc': 'हम विभाग निर्देशिका लोड नहीं कर सके। कृपया पुनः प्रयास करें।',
        'authDir.title': 'जुड़े हुए विभाग',
        'authDir.subtitle': 'मेरी शिकायत के साथ कार्यरत सरकारी विभाग',
        'authDir.connectedDepts': 'जुड़े विभाग',
        'authDir.liveStats': 'लाइव आंकड़े',
        'authDir.allActive': 'सभी विभाग सक्रिय',
        'authDir.support247': 'सहायता उपलब्ध',
        'authDir.primaryTitle': 'प्रमुख विभाग',
        'authDir.additionalTitle': 'अतिरिक्त विभाग',
        'authDir.viewDetails': 'विवरण देखें →',
        'authDir.ctaTitle': 'शिकायत दर्ज करनी है?',
        'authDir.ctaDesc': 'हमारे जुड़े विभाग आपकी समस्या के समाधान के लिए तैयार हैं',

        // Authority Detail
        'authDetail.loading': 'विभाग की जानकारी लोड हो रही है',
        'authDetail.notFound': 'विभाग नहीं मिला',
        'authDetail.notFoundDesc': 'अनुरोधित विभाग उपलब्ध नहीं है या हटाया जा चुका है।',
        'authDetail.errorTitle': 'विभाग उपलब्ध नहीं',
        'authDetail.errorDesc': 'हम यह विभाग लोड नहीं कर सके। कृपया पुनः प्रयास करें।',
        'authDetail.back': '← सभी विभागों पर वापस जाएं',
        'authDetail.statsTitle': 'प्रदर्शन आंकड़े',
        'authDetail.received': 'प्राप्त',
        'authDetail.inProgress': 'प्रगति में',
        'authDetail.resolved': 'हल',
        'authDetail.avgResponse': 'औसत प्रतिक्रिया समय',
        'authDetail.avgResolution': 'औसत समाधान समय',
        'authDetail.avgRating': 'औसत रेटिंग',
        'authDetail.officesTitle': 'कार्यालय और संपर्क जानकारी',
        'authDetail.address': 'पता',
        'authDetail.phones': 'फ़ोन नंबर',
        'authDetail.emails': 'ईमेल पते',
        'authDetail.hours': 'कार्यालय समय',
        'authDetail.available247': '24/7 उपलब्ध',
        'authDetail.personnelTitle': 'प्रमुख अधिकारी',
        'authDetail.ctaTitle': 'शिकायत दर्ज करनी है?',
        'authDetail.ctaDesc': 'इससे संबंधित समस्याएं दर्ज करें:',
        'authDetail.ctaBtn': 'शिकायत दर्ज करें:',
        'authDetail.viewAll': 'सभी विभाग देखें',

        // Verify Account
        'verify.title': 'अपना खाता सत्यापित करें',
        'verify.both': 'अपना खाता सक्रिय करने के लिए कृपया ईमेल और फोन नंबर दोनों सत्यापित करें।',
        'verify.either': 'अपना खाता सक्रिय करने के लिए कृपया अपना ईमेल या फोन नंबर सत्यापित करें।',
        'verify.errorTitle': 'सत्यापन लोड करने में त्रुटि',
        'verify.errorDesc': 'कृपया पुनः प्रयास करें या सहायता से संपर्क करें।',
        'verify.goDashboard': 'डैशबोर्ड पर जाएं',
        'verify.doneTitle': 'खाता सत्यापित हो गया!',
        'verify.doneDesc': 'आपका खाता सफलतापूर्वक सत्यापित हो गया है।',
        'verify.emailTitle': 'ईमेल सत्यापन',
        'verify.phoneTitle': 'फ़ोन सत्यापन',
        'verify.verified': 'सत्यापित',

        // Admin Dashboard
        'adminDash.portal': 'एडमिन पोर्टल',
        'adminDash.title': 'एडमिन डैशबोर्ड',
        'adminDash.complaints': 'शिकायतें',
        'adminDash.pendingAdmins': 'लंबित एडमिन',
        'adminDash.permissions': 'अनुमतियां',
        'adminDash.myAccess': 'मेरी पहुंच',
        'adminDash.welcome': 'वापसी पर स्वागत है',
        'adminDash.totalComplaints': 'कुल शिकायतें',
        'adminDash.pending': 'लंबित',
        'adminDash.resolved': 'हल की गईं',
        'adminDash.activeUsers': 'सक्रिय उपयोगकर्ता',

        // Registration
        'reg.step1': 'भूमिका चुनें',
        'reg.step2': 'बुनियादी जानकारी',
        'reg.step3': 'पूर्ण',
        'reg.alreadyHave': 'पहले से खाता है?',
        'reg.loginHere': 'यहां लॉगिन करें'
    }
};

export function getLanguage() {
    try {
        const stored = globalThis.localStorage?.getItem(STORAGE_KEY);
        if (stored && SUPPORTED_LANGUAGES.includes(stored)) return stored;
    } catch {
        // Storage may be unavailable in restricted browsing contexts.
    }
    return 'en';
}

export function setLanguage(lang) {
    const next = SUPPORTED_LANGUAGES.includes(lang) ? lang : 'en';
    try {
        globalThis.localStorage?.setItem(STORAGE_KEY, next);
    } catch {
        // Storage may be unavailable in restricted browsing contexts.
    }
    if (globalThis.document?.documentElement) {
        globalThis.document.documentElement.lang = next;
    }
    globalThis.window?.dispatchEvent?.(new CustomEvent('languagechange', { detail: { lang: next } }));
    return next;
}

export function initLanguage() {
    const lang = getLanguage();
    if (globalThis.document?.documentElement) {
        globalThis.document.documentElement.lang = lang;
    }
    return lang;
}

export function toggleLanguage() {
    return setLanguage(getLanguage() === 'en' ? 'hi' : 'en');
}

export function t(key, lang = getLanguage()) {
    return translations[lang]?.[key] || translations.en[key] || key;
}

export function applyTranslations(root = globalThis.document, lang = getLanguage()) {
    if (!root?.querySelectorAll) return;
    root.querySelectorAll('[data-i18n]').forEach((el) => {
        el.textContent = t(el.getAttribute('data-i18n'), lang);
    });
    root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder'), lang));
    });
    root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
        el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'), lang));
    });
}

export function renderLanguageSwitcher(lang = getLanguage(), variant = 'dark') {
    const variantClass = variant === 'light' ? ' lang-switcher--light' : '';
    return `
        <div class="lang-switcher${variantClass}" role="group" aria-label="${t('nav.language', lang)}">
            <button type="button" class="lang-btn${lang === 'en' ? ' active' : ''}" data-lang="en" aria-pressed="${lang === 'en'}">EN</button>
            <button type="button" class="lang-btn${lang === 'hi' ? ' active' : ''}" data-lang="hi" lang="hi" aria-pressed="${lang === 'hi'}">हिंदी</button>
        </div>
    `;
}

export function bindLanguageSwitcher(root = globalThis.document, lifecycle) {
    if (!root?.querySelectorAll) return;
    const options = lifecycle?.signal ? { signal: lifecycle.signal } : undefined;
    root.querySelectorAll('.lang-btn[data-lang]').forEach((button) => {
        button.addEventListener('click', () => {
            const target = button.getAttribute('data-lang');
            if (target && target !== getLanguage()) {
                setLanguage(target);
            }
        }, options);
    });
}
