import React, { useState, useEffect } from 'react';
import { Newspaper, Calendar, ExternalLink, Tag, ShieldAlert, Search, RefreshCw, X } from 'lucide-react';
import { bisApiService } from '../../services/apiService';
import { t } from '../../i18n/translations';

export default function LiveBisNews({ currentLang = 'en-IN' }) {
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    async function loadNews() {
      const data = await bisApiService.fetchNews();
      setNews(data);
      setIsLoading(false);
    }
    loadNews();
  }, []);

  const categories = ['ALL', ...Array.from(new Set(news.map((n) => n.category)))];

  const badgeTone = (category) => {
    if (category.includes('Alert')) return 'bg-red-50 text-red-700 border-red-200';
    if (category.includes('Standards')) return 'bg-blue-50 text-blue-700 border-blue-200';
    if (category.includes('Announcement')) return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (category.includes('Comments')) return 'bg-purple-50 text-purple-700 border-purple-200';
    return 'bg-orange-50 text-orange-700 border-orange-200';
  };

  const filteredNews = news.filter((item) => {
    const matchesCat = activeCategory === 'ALL' || item.category === activeCategory;
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.industryAffected.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="hero-navy-surface text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-white/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-white/10 border border-white/15 text-orange-300 px-3 py-1 rounded-full">
              <Newspaper className="w-3.5 h-3.5 text-orange-400" />
              <span>BIS Gazette & Alerts</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-black font-heading tracking-tight">
              {t('news.title', currentLang)}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t('news.subtitle', currentLang)}
            </p>
          </div>
          <span className="self-start md:self-center inline-flex items-center gap-1.5 text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{news.length} Official Updates</span>
          </span>
        </div>
        <div className="tricolor-accent w-28 mt-5" />
      </div>

      {/* Filters & Search Card */}
      <div className="portal-card rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                  activeCategory === cat
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-sm'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-orange-300 hover:text-[#0B1F3A]'
                }`}
              >
                {cat === 'ALL' ? t('common.all', currentLang) : cat}
              </button>
            ))}
          </div>

          <div className="relative min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search notifications..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white"
            />
          </div>
        </div>

        {/* News Cards Grid */}
        {isLoading ? (
          <div className="p-12 text-center text-xs text-orange-600 font-mono flex items-center justify-center space-x-2">
            <RefreshCw className="w-4 h-4 animate-spin" />
            <span>Fetching latest Gazette updates...</span>
          </div>
        ) : filteredNews.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-500 bg-slate-50 border border-dashed border-slate-200 rounded-2xl">
            No Gazette notifications match your current filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredNews.map((item) => (
              <article
                key={item.id}
                onClick={() => setSelectedArticle(item)}
                className="bg-slate-50/70 hover:bg-white border border-slate-200 hover:border-orange-300 rounded-2xl p-5 flex flex-col justify-between space-y-4 portal-card-hover cursor-pointer group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border flex items-center gap-1 ${badgeTone(item.category)}`}>
                      <Tag className="w-3 h-3" /> {item.category}
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {item.date}
                    </span>
                  </div>

                  <h3 className="text-sm font-extrabold text-[#0B1F3A] group-hover:text-orange-600 transition-colors leading-snug font-heading">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-slate-200/70 text-[11px]">
                  <div className="flex items-center justify-between gap-2 text-slate-500">
                    <span className="truncate">Source: <strong className="text-[#0B1F3A]">{item.source}</strong></span>
                    <span className="text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md font-mono font-bold text-[10px] shrink-0">
                      {item.industryAffected}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-emerald-700 font-medium truncate inline-flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{item.consumerRelevance}</span>
                    </span>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-orange-600 hover:text-orange-700 font-mono font-bold flex items-center gap-1 shrink-0"
                    >
                      Gazette <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 shadow-2xl relative animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute right-5 top-5 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2 pr-8">
              <span className={`inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${badgeTone(selectedArticle.category)}`}>
                <Tag className="w-3 h-3" /> {selectedArticle.category}
              </span>
              <h3 className="text-lg font-black text-[#0B1F3A] font-heading leading-snug">
                {selectedArticle.title}
              </h3>
              <p className="text-xs font-mono text-slate-400">Published: {selectedArticle.date} • {selectedArticle.source}</p>
            </div>

            <div className="tricolor-accent w-24" />

            <p className="text-sm text-slate-700 leading-relaxed">{selectedArticle.summary}</p>

            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1">
              <span className="text-[10px] font-mono font-bold text-emerald-800 uppercase block">Consumer Impact</span>
              <p className="text-xs text-emerald-900 leading-relaxed">{selectedArticle.consumerRelevance}</p>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <a
                href={selectedArticle.url}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-[#0B1F3A] hover:bg-orange-600 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Open Official Gazette</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
