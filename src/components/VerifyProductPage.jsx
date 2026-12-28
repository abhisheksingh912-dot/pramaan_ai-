import React from 'react';
import { ShieldCheck, Sparkles } from 'lucide-react';
import ScanMarkCard from './ScanMarkCard';
import RecentScanHistory from './RecentScanHistory';
import WhyVerifyCard from './WhyVerifyCard';
import QuickActionsCard from './QuickActionsCard';
import { t } from '../i18n/translations';

export default function VerifyProductPage({
  currentLang = 'en-IN',
  lastScan,
  seedQuery,
  onSearchResult,
  onOpenScanAgent,
  onSelectScan,
  onNavigate
}) {
  return (
    <div className="space-y-8 animate-fadeIn">

      {/* Page Header Banner */}
      <div className="hero-navy-surface text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-white/10 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-orange-300 uppercase font-mono tracking-wider bg-white/10 border border-white/15 px-3 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5 text-orange-400" />
              <span>{t('nav.verify', currentLang)}</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-black font-heading tracking-tight">
              {t('verify.title', currentLang)}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              {t('verify.subtitle', currentLang)}
            </p>
          </div>
          {onOpenScanAgent && (
            <button
              onClick={onOpenScanAgent}
              className="self-start md:self-center bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold px-5 py-3 rounded-2xl text-xs shadow-lg shadow-orange-500/25 flex items-center gap-2 cursor-pointer transition-all hover:scale-105 font-heading shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>Ask Scan AI Agent</span>
            </button>
          )}
        </div>
        <div className="tricolor-accent w-28 mt-5 relative z-10" />
      </div>

      {/* Main Scanner Tool */}
      <ScanMarkCard
        currentLang={currentLang}
        seedQuery={seedQuery}
        onSearchResult={onSearchResult}
        onOpenScanAgent={onOpenScanAgent}
      />

      {/* Verification History, Why Verify & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5">
          <RecentScanHistory
            currentLang={currentLang}
            lastScan={lastScan}
            onSelectScan={onSelectScan}
          />
        </div>
        <div className="lg:col-span-4">
          <WhyVerifyCard currentLang={currentLang} />
        </div>
        <div className="lg:col-span-3">
          <QuickActionsCard onNavigate={onNavigate} currentLang={currentLang} />
        </div>
      </div>

    </div>
  );
}
