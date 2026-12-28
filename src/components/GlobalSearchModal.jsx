import React, { useState, useEffect } from 'react';
import { Search, ArrowRight, BookOpen, ShieldCheck, Eye, MapPin, Newspaper, AlertOctagon, X } from 'lucide-react';
import { t } from '../i18n/translations';

export default function GlobalSearchModal({ isOpen, onClose, onNavigateTab, currentLang = 'en-IN' }) {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickNavSuggestions = [
    { query: 'Packaged Drinking Water IS 14544', targetTab: 'standards', category: 'IS Standard', icon: BookOpen },
    { query: 'Verify License CM/L-8765432', targetTab: 'verify', category: 'Certificate Verification', icon: ShieldCheck },
    { query: 'Scan Motorcycle Helmet Safety (IS 4151)', targetTab: 'verify', category: 'AI Vision Scanner', icon: Eye },
    { query: 'Find BIS Labs in Delhi / Mumbai / Chennai', targetTab: 'labs', category: 'Lab Finder', icon: MapPin },
    { query: 'Report Fake ISI Mark Complaint', targetTab: 'complaints', category: 'Grievances', icon: AlertOctagon },
    { query: 'EV Battery QCO Regulations', targetTab: 'news', category: 'Gazette News', icon: Newspaper }
  ];

  const handleSelect = (targetTab) => {
    onNavigateTab(targetTab);
    setSearchTerm('');
    onClose();
  };

  const filtered = quickNavSuggestions.filter((s) =>
    s.query.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#071326]/70 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="tricolor-top-bar" />

        <div className="p-4 sm:p-5 space-y-4">
          {/* Header Search Bar */}
          <div className="flex items-center space-x-3 pb-3 border-b border-slate-100">
            <Search className="w-5 h-5 text-orange-500 shrink-0" />
            <input
              type="text"
              autoFocus
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('modals.searchPlaceholder', currentLang)}
              className="flex-1 bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none font-medium"
            />
            <span className="hidden sm:inline text-[10px] font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
              ESC
            </span>
            <button onClick={onClose} className="p-1.5 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Suggestions */}
          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            <span className="text-[10px] text-slate-400 font-mono font-bold uppercase block px-1 tracking-wider">
              {t('modals.routingTitle', currentLang)}
            </span>

            {filtered.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500">
                No matching shortcuts found for "{searchTerm}".
              </div>
            ) : (
              filtered.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    onClick={() => handleSelect(item.targetTab)}
                    className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-orange-300 hover:bg-orange-50/40 cursor-pointer flex items-center justify-between transition-all group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-xl bg-white text-[#0B1F3A] border border-slate-200 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[#0B1F3A] group-hover:text-orange-700">
                          {item.query}
                        </h4>
                        <span className="text-[10px] font-mono text-slate-500">{item.category}</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-orange-600 transition-transform group-hover:translate-x-1" />
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
