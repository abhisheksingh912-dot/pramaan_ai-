import React, { useState } from 'react';
import { ShieldCheck, Bell, MapPin, Calendar } from 'lucide-react';
import { CERTIFICATES_REGISTRY } from '../../data/certificates';

export default function CertificateTracker() {
  const [filterStatus, setFilterStatus] = useState('ALL');

  const certificates = CERTIFICATES_REGISTRY;
  const expiredCount = certificates.filter((c) => c.status === 'EXPIRED').length;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-600">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-[#0B1F3A] flex items-center gap-2 flex-wrap font-heading">
              Industry Certificate Tracker & Expiry Alerts
              <span className="text-[10px] font-mono bg-orange-50 text-orange-700 px-2.5 py-0.5 rounded-full border border-orange-200 font-bold">
                Live Audit Monitor
              </span>
            </h2>
            <p className="text-xs text-slate-500">
              Track CM/L licenses, renewal dates, surveillance audits, and mandatory document submissions
            </p>
          </div>
        </div>

        <span className="text-xs font-mono text-red-700 bg-red-50 px-3 py-1.5 rounded-full border border-red-200 flex items-center gap-1.5 font-bold">
          <Bell className="w-3.5 h-3.5" /> {expiredCount} Expiry Warning Active
        </span>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['ALL', 'VALID', 'EXPIRED', 'AUTHENTIC'].map((st) => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border ${
              filterStatus === st
                ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-sm'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-orange-300'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Certificate Cards */}
      <div className="space-y-3">
        {certificates
          .filter((c) => filterStatus === 'ALL' || c.status === filterStatus)
          .map((c, idx) => {
            const isExpired = c.status === 'EXPIRED';
            return (
              <div
                key={idx}
                className={`border p-4 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3 transition-all portal-card-hover ${
                  isExpired
                    ? 'border-red-300 bg-red-50/60'
                    : 'border-slate-200 bg-slate-50/70 hover:bg-white'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center flex-wrap gap-2">
                    <span className="text-xs font-bold font-mono text-[#0B1F3A]">{c.cmlNo}</span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full border font-bold ${
                        isExpired
                          ? 'bg-red-100 text-red-800 border-red-300'
                          : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      }`}
                    >
                      {c.status}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-[#0B1F3A] font-heading">{c.holderName}</h4>
                  <p className="text-xs text-slate-600">{c.product} • <span className="font-mono text-orange-600 font-semibold">{c.isStandard}</span></p>
                  <div className="text-[11px] text-blue-700 font-medium flex items-center gap-1 pt-0.5">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>{c.localValidity}</span>
                  </div>
                </div>

                <div className="md:text-right text-xs font-mono space-y-1 shrink-0 bg-white border border-slate-200 px-3.5 py-2.5 rounded-xl">
                  <span className="text-slate-500 flex items-center md:justify-end gap-1 text-[10px]">
                    <Calendar className="w-3 h-3" /> Valid till:
                  </span>
                  <strong className={isExpired ? 'text-red-700 block' : 'text-[#0B1F3A] block'}>
                    {c.expiryDate}
                  </strong>
                  <span className="text-slate-400 block text-[10px]">{c.testingLab}</span>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}
