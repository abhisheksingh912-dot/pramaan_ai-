import React, { useState, useEffect } from 'react';
import HeaderNavbar from './components/HeaderNavbar';
import HomePage from './components/HomePage';
import AboutBis from './components/AboutBis';
import VerifyProductPage from './components/VerifyProductPage';
import StandardsExplorer from './components/StandardsExplorer';
import BisLabFinder from './components/consumer/BisLabFinder';
import LiveBisNews from './components/consumer/LiveBisNews';
import ConsumerComplaints from './components/consumer/ConsumerComplaints';
import IndustryLicensingWizard from './components/IndustryLicensingWizard';
import AdminAnalytics from './components/AdminAnalytics';
import BisFooter from './components/BisFooter';
import AuthenticationModal from './components/AuthenticationModal';
import GlobalSearchModal from './components/GlobalSearchModal';

// TWO COMPLETELY SEPARATE AI AGENTS
import ScanMarkAIAgent from './components/ScanMarkAIAgent'; // Agent 1: Scan-Only (Orange/Navy)
import WebsiteAIAssistant from './components/WebsiteAIAssistant'; // Agent 2: General Website (Blue/Navy)
import BISAIButton from './components/BISAIButton'; // Floating Launcher for Agent 2

import { ALL_INDIAN_LANGUAGES } from './i18n/translations';
import { ShieldCheck, FileText, Eye, Accessibility, Map, ArrowLeft, CheckCircle2 } from 'lucide-react';

const POLICY_PAGES = {
  '/terms': {
    badge: 'Legal Notice',
    title: 'Terms of Use',
    icon: FileText,
    body: [
      'Pramaan AI provides intelligent guidance on Bureau of Indian Standards (BIS) schemes, Indian Standards (IS codes), product hallmarking (HUID), and NABL-recognized laboratories.',
      'Verification outputs shown in this portal demonstration use curated registry records and AI-assisted explanations. For legally binding enforcement or official compliance decisions, always refer to bis.gov.in or Manakonline.',
      'Users agree not to misuse verification results, submit falsified grievance complaints, or attempt automated scraping of portal services.'
    ]
  },
  '/privacy': {
    badge: 'Data Protection',
    title: 'Privacy Policy',
    icon: ShieldCheck,
    body: [
      'Your selected portal language, role profile (Consumer or Business), and Recent Scan History are stored locally in your browser via localStorage so your Pramaan AI history remains accessible across sessions.',
      'Masked Aadhaar (last 4 digits) and GSTIN identifiers used in the portal login workflow are not shared with third-party advertisers.',
      'When you use the Voice or Chat AI Assistant, your query text (and optional uploaded image) is sent solely to generate your requested multilingual guidance.'
    ]
  },
  '/accessibility': {
    badge: 'Inclusive India',
    title: 'Accessibility Statement',
    icon: Accessibility,
    body: [
      'Pramaan AI supports 22 Scheduled Indian Languages including right-to-left (RTL) layout synchronization for Urdu and Sindhi.',
      'All key interactive controls support keyboard navigation, including Esc to close modals/dropdowns and Ctrl+K / Cmd+K for instant Global Search.',
      'Voice input and Bhashini-powered text-to-speech playback are integrated across both AI assistants to support citizens with visual or literacy barriers.'
    ]
  },
  '/sitemap': {
    badge: 'Portal Directory',
    title: 'Pramaan AI Sitemap',
    icon: Map,
    isSitemap: true
  }
};

export default function App() {
  const [currentLang, setCurrentLangState] = useState(() => {
    try {
      const saved = localStorage.getItem('bis_portal_lang');
      if (saved) return saved;
    } catch (e) {}
    return 'en-IN';
  });

  const [userProfile, setUserProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('pramaan_user_profile');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return null;
  });

  const [currentRoute, setCurrentRoute] = useState(() => {
    const path = window.location.pathname;
    return path || '/';
  });

  const [lastScan, setLastScan] = useState(null);
  const [verifySeedQuery, setVerifySeedQuery] = useState(null);
  const [selectedStandardCategory, setSelectedStandardCategory] = useState('ALL');

  // Separate Modal States for the Two Separate AI Agents
  const [showScanMarkAgentModal, setShowScanMarkAgentModal] = useState(false); // Agent 1
  const [showWebsiteAgentModal, setShowWebsiteAgentModal] = useState(false); // Agent 2

  const [showAuthModal, setShowAuthModal] = useState(() => {
    try {
      const saved = localStorage.getItem('pramaan_user_profile');
      return !saved;
    } catch (e) {
      return true;
    }
  });

  const [authRoleTarget, setAuthRoleTarget] = useState(null);
  const [showSearchModal, setShowSearchModal] = useState(false);

  const handleLanguageChange = (newLangCode) => {
    setCurrentLangState(newLangCode);
    try {
      localStorage.setItem('bis_portal_lang', newLangCode);
    } catch (e) {}

    const langObj = ALL_INDIAN_LANGUAGES.find((l) => l.code === newLangCode);
    const isRtl = langObj ? langObj.rtl : false;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = newLangCode.split('-')[0];
  };

  useEffect(() => {
    const langObj = ALL_INDIAN_LANGUAGES.find((l) => l.code === currentLang);
    const isRtl = langObj ? langObj.rtl : false;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang.split('-')[0];
  }, [currentLang]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (targetViewOrRoute) => {
    let newRoute = targetViewOrRoute;
    if (!newRoute.startsWith('/')) {
      if (newRoute === 'home') newRoute = '/';
      else newRoute = `/${newRoute}`;
    }

    if (window.location.pathname !== newRoute) {
      window.history.pushState({}, '', newRoute);
    }
    setCurrentRoute(newRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAuthForRole = (role = null) => {
    setAuthRoleTarget(role);
    setShowAuthModal(true);
  };

  const handleLogout = () => {
    setUserProfile(null);
    try {
      localStorage.removeItem('pramaan_user_profile');
    } catch (e) {}
    setAuthRoleTarget(null);
    setShowAuthModal(true);
  };

  const handleQuickVerify = (queryText) => {
    const cleaned = (queryText || '').trim();
    if (!cleaned) {
      handleNavigate('/verify');
      return;
    }
    setVerifySeedQuery({ text: cleaned, nonce: Date.now() });
    handleNavigate('/verify');
  };

  const handleSelectHistoryScan = (queryText) => {
    setVerifySeedQuery({ text: queryText, nonce: Date.now() });
    handleNavigate('/verify');
  };

  const handleSelectStandardCategory = (cat) => {
    setSelectedStandardCategory(cat || 'ALL');
    handleNavigate('/standards');
  };

  const renderPolicyPage = (policy) => {
    const Icon = policy.icon;
    const sitemapLinks = [
      { label: 'Home Portal', route: '/', desc: 'Overview, Quick Verify & Live Stats' },
      { label: 'About BIS', route: '/about', desc: 'Statutory Mandate & Regional Offices' },
      { label: 'Standards Explorer', route: '/standards', desc: '21,000+ IS Codes & QCOs' },
      { label: 'Verify a Product', route: '/verify', desc: 'CM/L, HUID, CRS, QR & Barcode Scanner' },
      { label: 'BIS Labs Finder', route: '/labs', desc: 'NABL Accredited Testing Facilities' },
      { label: 'BIS News & Alerts', route: '/news', desc: 'Gazette Notifications & Consumer Safety' },
      { label: 'Consumer Complaints', route: '/complaints', desc: 'Report Fake ISI Marks & Grievances' },
      { label: 'Industry Licensing Hub', route: '/industry', desc: 'Wizard, Roadmap, Tracker & Risk Engine' },
      { label: 'Enforcement Chart Board', route: '/chartboard', desc: 'State Telemetry & AI Analytics' }
    ];

    return (
      <div className="max-w-4xl mx-auto portal-card rounded-3xl p-6 sm:p-10 space-y-6 animate-fadeIn">
        <button
          onClick={() => handleNavigate('/')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#0B1F3A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
          <div className="w-12 h-12 rounded-2xl bg-[#0B1F3A] text-orange-400 flex items-center justify-center shadow-md shrink-0">
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-orange-600">
              {policy.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B1F3A] font-heading">
              {policy.title}
            </h2>
          </div>
        </div>

        <div className="tricolor-accent w-28" />

        {policy.isSitemap ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
            {sitemapLinks.map((lnk) => (
              <button
                key={lnk.route}
                onClick={() => handleNavigate(lnk.route)}
                className="text-left p-4 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-orange-300 portal-card-hover cursor-pointer space-y-1"
              >
                <div className="text-sm font-bold text-[#0B1F3A] font-heading">{lnk.label}</div>
                <div className="text-[11px] text-slate-500">{lnk.desc}</div>
                <div className="text-[10px] font-mono text-orange-600 font-semibold pt-1">{lnk.route}</div>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-4 pt-1">
            {policy.body.map((para, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-sm text-slate-700 leading-relaxed">{para}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderActivePage = () => {
    if (!userProfile) {
      return (
        <div className="max-w-2xl mx-auto my-12 bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-xl text-center space-y-6 animate-fadeIn">
          <div className="w-20 h-20 rounded-3xl bg-white p-1 border border-slate-200 flex items-center justify-center mx-auto shadow-lg">
            <img
              src="/pramaan-logo.jpg"
              onError={(e) => { e.currentTarget.src = '/pramaan-ai-logo.jpg'; }}
              alt="Pramaan AI"
              className="w-full h-full object-contain rounded-2xl"
            />
          </div>
          <div className="tricolor-accent w-24 mx-auto" />
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B1F3A] font-heading">
              Authentication Required to Access Services
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed font-medium">
              Please select your preferred language and login as a Citizen (Aadhaar) or Business (GSTIN) to access Pramaan AI verification, standards, and lab services.
            </p>
          </div>
          <div className="pt-2">
            <button
              onClick={() => setShowAuthModal(true)}
              className="bg-gradient-to-r from-[#0B1F3A] via-[#122d54] to-[#0B1F3A] hover:from-orange-600 hover:to-amber-600 text-white font-black px-8 py-3.5 rounded-2xl text-xs sm:text-sm transition-all shadow-xl cursor-pointer font-heading hover:scale-105"
            >
              Select Language & Login Now →
            </button>
          </div>
        </div>
      );
    }

    const path = currentRoute.toLowerCase();

    if (POLICY_PAGES[path]) {
      return renderPolicyPage(POLICY_PAGES[path]);
    }
    if (path === '/about') {
      return <AboutBis currentLang={currentLang} onNavigate={handleNavigate} />;
    }
    if (path === '/standards') {
      return (
        <StandardsExplorer
          currentLang={currentLang}
          initialCategory={selectedStandardCategory}
          onCategoryChange={setSelectedStandardCategory}
          onNavigate={handleNavigate}
        />
      );
    }
    if (path === '/verify') {
      return (
        <VerifyProductPage
          currentLang={currentLang}
          lastScan={lastScan}
          seedQuery={verifySeedQuery}
          onSearchResult={(data) => setLastScan(data)}
          onOpenScanAgent={() => setShowScanMarkAgentModal(true)}
          onSelectScan={handleSelectHistoryScan}
          onNavigate={handleNavigate}
        />
      );
    }
    if (path === '/labs') {
      return <BisLabFinder currentLang={currentLang} onNavigate={handleNavigate} />;
    }
    if (path === '/news') {
      return <LiveBisNews currentLang={currentLang} onNavigate={handleNavigate} />;
    }
    if (path === '/complaints') {
      return <ConsumerComplaints currentLang={currentLang} onNavigate={handleNavigate} />;
    }

    if (path === '/industry') {
      if (userProfile && userProfile.role === 'consumer') {
        return (
          <div className="max-w-2xl mx-auto my-12 bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-xl text-center space-y-5 animate-fadeIn">
            <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
              <Eye className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#0B1F3A] font-heading">
              Manufacturer & Business Gateway Restricted
            </h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              You are currently using a <strong>Consumer Profile</strong> (Aadhaar Verified). Switch to a Business / Industry profile (GSTIN) to access licensing tools, certification roadmap, and AI risk audits.
            </p>
            <div className="pt-2 flex items-center justify-center gap-3 flex-wrap">
              <button
                onClick={() => handleOpenAuthForRole('business')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-2xl text-xs transition-all shadow-md cursor-pointer font-heading"
              >
                Authenticate as Business (GSTIN) →
              </button>
              <button
                onClick={() => handleNavigate('/')}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-5 py-3 rounded-2xl text-xs transition-all cursor-pointer font-heading"
              >
                Back to Home
              </button>
            </div>
          </div>
        );
      }
      return <IndustryLicensingWizard currentLang={currentLang} onNavigate={handleNavigate} />;
    }

    if (path === '/chartboard') {
      if (userProfile && userProfile.role === 'consumer') {
        return (
          <div className="max-w-2xl mx-auto my-12 bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-xl text-center space-y-5 animate-fadeIn">
            <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#0B1F3A] font-heading">
              {currentLang === 'hi-IN' ? 'चार्ट बोर्ड केवल उद्योग एवं व्यवसाय के लिए है' : 'Industry & Business Mode Only'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              {currentLang === 'hi-IN'
                ? 'राष्ट्रीय प्रवर्तन चार्ट बोर्ड और अनुपालन टेलीमेट्री केवल सत्यापित उद्योग / व्यावसायिक प्रोफाइल (GSTIN) के लिए आरक्षित है।'
                : 'The National Enforcement Chart Board & Compliance Telemetry hub is reserved exclusively for registered Manufacturers and Industry / Business accounts (GSTIN verified).'}
            </p>
            <div className="pt-2 flex items-center justify-center gap-3 flex-wrap">
              <button
                onClick={() => handleOpenAuthForRole('business')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-2xl text-xs transition-all shadow-md cursor-pointer font-heading"
              >
                {currentLang === 'hi-IN' ? 'उद्योग (GSTIN) के रूप में लॉगिन करें →' : 'Authenticate as Business (GSTIN) →'}
              </button>
              <button
                onClick={() => handleNavigate('/')}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-5 py-3 rounded-2xl text-xs transition-all cursor-pointer font-heading"
              >
                {currentLang === 'hi-IN' ? 'होम पेज पर वापस जाएं' : 'Back to Home'}
              </button>
            </div>
          </div>
        );
      }
      return <AdminAnalytics currentLang={currentLang} onNavigate={handleNavigate} />;
    }

    return (
      <HomePage
        currentLang={currentLang}
        onNavigate={handleNavigate}
        onQuickVerify={handleQuickVerify}
        onSelectCategory={handleSelectStandardCategory}
        onOpenAssistant={() => setShowWebsiteAgentModal(true)}
        onSelectRole={handleOpenAuthForRole}
        userProfile={userProfile}
      />
    );
  };

  return (
    <div className="min-h-screen portal-bg-canvas text-slate-900 flex flex-col justify-between selection:bg-orange-100 selection:text-orange-900">

      {/* 1. HEADER NAVBAR */}
      <HeaderNavbar
        currentLang={currentLang}
        setCurrentLang={handleLanguageChange}
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onOpenSearch={() => setShowSearchModal(true)}
        onOpenAuth={(role) => handleOpenAuthForRole(role || null)}
        userProfile={userProfile}
        onLogout={handleLogout}
      />

      {/* 2. MAIN CONTENT BODY */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 w-full space-y-12">
        {renderActivePage()}
      </main>

      {/* 3. WELCOME & PORTAL AUTHENTICATION MODAL */}
      <AuthenticationModal
        isOpen={showAuthModal || !userProfile}
        onClose={() => {
          if (userProfile) setShowAuthModal(false);
        }}
        isUserAuthenticated={Boolean(userProfile)}
        currentLang={currentLang}
        setCurrentLang={handleLanguageChange}
        defaultRole={authRoleTarget}
        onLoginSuccess={(profile) => {
          setUserProfile(profile);
          setShowAuthModal(false);
        }}
      />

      {/* 4. GLOBAL SEARCH MODAL */}
      <GlobalSearchModal
        isOpen={showSearchModal}
        onClose={() => setShowSearchModal(false)}
        onNavigateTab={(tab) => handleNavigate(tab)}
        currentLang={currentLang}
      />

      {/* 5. AGENT 1: SCAN A MARK AI AGENT (Orange/Navy - Triggered inside Scan section) */}
      <ScanMarkAIAgent
        isOpen={showScanMarkAgentModal}
        onClose={() => setShowScanMarkAgentModal(false)}
        currentLang={currentLang}
        onSelectLanguage={handleLanguageChange}
      />

      {/* 6. AGENT 2: PRAMAAN AI WEBSITE ASSISTANT (Blue/Navy - Triggered by floating button) */}
      <WebsiteAIAssistant
        isOpen={showWebsiteAgentModal}
        onClose={() => setShowWebsiteAgentModal(false)}
        onNavigateTab={handleNavigate}
        currentLang={currentLang}
        onSelectLanguage={handleLanguageChange}
      />

      {/* 7. FLOATING AI ASSISTANT LAUNCHER BUTTON */}
      <BISAIButton
        currentLang={currentLang}
        onOpenAgent={() => setShowWebsiteAgentModal(true)}
      />

      {/* 8. FOOTER */}
      <BisFooter currentLang={currentLang} onNavigate={handleNavigate} />

    </div>
  );
}
