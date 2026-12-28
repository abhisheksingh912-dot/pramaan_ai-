import React from 'react';
import { Twitter, Linkedin, Youtube, Instagram, Award, ShieldCheck, PhoneCall, Mail } from 'lucide-react';
import { t } from '../i18n/translations';

export default function BisFooter({ onNavigate, currentLang }) {
  return (
    <footer className="bg-[#071326] text-slate-300 mt-14">
      {/* Tricolor top border */}
      <div className="tricolor-top-bar" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 space-y-10">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">

          {/* Column 1: Brand & Emblem */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-white p-0.5 border border-slate-700 shadow-md shrink-0 overflow-hidden">
                <img
                  src="/pramaan-logo.jpg"
                  onError={(e) => { e.currentTarget.src = '/pramaan-ai-logo.jpg'; }}
                  alt="Pramaan AI Official Logo"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <div>
                <div className="text-[10px] font-bold text-orange-400 font-mono">{t('header.hindiTitle', currentLang)}</div>
                <h3 className="text-base font-black text-white font-heading">
                  {t('footer.title', currentLang)}
                </h3>
                <p className="text-[11px] text-slate-400 font-medium leading-none mt-0.5">
                  {t('header.subtitle', currentLang)}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-sm">
              {t('footer.slogan', currentLang)}. Committed to quality, safety, and consumer empowerment across India under the Ministry of Consumer Affairs, Food & Public Distribution.
            </p>

            {/* Support Strip */}
            <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <PhoneCall className="w-3.5 h-3.5 text-orange-400" />
                <span>Helpline: 14100 / 1800-11-4000</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                <span>support@bis.gov.in</span>
              </span>
            </div>

            {/* Social Connected Icons */}
            <div className="space-y-2 pt-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase font-mono block tracking-wider">{t('footer.connected', currentLang)}</span>
              <div className="flex items-center space-x-2">
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-orange-600 hover:border-orange-500 text-slate-300 hover:text-white transition-all" title="X / Twitter">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-orange-600 hover:border-orange-500 text-slate-300 hover:text-white transition-all" title="LinkedIn">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-orange-600 hover:border-orange-500 text-slate-300 hover:text-white transition-all" title="YouTube">
                  <Youtube className="w-4 h-4" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-orange-600 hover:border-orange-500 text-slate-300 hover:text-white transition-all" title="Instagram">
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white font-mono uppercase tracking-wider">{t('footer.quickLinks', currentLang)}</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-orange-400 transition-colors cursor-pointer">
                  {t('nav.home', currentLang)}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-orange-400 transition-colors cursor-pointer">
                  {t('nav.about', currentLang)}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('standards')} className="hover:text-orange-400 transition-colors cursor-pointer">
                  {t('nav.standards', currentLang)}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('verify')} className="hover:text-orange-400 transition-colors cursor-pointer">
                  {t('nav.verify', currentLang)}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('labs')} className="hover:text-orange-400 transition-colors cursor-pointer">
                  {t('nav.labs', currentLang)}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Consumer Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white font-mono uppercase tracking-wider">{t('footer.consumer', currentLang)}</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <button onClick={() => onNavigate('verify')} className="hover:text-orange-400 transition-colors cursor-pointer">
                  Consumer Guidance
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('complaints')} className="hover:text-orange-400 transition-colors cursor-pointer">
                  File a Complaint
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('standards')} className="hover:text-orange-400 transition-colors cursor-pointer">
                  Product Safety
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('news')} className="hover:text-orange-400 transition-colors cursor-pointer">
                  Awareness & Education
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Industry Services & Right Logo Branding */}
          <div className="space-y-4">
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white font-mono uppercase tracking-wider">{t('footer.industry', currentLang)}</h4>
              <ul className="space-y-2 text-xs font-medium">
                <li>
                  <button onClick={() => onNavigate('industry')} className="hover:text-orange-400 transition-colors cursor-pointer">
                    Certification Process
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('labs')} className="hover:text-orange-400 transition-colors cursor-pointer">
                    Testing Labs
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('industry')} className="hover:text-orange-400 transition-colors cursor-pointer">
                    MSME Support
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('chartboard')} className="hover:text-orange-400 transition-colors cursor-pointer">
                    Enforcement Analytics
                  </button>
                </li>
              </ul>
            </div>

            <div className="pt-3 space-y-2 border-t border-white/10">
              <div className="flex items-center gap-2.5 p-2 px-3 rounded-xl bg-white/5 border border-white/10 shadow-md inline-flex">
                <img
                  src="/pramaan-logo.jpg"
                  onError={(e) => { e.currentTarget.src = '/pramaan-ai-logo.jpg'; }}
                  alt="Pramaan AI Logo"
                  className="h-9 w-9 object-contain rounded-lg bg-white p-0.5"
                />
                <span className="text-sm font-black text-white font-heading tracking-wide">
                  Pramaan AI
                </span>
              </div>
              <div className="text-[11px] font-bold text-orange-400 font-mono tracking-wide flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                <span>{t('footer.motto', currentLang)}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Policy Links Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400 font-mono">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>© 2026 Pramaan AI. All rights reserved.</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <button onClick={() => onNavigate('terms')} className="hover:text-white transition-colors cursor-pointer">Terms of Use</button>
            <span className="text-slate-600">•</span>
            <button onClick={() => onNavigate('privacy')} className="hover:text-white transition-colors cursor-pointer">Privacy Policy</button>
            <span className="text-slate-600">•</span>
            <button onClick={() => onNavigate('accessibility')} className="hover:text-white transition-colors cursor-pointer">Accessibility</button>
            <span className="text-slate-600">•</span>
            <button onClick={() => onNavigate('sitemap')} className="hover:text-white transition-colors cursor-pointer">Sitemap</button>
          </div>
        </div>

      </div>
    </footer>
  );
}
