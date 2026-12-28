import React, { useState, useEffect, useRef } from 'react';
import {
  Search, Globe, ChevronDown, Menu, X, ShieldCheck, UserCheck, Check,
  Building2, ShoppingBag, LogOut, RefreshCw, Newspaper, AlertOctagon
} from 'lucide-react';
import { ALL_INDIAN_LANGUAGES, t } from '../i18n/translations';

export default function HeaderNavbar({
  currentLang,
  setCurrentLang,
  currentRoute = '/',
  onNavigate,
  onOpenSearch,
  onOpenAuth,
  userProfile,
  onLogout
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [langSearchQuery, setLangSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const profileRef = useRef(null);

  const baseNavLinks = [
    { name: t('nav.home', currentLang), key: 'home', route: '/', rawName: 'Home' },
    { name: t('nav.about', currentLang), key: 'about', route: '/about', rawName: 'About BIS' },
    { name: t('nav.standards', currentLang), key: 'standards', route: '/standards', rawName: 'Standards' },
    { name: t('nav.verify', currentLang), key: 'verify', route: '/verify', rawName: 'Verify a Product' },
    { name: t('nav.labs', currentLang), key: 'labs', route: '/labs', rawName: 'BIS Labs' },
  ];

  if (userProfile?.role === 'business') {
    baseNavLinks.push({
      name: t('nav.industry', currentLang) || 'Industry Licensing',
      key: 'industry',
      route: '/industry',
      rawName: 'Industry Portal'
    });
    baseNavLinks.push({
      name: t('nav.chartboard', currentLang) || 'Chart Board',
      key: 'chartboard',
      route: '/chartboard',
      rawName: 'Chart Board'
    });
  } else {
    baseNavLinks.push({
      name: t('nav.news', currentLang) || 'BIS News',
      key: 'news',
      route: '/news',
      rawName: 'BIS News'
    });
  }

  const navLinks = baseNavLinks;

  const normalizeRoute = (r) => {
    if (!r || r === '/' || r === 'home') return '/';
    if (r.startsWith('/')) return r;
    return `/${r}`;
  };

  const normalizedCurrent = normalizeRoute(currentRoute);

  const handleNavClick = (link) => {
    onNavigate(link.route || link.key);
    setMobileMenuOpen(false);
  };

  const selectedLangObj = ALL_INDIAN_LANGUAGES.find((l) => l.code === currentLang) || ALL_INDIAN_LANGUAGES[0];

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLangDropdownOpen(false);
        setProfileDropdownOpen(false);
        setMobileMenuOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (onOpenSearch) onOpenSearch();
      }
    };
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLangDropdownOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onOpenSearch]);

  const filteredLanguages = ALL_INDIAN_LANGUAGES.filter(
    (lang) =>
      lang.name.toLowerCase().includes(langSearchQuery.toLowerCase()) ||
      lang.native.toLowerCase().includes(langSearchQuery.toLowerCase()) ||
      lang.code.toLowerCase().includes(langSearchQuery.toLowerCase())
  );

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 border-b ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-slate-200/90 shadow-md shadow-slate-900/5'
          : 'bg-white border-slate-200'
      }`}
    >
      {/* Indian Tricolor Top Ribbon */}
      <div className="tricolor-top-bar" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[74px] gap-4">

          {/* LEFT: Pramaan AI Emblem & Branding */}
          <div
            onClick={() => handleNavClick({ route: '/' })}
            className="flex items-center space-x-3 cursor-pointer group shrink-0"
          >
            <div className="w-12 h-12 rounded-xl bg-white p-0.5 border border-slate-200/90 shadow-sm shrink-0 overflow-hidden group-hover:scale-105 group-hover:border-orange-300 transition-all flex items-center justify-center">
              <img
                src="/pramaan-logo.jpg"
                onError={(e) => { e.currentTarget.src = '/pramaan-ai-logo.jpg'; }}
                alt="Pramaan AI Official Logo"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <div className="flex flex-col">
              <div className="text-[10px] font-bold text-orange-600 tracking-wide font-mono leading-none mb-0.5">
                {t('header.hindiTitle', currentLang)}
              </div>
              <h1 className="text-base sm:text-lg font-black text-[#0B1F3A] font-heading leading-tight group-hover:text-orange-600 transition-colors tracking-tight">
                {t('header.engTitle', currentLang)}
              </h1>
              <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium leading-none hidden sm:block">
                {t('header.subtitle', currentLang)}
              </p>
            </div>
          </div>

          {/* CENTER: Desktop Navigation */}
          <nav className="hidden lg:flex items-center bg-slate-100/80 border border-slate-200/70 rounded-2xl p-1 gap-0.5 text-xs font-semibold text-slate-700">
            {navLinks.map((link) => {
              const linkRoute = normalizeRoute(link.route);
              const isActive = normalizedCurrent === linkRoute;
              return (
                <button
                  key={link.rawName}
                  onClick={() => handleNavClick(link)}
                  className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap font-heading ${
                    isActive
                      ? 'bg-[#0B1F3A] text-white font-bold shadow-sm'
                      : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-white'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </nav>

          {/* RIGHT: Search, Language Selector & Profile Menu */}
          <div className="hidden lg:flex items-center space-x-2.5 shrink-0">

            {/* Global Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="flex items-center space-x-2 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-orange-300 text-slate-500 hover:text-slate-900 transition-all cursor-pointer text-xs"
              title="Search Portal (Ctrl+K / Cmd+K)"
            >
              <Search className="w-3.5 h-3.5 text-slate-500" />
              <span className="hidden xl:inline text-[11px] font-medium text-slate-400">⌘K</span>
            </button>

            {/* Language Selector Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center space-x-1.5 bg-slate-50 hover:bg-white text-slate-800 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border border-slate-200 hover:border-orange-300"
              >
                <Globe className="w-4 h-4 text-orange-600" />
                <span className="font-mono text-[11px] font-bold">
                  {selectedLangObj.native}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${langDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 p-2 text-xs animate-modal-in">
                  <div className="px-2 py-1 mb-2 border-b border-slate-100">
                    <input
                      type="text"
                      autoFocus
                      placeholder="Search 22 Indian languages..."
                      value={langSearchQuery}
                      onChange={(e) => setLangSearchQuery(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs outline-none focus:border-orange-500 focus:bg-white"
                    />
                  </div>

                  <div className="max-h-60 overflow-y-auto space-y-0.5 pr-1">
                    {filteredLanguages.length === 0 ? (
                      <div className="px-3 py-2 text-slate-400 text-center">No language found</div>
                    ) : (
                      filteredLanguages.map((lang) => {
                        const isSelected = currentLang === lang.code;
                        return (
                          <button
                            key={lang.code}
                            onClick={() => {
                              setCurrentLang(lang.code);
                              setLangDropdownOpen(false);
                              setLangSearchQuery('');
                            }}
                            className={`w-full text-left px-3 py-2 rounded-xl flex items-center justify-between font-medium cursor-pointer transition-colors ${
                              isSelected
                                ? 'bg-orange-50 text-orange-900 font-bold border border-orange-200'
                                : 'hover:bg-slate-100 text-slate-700'
                            }`}
                          >
                            <span className="flex items-center space-x-2 truncate">
                              <span>{lang.flag}</span>
                              <span className="truncate">{lang.name}</span>
                            </span>
                            {isSelected && <Check className="w-4 h-4 text-orange-600 shrink-0" />}
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown or Login Trigger */}
            {userProfile ? (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    userProfile.role === 'business'
                      ? 'bg-blue-50 border-blue-200 text-blue-900 hover:bg-blue-100/70'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100/70'
                  }`}
                >
                  {userProfile.role === 'business' ? (
                    <Building2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  ) : (
                    <UserCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  )}
                  <span className="font-heading truncate max-w-[125px]">
                    {userProfile.role === 'business'
                      ? (userProfile.businessName || 'Business')
                      : (userProfile.name || 'Citizen')}
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 opacity-60 transition-transform ${profileDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 p-3 text-xs space-y-2.5 animate-modal-in">
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold uppercase text-slate-500">
                          {userProfile.role === 'business' ? 'Business Account' : 'Citizen Account'}
                        </span>
                        <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">
                          VERIFIED
                        </span>
                      </div>
                      <p className="font-bold text-slate-900 truncate font-heading">
                        {userProfile.role === 'business' ? userProfile.businessName : userProfile.name}
                      </p>
                      <p className="text-[10px] font-mono text-slate-500 truncate">
                        {userProfile.role === 'business'
                          ? `GSTIN: ${userProfile.gstin}`
                          : `Aadhaar: ${userProfile.aadhaar}`}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <button
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          onNavigate('/complaints');
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-100 text-slate-700 font-semibold flex items-center space-x-2 cursor-pointer"
                      >
                        <AlertOctagon className="w-3.5 h-3.5 text-orange-500" />
                        <span>File a Complaint</span>
                      </button>
                      <button
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          onNavigate('/news');
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-100 text-slate-700 font-semibold flex items-center space-x-2 cursor-pointer"
                      >
                        <Newspaper className="w-3.5 h-3.5 text-blue-500" />
                        <span>BIS Gazette News</span>
                      </button>
                      <button
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          if (onOpenAuth) onOpenAuth(userProfile.role === 'business' ? 'consumer' : 'business');
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl hover:bg-blue-50 text-blue-700 font-semibold flex items-center space-x-2 cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Switch to {userProfile.role === 'business' ? 'Consumer' : 'Business'}</span>
                      </button>
                    </div>

                    <div className="border-t border-slate-100 pt-2">
                      <button
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          onLogout();
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl hover:bg-red-50 text-red-600 font-bold flex items-center space-x-2 cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="bg-[#0B1F3A] hover:bg-orange-600 text-white font-bold px-4 py-2 rounded-xl text-xs transition-all shadow-sm flex items-center space-x-1.5 cursor-pointer font-heading"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{t('nav.login', currentLang)}</span>
              </button>
            )}
          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex items-center lg:hidden space-x-2">
            <button
              onClick={onOpenSearch}
              className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 font-semibold text-xs text-slate-700 shadow-xl animate-fadeIn">
          {navLinks.map((link) => {
            const isActive = normalizedCurrent === normalizeRoute(link.route);
            return (
              <button
                key={link.rawName}
                onClick={() => handleNavClick(link)}
                className={`block w-full text-left px-3 py-2.5 rounded-xl transition-colors font-heading ${
                  isActive
                    ? 'bg-[#0B1F3A] text-white font-bold'
                    : 'hover:bg-slate-100 text-slate-700'
                }`}
              >
                {link.name}
              </button>
            );
          })}

          <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between gap-2">
            <select
              value={currentLang}
              onChange={(e) => setCurrentLang(e.target.value)}
              className="flex-1 bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono font-bold text-slate-800"
            >
              {ALL_INDIAN_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.name}
                </option>
              ))}
            </select>
            {userProfile ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLogout();
                }}
                className="bg-red-50 text-red-700 border border-red-200 px-3 py-2 rounded-xl font-bold flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="bg-orange-600 text-white px-4 py-2 rounded-xl font-bold"
              >
                {t('nav.login', currentLang)}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
