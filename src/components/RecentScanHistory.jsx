import React, { useState, useEffect } from 'react';
import { History, Bookmark, Trash2, CheckCircle2, AlertTriangle, Clock, X, RotateCw } from 'lucide-react';
import { t } from '../i18n/translations';

export default function RecentScanHistory({ lastScan, onSelectScan, currentLang }) {
  const [filterMode, setFilterMode] = useState('ALL'); // 'ALL' | 'BOOKMARKED' | 'EXPIRED'
  const [historyItems, setHistoryItems] = useState(() => {
    try {
      const saved = localStorage.getItem('bis_recent_scans');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [
      { id: '1', query: 'IS 14544', code: 'IS 14544', type: 'IS Code', status: 'Authentic', timestamp: '2 hours ago', bookmarked: true },
      { id: '2', query: 'HUID-XY8921', code: 'HUID-XY8921', type: 'HUID', status: 'Authentic', timestamp: 'Yesterday', bookmarked: false },
      { id: '3', query: 'CM/L-8765432', code: 'CM/L-8765432', type: 'CM/L Number', status: 'Authentic', timestamp: '3 days ago', bookmarked: false }
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem('bis_recent_scans', JSON.stringify(historyItems));
    } catch (e) {}
  }, [historyItems]);

  useEffect(() => {
    if (lastScan && lastScan.query) {
      setHistoryItems((prev) => {
        const existing = prev.find((item) => item.query.toLowerCase() === lastScan.query.toLowerCase());
        const filtered = prev.filter((item) => item.query.toLowerCase() !== lastScan.query.toLowerCase());
        const newItem = {
          id: Date.now().toString(),
          query: lastScan.query,
          code: lastScan.code || lastScan.query,
          type: lastScan.type || 'Search',
          status: lastScan.status || 'Authentic',
          timestamp: 'Just now',
          bookmarked: existing ? existing.bookmarked : false,
          fullData: lastScan.fullData
        };
        return [newItem, ...filtered].slice(0, 20);
      });
    }
  }, [lastScan]);

  const toggleBookmark = (id, e) => {
    e.stopPropagation();
    setHistoryItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, bookmarked: !item.bookmarked } : item))
    );
  };

  const removeItem = (id, e) => {
    e.stopPropagation();
    setHistoryItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearHistory = () => {
    if (window.confirm('Clear all non-bookmarked items from your Pramaan AI scan history?')) {
      setHistoryItems((prev) => prev.filter((item) => item.bookmarked));
    }
  };

  const visibleItems = historyItems.filter((item) => {
    if (filterMode === 'BOOKMARKED') return item.bookmarked;
    if (filterMode === 'EXPIRED') return item.status !== 'Authentic';
    return true;
  });

  return (
    <div className="portal-card rounded-3xl p-6 space-y-4">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center space-x-2 text-[#0B1F3A] font-extrabold text-base font-heading">
          <div className="p-1.5 rounded-lg bg-orange-50 text-orange-600 border border-orange-200">
            <History className="w-4 h-4" />
          </div>
          <h2>{t('history.title', currentLang)}</h2>
          <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
            {historyItems.length}
          </span>
        </div>

        {historyItems.length > 0 && (
          <button
            onClick={handleClearHistory}
            className="text-[10px] font-mono font-bold text-slate-400 hover:text-red-600 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t('history.clearAll', currentLang)}</span>
          </button>
        )}
      </div>

      {/* Filter Pills */}
      <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold">
        {[
          { key: 'ALL', label: 'All' },
          { key: 'BOOKMARKED', label: 'Saved' },
          { key: 'EXPIRED', label: 'Flagged' }
        ].map((pill) => (
          <button
            key={pill.key}
            onClick={() => setFilterMode(pill.key)}
            className={`px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
              filterMode === pill.key
                ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-orange-300'
            }`}
          >
            {pill.label}
          </button>
        ))}
      </div>

      {/* History Items List */}
      {visibleItems.length === 0 ? (
        <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-8 text-center text-xs text-slate-500 font-medium">
          {filterMode === 'ALL' ? t('history.empty', currentLang) : 'No matching scan records in this filter.'}
        </div>
      ) : (
        <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
          {visibleItems.map((item) => {
            const isAuthentic = item.status === 'Authentic';
            return (
              <div
                key={item.id}
                onClick={() => onSelectScan && onSelectScan(item.query)}
                className="bg-slate-50/70 hover:bg-white border border-slate-200/80 hover:border-orange-300 rounded-2xl p-3 flex items-center justify-between transition-all cursor-pointer group hover:shadow-sm"
                title="Click to re-verify this code"
              >
                <div className="flex items-center space-x-3 font-mono text-xs min-w-0">
                  <div className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 group-hover:bg-orange-50 group-hover:text-orange-600 group-hover:border-orange-200 transition-colors shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center space-x-1.5 font-bold text-[#0B1F3A] truncate">
                      <span className="truncate">{item.code}</span>
                      <span className="text-slate-300 font-normal">|</span>
                      <span className="text-[10px] text-slate-500 font-normal truncate">{item.type}</span>
                    </div>
                    <div className="text-[10px] text-slate-500 font-sans flex items-center space-x-1.5 mt-0.5">
                      <span>{item.timestamp}</span>
                      <span>•</span>
                      <span className={`font-bold flex items-center gap-1 ${
                        isAuthentic ? 'text-emerald-600' : 'text-amber-600'
                      }`}>
                        {isAuthentic ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                        {item.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0 ml-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onSelectScan) onSelectScan(item.query);
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                    title="Re-verify"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => toggleBookmark(item.id, e)}
                    className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                      item.bookmarked
                        ? 'text-orange-500 bg-orange-50'
                        : 'text-slate-300 hover:text-slate-600 hover:bg-slate-100'
                    }`}
                    title={item.bookmarked ? 'Bookmarked' : 'Bookmark item'}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${item.bookmarked ? 'fill-orange-500' : ''}`} />
                  </button>
                  <button
                    onClick={(e) => removeItem(item.id, e)}
                    className="p-1.5 rounded-lg text-slate-300 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    title="Remove from history"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
