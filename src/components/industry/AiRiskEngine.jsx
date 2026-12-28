import React, { useState } from 'react';
import { Cpu, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { calculateAiRiskScore } from '../../data/industryRules';

export default function AiRiskEngine() {
  const [params, setParams] = useState({
    isLicenseActive: true,
    isStiLogComplete: true,
    isLabTestCleared: true,
    isLabelCompliant: true,
    hasExpiredAlert: false
  });

  const riskResult = calculateAiRiskScore(params);

  const toggles = [
    { key: 'isLicenseActive', label: 'Active BIS CM/L or CRS License' },
    { key: 'isLabTestCleared', label: 'NABL Lab 6-Month Test Sample Clearance' },
    { key: 'isStiLogComplete', label: 'Daily Scheme of Testing & Inspection (STI) Logs Complete' },
    { key: 'isLabelCompliant', label: 'Product Label & ISI Artwork Fully Compliant' },
    { key: 'hasExpiredAlert', label: 'Renewal Warning Active (< 30 Days Expiry)' }
  ];

  const toneClass =
    riskResult.riskLevel === 'HIGH RISK'
      ? { badge: 'bg-red-100 text-red-800 border-red-300', bar: 'bg-red-500', score: 'text-red-600' }
      : riskResult.riskLevel === 'MEDIUM RISK'
      ? { badge: 'bg-amber-100 text-amber-800 border-amber-300', bar: 'bg-amber-500', score: 'text-amber-600' }
      : { badge: 'bg-emerald-100 text-emerald-800 border-emerald-300', bar: 'bg-emerald-500', score: 'text-emerald-600' };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-600">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-[#0B1F3A] flex items-center gap-2 flex-wrap font-heading">
              AI Compliance Risk Score Calculator (0–100)
              <span className="text-[10px] font-mono bg-purple-50 text-purple-700 px-2.5 py-0.5 rounded-full border border-purple-200 font-bold">
                Explainable Risk Engine
              </span>
            </h2>
            <p className="text-xs text-slate-500">
              Interactive audit readiness scoring based on license validity, STI logs, lab reports & label artwork
            </p>
          </div>
        </div>

        <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
          Audit Predictor v2.4
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Toggles Form */}
        <div className="lg:col-span-6 space-y-2.5 bg-slate-50 border border-slate-200 p-4 rounded-2xl text-xs">
          <span className="text-[#0B1F3A] font-bold block mb-2 font-heading">Audit Verification Parameters:</span>

          {toggles.map((item) => (
            <label
              key={item.key}
              className="flex items-center justify-between gap-3 p-3 bg-white rounded-xl border border-slate-200 hover:border-blue-300 cursor-pointer transition-colors"
            >
              <span className="text-slate-800 font-medium">{item.label}</span>
              <input
                type="checkbox"
                checked={params[item.key]}
                onChange={(e) => setParams({ ...params, [item.key]: e.target.checked })}
                className="accent-[#1565C0] w-4 h-4 shrink-0 cursor-pointer"
              />
            </label>
          ))}
        </div>

        {/* Right Risk Score Gauge & Factors */}
        <div className="lg:col-span-6 bg-[#0B1F3A] text-white rounded-2xl p-6 flex flex-col justify-between space-y-5 shadow-lg">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-300 font-mono uppercase">Compliance Score</span>
              <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${toneClass.badge}`}>
                {riskResult.riskLevel}
              </span>
            </div>

            <div className="flex items-baseline space-x-2">
              <span className="text-5xl font-black font-mono text-white">{riskResult.score}</span>
              <span className="text-slate-400 font-mono text-sm">/ 100 Points</span>
            </div>

            <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${toneClass.bar}`}
                style={{ width: `${riskResult.score}%` }}
              />
            </div>

            <div className="pt-1">
              <span className="text-[11px] text-slate-300 font-mono uppercase block mb-2">
                Explainable Risk Factors:
              </span>
              {riskResult.factors.length > 0 ? (
                <ul className="space-y-2">
                  {riskResult.factors.map((f, idx) => (
                    <li key={idx} className="text-xs text-amber-200 flex items-start gap-2 bg-white/5 border border-white/10 p-2.5 rounded-xl">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-xs text-emerald-300 flex items-center gap-2 bg-emerald-500/15 border border-emerald-400/30 p-3 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% Compliant — Factory passes all BIS STI quality audit requirements!</span>
                </div>
              )}
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 text-[10px] text-slate-400 font-mono">
            {riskResult.disclaimer}
          </div>
        </div>
      </div>
    </div>
  );
}
