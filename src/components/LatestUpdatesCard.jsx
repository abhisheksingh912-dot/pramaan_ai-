import React, { useState } from 'react';
import { Newspaper, ArrowRight, Calendar, X, ExternalLink, ShieldAlert } from 'lucide-react';
import { BIS_NEWS_ARTICLES } from '../data/bisNews';
import { t } from '../i18n/translations';

export default function LatestUpdatesCard({ onNavigate, currentLang = 'en-IN' }) {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const latestNews = BIS_NEWS_ARTICLES.slice(0, 4);

  const badgeTone = (category) => {
    if (category.includes('Alert')) return 'bg-red-50 text-red-700 border-red-200';
    if (category.includes('Standards')) return 'bg-blue-50 text-blue-700 border-blue-200';
    if (category.includes('Announcement')) return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    return 'bg-orange-50 text-orange-700 border-orange-200';
  };

  return (
    <div className="portal-card rounded-3xl p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 className="text-base font-extrabold text-[#0B1F3A] font-heading flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-orange-50 text-orange-600 border border-orange-200">
            <Newspaper className="w-4 h-4" />
          </div>
          <span>{t('updates.title', currentLang)}</span>
        </h3>
        <button
          onClick={() => onNavigate('news')}
          className="text-xs font-mono font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 cursor-pointer"
        >
          <span>{t('updates.viewAll', currentLang)}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {latestNews.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedArticle(item)}
            className="p-4 rounded-2xl bg-slate-50/80 hover:bg-white border border-slate-200/70 hover:border-orange-300 transition-all cursor-pointer space-y-2 group portal-card-hover flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                <span className={`px-2 py-0.5 rounded-full border font-bold truncate ${badgeTone(item.category)}`}>
                  {item.category}
                </span>
                <span className="text-slate-400 flex items-center gap-1 font-sans shrink-0">
                  <Calendar className="w-3 h-3 text-slate-400" />
                  {item.date}
                </span>
              </div>
              <h4 className="text-xs font-bold text-[#0B1F3A] group-hover:text-orange-600 transition-colors line-clamp-2 leading-snug">
                {item.title}
              </h4>
            </div>
            <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1 pt-1">
              <ShieldAlert className="w-3 h-3 text-emerald-600 shrink-0" />
              <span className="truncate">{item.industryAffected}</span>
            </div>
          </div>
        ))}
      </div>

      {/* News Article Detail Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 shadow-2xl relative animate-modal-in">
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute right-5 top-5 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
              <div className="p-2.5 rounded-2xl bg-orange-50 text-orange-600 border border-orange-200">
                <Newspaper className="w-6 h-6" />
              </div>
              <div>
                <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border uppercase ${badgeTone(selectedArticle.category)}`}>
                  {selectedArticle.category}
                </span>
                <p className="text-xs text-slate-400 font-mono mt-1">{t('updates.published', currentLang)}: {selectedArticle.date}</p>
              </div>
            </div>

            <div className="space-y-4 font-sans text-xs">
              <h3 className="text-base font-extrabold text-[#0B1F3A] font-heading leading-snug">
                {selectedArticle.title}
              </h3>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                <span className="text-[10px] text-slate-500 font-mono block uppercase font-bold">{t('updates.officialSource', currentLang)}</span>
                <span className="text-slate-900 font-semibold">{selectedArticle.source}</span>
              </div>

              <p className="text-slate-700 leading-relaxed font-medium text-xs sm:text-sm">
                {selectedArticle.summary}
              </p>

              {selectedArticle.consumerRelevance && (
                <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1 text-emerald-900">
                  <span className="text-[10px] font-mono block uppercase font-bold text-emerald-800">{t('updates.consumerImpact', currentLang)}</span>
                  <p className="text-emerald-800 leading-normal">{selectedArticle.consumerRelevance}</p>
                </div>
              )}
            </div>

            <div className="pt-2 flex items-center gap-2">
              <a
                href={selectedArticle.url}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-[#0B1F3A] hover:bg-[#1565C0] text-white font-bold py-2.5 rounded-xl transition-colors cursor-pointer text-xs flex items-center justify-center space-x-1.5"
              >
                <span>{t('updates.readGazette', currentLang)}</span>
                <ExternalLink className="w-3.5 h-3.5 text-orange-400" />
              </a>
              <button
                onClick={() => {
                  setSelectedArticle(null);
                  onNavigate('news');
                }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer text-xs"
              >
                {t('updates.viewPortal', currentLang)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
