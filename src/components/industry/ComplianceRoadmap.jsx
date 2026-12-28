import React, { useState } from 'react';
import { CheckCircle2, Circle, Building2 } from 'lucide-react';
import { INDUSTRY_ROADMAP_STEPS } from '../../data/industryRules';

export default function ComplianceRoadmap() {
  const [completedSteps, setCompletedSteps] = useState([1, 2, 3]);

  const toggleStep = (stepNum) => {
    if (completedSteps.includes(stepNum)) {
      setCompletedSteps(completedSteps.filter((s) => s !== stepNum));
    } else {
      setCompletedSteps([...completedSteps, stepNum]);
    }
  };

  const progressPercentage = Math.round((completedSteps.length / INDUSTRY_ROADMAP_STEPS.length) * 100);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-[#1565C0]">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-[#0B1F3A] flex items-center gap-2 flex-wrap font-heading">
              Industry & MSME BIS Certification Roadmap
              <span className="text-[10px] font-mono bg-blue-50 text-[#1565C0] px-2.5 py-0.5 rounded-full border border-blue-200 font-bold">
                Manakonline Workflow
              </span>
            </h2>
            <p className="text-xs text-slate-500">
              Click each milestone to track your factory's 9-step journey to BIS ISI Mark or CRS Registration
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 font-mono text-xs">
          <span className="text-slate-500">Readiness:</span>
          <span className="text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            {progressPercentage}% Completed
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
        <div
          className="bg-gradient-to-r from-[#0B1F3A] via-[#1565C0] to-emerald-500 h-full transition-all duration-500 rounded-full"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      {/* Steps List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {INDUSTRY_ROADMAP_STEPS.map((s) => {
          const isDone = completedSteps.includes(s.step);
          return (
            <button
              key={s.step}
              type="button"
              onClick={() => toggleStep(s.step)}
              className={`text-left p-4 rounded-2xl border cursor-pointer transition-all portal-card-hover ${
                isDone
                  ? 'bg-emerald-50/60 border-emerald-300 text-[#0B1F3A]'
                  : 'bg-slate-50/70 border-slate-200 text-slate-600 hover:bg-white hover:border-blue-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                  isDone ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                }`}>
                  STEP 0{s.step}
                </span>
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-400" />
                )}
              </div>
              <h3 className="text-xs font-extrabold mb-1 text-[#0B1F3A] font-heading">{s.title}</h3>
              <p className="text-[11px] text-slate-600 leading-relaxed">{s.desc}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
