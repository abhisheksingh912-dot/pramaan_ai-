import React from 'react';
import { Cpu, Zap, HardHat, ShieldAlert, Coffee, Car, Shirt, TestTube, Stethoscope, ShoppingBag, ArrowRight } from 'lucide-react';
import { t } from '../i18n/translations';

export default function PopularCategoriesCard({ onNavigate, onSelectCategory, currentLang }) {
  const categories = [
    { name: 'Electronics', filterKey: 'Electronics & IT', icon: Cpu, color: 'text-blue-600 bg-blue-50 border-blue-100' },
    { name: 'Electrical', filterKey: 'Electronics & IT', icon: Zap, color: 'text-amber-600 bg-amber-50 border-amber-100' },
    { name: 'Cement', filterKey: 'Civil Engineering & Construction', icon: HardHat, color: 'text-stone-600 bg-stone-50 border-stone-200' },
    { name: 'Steel', filterKey: 'Civil Engineering & Construction', icon: ShieldAlert, color: 'text-slate-700 bg-slate-100 border-slate-200' },
    { name: 'Food', filterKey: 'Food & Beverages', icon: Coffee, color: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
    { name: 'Automotive', filterKey: 'Automotive Safety', icon: Car, color: 'text-purple-600 bg-purple-50 border-purple-100' },
    { name: 'Textiles', filterKey: 'ALL', icon: Shirt, color: 'text-rose-600 bg-rose-50 border-rose-100' },
    { name: 'Chemicals', filterKey: 'ALL', icon: TestTube, color: 'text-cyan-600 bg-cyan-50 border-cyan-100' },
    { name: 'Medical', filterKey: 'ALL', icon: Stethoscope, color: 'text-teal-600 bg-teal-50 border-teal-100' },
    { name: 'Consumer', filterKey: 'Consumer Toys & Child Safety', icon: ShoppingBag, color: 'text-orange-600 bg-orange-50 border-orange-100' },
  ];

  return (
    <div className="portal-card rounded-3xl p-6 space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <h3 className="text-base font-extrabold text-[#0B1F3A] font-heading">
            {t('categories.title', currentLang)}
          </h3>
          <p className="text-[11px] text-slate-500 mt-0.5">Jump straight into mandatory Indian Standards by industry sector</p>
        </div>
        <button
          onClick={() => {
            if (onSelectCategory) onSelectCategory('ALL');
            else onNavigate('standards');
          }}
          className="text-xs font-mono font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 cursor-pointer shrink-0"
        >
          <span>{t('categories.viewAll', currentLang)}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <button
              key={idx}
              onClick={() => {
                if (onSelectCategory) onSelectCategory(cat.filterKey);
                else onNavigate('standards');
              }}
              className="p-4 rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/70 hover:border-orange-300 portal-card-hover text-center space-y-2.5 cursor-pointer group"
            >
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mx-auto ${cat.color} group-hover:scale-110 transition-transform`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-[#0B1F3A] block font-heading group-hover:text-orange-600 transition-colors">
                {t(`categories.${cat.name.toLowerCase()}`, currentLang) || cat.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
