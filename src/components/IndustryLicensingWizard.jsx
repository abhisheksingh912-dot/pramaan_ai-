import React, { useState } from 'react';
import { Building2, CheckCircle2, ArrowRight, Award, ClipboardList, ShieldCheck, Cpu, FileCheck } from 'lucide-react';
import ComplianceRoadmap from './industry/ComplianceRoadmap';
import CertificateTracker from './industry/CertificateTracker';
import AiRiskEngine from './industry/AiRiskEngine';

export default function IndustryLicensingWizard() {
  const [activeSuiteTab, setActiveSuiteTab] = useState('wizard'); // 'wizard' | 'roadmap' | 'tracker' | 'risk'
  const [step, setStep] = useState(1);
  const [productSector, setProductSector] = useState('Electronics & IT Equipment');
  const [turnover, setTurnover] = useState('msme');

  const suiteTabs = [
    { id: 'wizard', label: 'Licensing Wizard', icon: FileCheck },
    { id: 'roadmap', label: '9-Step Roadmap', icon: ClipboardList },
    { id: 'tracker', label: 'Certificate Tracker', icon: ShieldCheck },
    { id: 'risk', label: 'AI Risk Engine', icon: Cpu }
  ];

  const steps = [
    { num: 1, title: 'Sector & Product Selection' },
    { num: 2, title: 'Testing & Factory Readiness' },
    { num: 3, title: 'Fee & Royalty Estimator' },
    { num: 4, title: 'Submit Application (Manakonline)' }
  ];

  const calculateFees = () => {
    const baseAppFee = 1000;
    const inspectionFee = 7000;
    const markingFee = turnover === 'msme' ? 12000 : 25000;
    return {
      applicationFee: `₹${baseAppFee.toLocaleString('en-IN')}`,
      inspectionFee: `₹${inspectionFee.toLocaleString('en-IN')}`,
      markingFee: `₹${markingFee.toLocaleString('en-IN')}`,
      total: `₹${(baseAppFee + inspectionFee + markingFee).toLocaleString('en-IN')}`
    };
  };

  const fees = calculateFees();

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fadeIn">

      {/* Royal Navy Industry Header Banner */}
      <div className="hero-navy-surface text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="p-3 rounded-2xl bg-white/10 border border-white/15 text-orange-400 shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-2xl font-black font-heading leading-tight">
                Industry & MSME BIS Licensing Suite
              </h2>
              <p className="text-xs text-slate-300 font-medium mt-1">
                Manakonline licensing wizard, 9-step certification roadmap, expiry tracker & AI audit risk engine
              </p>
            </div>
          </div>

          <span className="text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 px-3 py-1.5 rounded-full">
            MSME Subsidies Enabled (20% Off)
          </span>
        </div>

        {/* Suite Tabs */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {suiteTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSuiteTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSuiteTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer font-heading ${
                  isActive
                    ? 'bg-white text-[#0B1F3A] shadow-lg'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20 border border-white/10'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-orange-600' : 'text-orange-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: LICENSING WIZARD */}
      {activeSuiteTab === 'wizard' && (
        <div className="portal-card rounded-3xl p-6 sm:p-8 space-y-6">
          {/* Progress Stepper Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {steps.map((s) => {
              const isActive = step === s.num;
              return (
                <div
                  key={s.num}
                  onClick={() => setStep(s.num)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                    isActive
                      ? 'bg-[#0B1F3A] text-white border-b-4 border-b-orange-500 border-[#0B1F3A] shadow-md'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className={`text-[10px] font-mono block ${isActive ? 'text-orange-400 font-bold' : 'text-slate-500'}`}>
                    Step 0{s.num}
                  </span>
                  <span className={`text-xs font-bold truncate block ${isActive ? 'text-white' : 'text-slate-700'}`}>
                    {s.title}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Wizard Content Body */}
          <div className="bg-slate-50/50 border border-slate-200 rounded-2xl p-6 space-y-6">
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#0B1F3A] font-heading">
                    Select Product Category & Business Classification
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Choose your manufacturing domain to determine mandatory IS certification requirements.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    'Electronics & IT Equipment',
                    'Food & Packaged Water',
                    'Chemicals & Cement',
                    'Toys & Consumer Goods',
                    'Automotive Components',
                    'Electrical Appliances'
                  ].map((sec) => {
                    const isSelected = productSector === sec;
                    return (
                      <button
                        key={sec}
                        onClick={() => setProductSector(sec)}
                        className={`p-3.5 rounded-xl border text-left text-xs transition-all cursor-pointer font-heading ${
                          isSelected
                            ? 'bg-blue-50 border-2 border-[#1565C0] text-[#0B1F3A] font-extrabold shadow-xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300 font-semibold'
                        }`}
                      >
                        {sec}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-slate-200">
                  <label className="text-xs font-bold text-[#0B1F3A] block mb-2 font-heading">
                    Business Scale (Udyam MSME Registration status):
                  </label>
                  <div className="flex flex-col sm:flex-row gap-4 text-xs">
                    <label className="flex items-center space-x-2.5 text-slate-800 cursor-pointer font-medium">
                      <input
                        type="radio"
                        name="turnover"
                        value="msme"
                        checked={turnover === 'msme'}
                        onChange={() => setTurnover('msme')}
                        className="accent-[#1565C0] w-4 h-4"
                      />
                      <span>Micro / Small Enterprise (Concession Rate Enabled)</span>
                    </label>
                    <label className="flex items-center space-x-2.5 text-slate-800 cursor-pointer font-medium">
                      <input
                        type="radio"
                        name="turnover"
                        value="large"
                        checked={turnover === 'large'}
                        onChange={() => setTurnover('large')}
                        className="accent-[#1565C0] w-4 h-4"
                      />
                      <span>Medium / Large Scale Industry</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#0B1F3A] font-heading">
                    Factory Readiness & Schema of Testing & Inspection (STI)
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    BIS requires in-house lab testing equipment and quality control personnel on premise.
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    { title: 'Quality Manager Qualification', desc: 'Must appoint dedicated QC Chemist / Engineer with degree in relevant discipline.' },
                    { title: 'In-House Testing Equipment', desc: 'Calibrated gauges, compression test rigs, microbiological incubators as per STI document.' },
                    { title: 'Recognized Third-Party Lab Sample Clearance', desc: 'Initial factory sample testing must pass at NABL-accredited BIS laboratory.' }
                  ].map((req, idx) => (
                    <div key={idx} className="p-4 bg-white rounded-xl border border-slate-200 flex items-start space-x-3 text-xs">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-[#0B1F3A] font-heading block">{req.title}</span>
                        <p className="text-slate-600 text-xs mt-0.5">{req.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#0B1F3A] font-heading">
                    Estimated BIS License Fee Calculator
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Sector: <strong className="text-[#0B1F3A]">{productSector}</strong> • Scale: <strong className="text-[#1565C0] uppercase">{turnover}</strong>
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                  <div className="bg-white p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-500 uppercase block font-bold">Application Fee</span>
                    <span className="text-[#0B1F3A] font-extrabold text-sm">{fees.applicationFee}</span>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-500 uppercase block font-bold">Factory Inspection</span>
                    <span className="text-[#0B1F3A] font-extrabold text-sm">{fees.inspectionFee}</span>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-500 uppercase block font-bold">Min Marking Fee</span>
                    <span className="text-orange-600 font-extrabold text-sm">{fees.markingFee}</span>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                    <span className="text-[10px] text-[#1565C0] uppercase block font-bold">Est Total Initial</span>
                    <span className="text-[#1565C0] font-extrabold text-base">{fees.total}</span>
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4 text-center py-6">
                <Award className="w-14 h-14 text-orange-500 mx-auto" />
                <h3 className="text-base sm:text-lg font-extrabold text-[#0B1F3A] font-heading">
                  Ready to Submit Application via Manakonline Portal
                </h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                  Your preliminary checklist for <strong>{productSector}</strong> is ready. Open Manakonline to begin your official filing.
                </p>
                <a
                  href="https://www.manakonline.in"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0B1F3A] hover:bg-orange-600 text-white font-extrabold px-6 py-3.5 rounded-xl shadow-lg transition-all text-xs sm:text-sm cursor-pointer"
                >
                  <span>Launch Manakonline Application</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )}

            {/* Footer Navigation Controls */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                disabled={step === 1}
                className="text-xs font-bold text-slate-500 hover:text-[#0B1F3A] disabled:opacity-40 transition-colors cursor-pointer"
              >
                ← Previous Step
              </button>

              <button
                onClick={() => setStep((s) => Math.min(4, s + 1))}
                disabled={step === 4}
                className="bg-[#0B1F3A] hover:bg-orange-600 text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center space-x-1.5 shadow-sm transition-all cursor-pointer disabled:opacity-40"
              >
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 9-STEP COMPLIANCE ROADMAP */}
      {activeSuiteTab === 'roadmap' && <ComplianceRoadmap />}

      {/* TAB 3: CERTIFICATE TRACKER */}
      {activeSuiteTab === 'tracker' && <CertificateTracker />}

      {/* TAB 4: AI COMPLIANCE RISK ENGINE */}
      {activeSuiteTab === 'risk' && <AiRiskEngine />}

    </div>
  );
}
