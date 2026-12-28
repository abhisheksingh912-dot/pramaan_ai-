import React from 'react';
import { BookOpen, Building2, FlaskConical, CheckCircle2 } from 'lucide-react';
import { t } from '../i18n/translations';

export default function StatisticsCard({ currentLang, embedded = false }) {
  const stats = [
    { label: t('stats.standards', currentLang), value: '21,000+', icon: BookOpen, accent: 'text-orange-400', bg: 'bg-orange-500/15 border-orange-400/25' },
    { label: t('stats.manufacturers', currentLang), value: '5,000+', icon: Building2, accent: 'text-sky-400', bg: 'bg-sky-500/15 border-sky-400/25' },
    { label: t('stats.labs', currentLang), value: '45+', icon: FlaskConical, accent: 'text-violet-400', bg: 'bg-violet-500/15 border-violet-400/25' },
    { label: t('stats.verified', currentLang), value: '10M+', icon: CheckCircle2, accent: 'text-emerald-400', bg: 'bg-emerald-500/15 border-emerald-400/25' },
  ];

  const containerClass = embedded
    ? 'w-full'
    : 'bg-[#0B1F3A] border border-slate-800 text-white rounded-3xl p-6 sm:p-8 shadow-xl max-w-6xl mx-auto';

  return (
    <div className={containerClass}>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 p-4 flex items-center gap-3.5 transition-all"
            >
              <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${stat.bg}`}>
                <Icon className={`w-5 h-5 ${stat.accent}`} />
              </div>
              <div className="text-left min-w-0">
                <div className="text-xl sm:text-2xl font-extrabold font-mono tracking-tight text-white leading-none">
                  {stat.value}
                </div>
                <p className="text-[11px] text-slate-300 font-medium font-heading mt-1 leading-tight">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
