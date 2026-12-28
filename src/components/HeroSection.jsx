import React, { useState } from 'react';
import { Sparkles, Search, ArrowRight, ShieldCheck, BookOpen, Mic } from 'lucide-react';
import StatisticsCard from './StatisticsCard';
import { t } from '../i18n/translations';

export default function HeroSection({ currentLang, onNavigate, onQuickVerify, onOpenAssistant }) {
  const [quickCode, setQuickCode] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onQuickVerify) {
      onQuickVerify(quickCode);
    } else if (onNavigate) {
      onNavigate('/verify');
    }
  };

  const sampleChips = [
    { label: 'IS 14544', desc: 'Water' },
    { label: 'CM/L-8765432', desc: 'ISI Mark' },
    { label: 'HUID-XY8921', desc: '22K Gold' },
    { label: 'R-41009823', desc: 'CRS' }
  ];

  return (
    <section className="space-y-6 pt-1">
      {/* Royal Navy Hero Card */}
      <div className="hero-navy-surface rounded-3xl p-6 sm:p-10 lg:p-14 text-white shadow-2xl shadow-[#0B1F3A]/20 border border-white/10 relative overflow-hidden">

        {/* Decorative Concentric Ashoka-Inspired Rings */}
        <div className="absolute -right-28 -top-28 w-[420px] h-[420px] rounded-full border border-white/[0.06] pointer-events-none flex items-center justify-center">
          <div className="w-[310px] h-[310px] rounded-full border border-dashed border-orange-400/20 animate-slow-spin flex items-center justify-center">
            <div className="w-[200px] h-[200px] rounded-full border border-white/[0.07]" />
          </div>
        </div>
        <div className="absolute -left-24 -bottom-24 w-72 h-72 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/15 px-4 py-1.5 rounded-full text-xs font-mono font-bold text-orange-300 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-orange-400" />
              <span>{t('hero.tagline', currentLang)}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight leading-[1.08] text-white">
              {t('hero.title', currentLang)}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-300 font-medium max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {t('hero.subtitle', currentLang)}
            </p>

            {/* Tricolor Accent Bar */}
            <div className="w-36 tricolor-accent mx-auto lg:mx-0 shadow-sm" />

            {/* Embedded Quick Verify Search Bar */}
            <form
              onSubmit={handleSubmit}
              className="max-w-xl mx-auto lg:mx-0 bg-white rounded-2xl p-1.5 shadow-2xl shadow-black/30 flex items-center gap-2 border border-white/20"
            >
              <div className="relative flex-1 flex items-center">
                <Search className="w-4 h-4 text-slate-400 ml-3 shrink-0" />
                <input
                  type="text"
                  value={quickCode}
                  onChange={(e) => setQuickCode(e.target.value)}
                  placeholder="Enter CM/L, HUID, R-number or IS code..."
                  className="w-full px-3 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 bg-transparent focus:outline-none font-medium"
                />
              </div>
              <button
                type="submit"
                className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-all shadow-md flex items-center gap-1.5 cursor-pointer shrink-0 font-heading"
              >
                <span>Verify</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* 1-Click Sample Verification Chips */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-0.5">
              <span className="text-[11px] font-mono text-slate-400">Try:</span>
              {sampleChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => onQuickVerify && onQuickVerify(chip.label)}
                  className="text-[11px] font-mono font-semibold bg-white/10 hover:bg-orange-500/90 text-slate-200 hover:text-white border border-white/15 hover:border-orange-400 px-2.5 py-1 rounded-full transition-all cursor-pointer"
                >
                  {chip.label} <span className="opacity-65 font-sans">({chip.desc})</span>
                </button>
              ))}
            </div>

            {/* Secondary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={() => onNavigate && onNavigate('/standards')}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer font-heading"
              >
                <BookOpen className="w-4 h-4 text-orange-400" />
                <span>{t('nav.standards', currentLang)}</span>
              </button>
              <button
                onClick={() => onOpenAssistant && onOpenAssistant()}
                className="bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-400/30 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer font-heading"
              >
                <Mic className="w-4 h-4 text-emerald-400" />
                <span>Ask AI in 22 Languages</span>
              </button>
            </div>
          </div>

          {/* Right Official Emblem Showcase Card */}
          <div className="hidden lg:flex lg:col-span-4 justify-center">
            <div className="bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-3xl p-6 w-full max-w-[290px] text-center space-y-4 shadow-2xl animate-float-slow">
              <div className="w-32 h-32 rounded-2xl bg-white p-2 mx-auto shadow-xl border-2 border-orange-400/50 flex items-center justify-center">
                <img
                  src="/pramaan-logo.jpg"
                  onError={(e) => { e.currentTarget.src = '/pramaan-ai-logo.jpg'; }}
                  alt="Pramaan AI Official Emblem"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="space-y-1">
                <div className="text-[11px] font-mono font-bold text-orange-300 uppercase tracking-widest">
                  Pramaan AI Shield
                </div>
                <div className="text-sm font-extrabold text-white font-heading">
                  Powered by BIS & Bhashini
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Instant authenticity checks for ISI, CRS Electronics & 6-Digit Gold HUID marks.
                </p>
              </div>
              <div className="pt-2 border-t border-white/10 flex items-center justify-center gap-2 text-[10px] font-mono text-emerald-300 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>99.8% Verification Confidence</span>
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Live Statistics Strip */}
        <div className="relative z-10 mt-10 pt-6 border-t border-white/10">
          <StatisticsCard currentLang={currentLang} embedded />
        </div>
      </div>
    </section>
  );
}
