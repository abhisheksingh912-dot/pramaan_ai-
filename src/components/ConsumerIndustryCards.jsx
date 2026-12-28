import React from 'react';
import { ShoppingBag, Building2, CheckCircle2, ArrowRight, BadgeCheck } from 'lucide-react';
import { t } from '../i18n/translations';

export default function ConsumerIndustryCards({ onNavigate, currentLang, onSelectRole, userProfile }) {
  const isConsumerActive = userProfile?.role === 'consumer';
  const isBusinessActive = userProfile?.role === 'business';

  const handleConsumerClick = () => {
    if (isConsumerActive) {
      onNavigate('verify');
    } else if (onSelectRole) {
      onSelectRole('consumer');
    } else {
      onNavigate('verify');
    }
  };

  const handleIndustryClick = () => {
    if (isBusinessActive) {
      onNavigate('industry');
    } else if (onSelectRole) {
      onSelectRole('business');
    } else {
      onNavigate('industry');
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch relative">

      {/* 1. FOR CONSUMERS CARD */}
      <div className="bg-gradient-to-br from-orange-50 via-white to-amber-50/70 border border-orange-200/90 border-t-4 border-t-orange-500 rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between space-y-6 portal-card-hover relative overflow-hidden group">

        <div className="absolute -right-10 -bottom-10 opacity-[0.04] pointer-events-none group-hover:opacity-[0.08] transition-opacity">
          <img
            src="/pramaan-logo.jpg"
            onError={(e) => { e.currentTarget.src = '/pramaan-ai-logo.jpg'; }}
            alt="Pramaan AI Watermark"
            className="w-60 h-60 object-contain grayscale"
          />
        </div>

        <div className="space-y-4 relative z-10">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/25 group-hover:scale-110 transition-transform">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-2">
              {isConsumerActive && (
                <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-100 border border-emerald-300 px-2.5 py-1 rounded-full inline-flex items-center gap-1">
                  <BadgeCheck className="w-3 h-3 text-emerald-600" /> ACTIVE
                </span>
              )}
              <span className="text-[10px] font-mono font-extrabold text-orange-800 bg-orange-100 border border-orange-300 px-3 py-1 rounded-full uppercase tracking-wider">
                {t('consumer.badge', currentLang)}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-black text-[#0B1F3A] font-heading">
              {t('consumer.title', currentLang)}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-relaxed">
              {t('consumer.subtitle', currentLang)}
            </p>
          </div>

          <ul className="space-y-2.5 pt-1 text-xs text-slate-700 font-medium">
            {[1, 2, 3, 4].map((num) => (
              <li key={num} className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span>{t(`consumer.f${num}`, currentLang)}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={handleConsumerClick}
          className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold py-3.5 px-6 rounded-2xl text-xs transition-all shadow-md shadow-orange-600/20 flex items-center justify-between cursor-pointer font-heading relative z-10"
        >
          <span>{t('consumer.btn', currentLang)}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* 2. FOR INDUSTRY CARD */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-indigo-50/70 border border-blue-200/90 border-t-4 border-t-[#1565C0] rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between space-y-6 portal-card-hover relative overflow-hidden group">

        <div className="absolute -right-10 -bottom-10 opacity-[0.04] pointer-events-none group-hover:opacity-[0.08] transition-opacity">
          <img
            src="/pramaan-logo.jpg"
            onError={(e) => { e.currentTarget.src = '/pramaan-ai-logo.jpg'; }}
            alt="Pramaan AI Watermark"
            className="w-60 h-60 object-contain grayscale"
          />
        </div>

        <div className="space-y-4 relative z-10">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0B1F3A] to-[#1565C0] text-white flex items-center justify-center shadow-lg shadow-blue-600/25 group-hover:scale-110 transition-transform">
              <Building2 className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-2">
              {isBusinessActive && (
                <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-100 border border-emerald-300 px-2.5 py-1 rounded-full inline-flex items-center gap-1">
                  <BadgeCheck className="w-3 h-3 text-emerald-600" /> ACTIVE
                </span>
              )}
              <span className="text-[10px] font-mono font-extrabold text-blue-800 bg-blue-100 border border-blue-300 px-3 py-1 rounded-full uppercase tracking-wider">
                {t('industry.badge', currentLang)}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-black text-[#0B1F3A] font-heading">
              {t('industry.title', currentLang)}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-relaxed">
              {t('industry.subtitle', currentLang)}
            </p>
          </div>

          <ul className="space-y-2.5 pt-1 text-xs text-slate-700 font-medium">
            {[1, 2, 3, 4].map((num) => (
              <li key={num} className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#1565C0] shrink-0 mt-0.5" />
                <span>{t(`industry.f${num}`, currentLang)}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={handleIndustryClick}
          className="w-full bg-[#0B1F3A] hover:bg-[#1565C0] text-white font-bold py-3.5 px-6 rounded-2xl text-xs transition-all shadow-md flex items-center justify-between cursor-pointer font-heading relative z-10"
        >
          <span>{t('industry.btn', currentLang)}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

    </div>
  );
}
