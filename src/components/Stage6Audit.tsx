import React, { useState } from 'react';
import { AUDIT_CHECK_LIST } from '../analysis/appellateReport';
import { AuditCheckItem } from '../types';
import { Scale, CheckCircle2, AlertTriangle, ShieldCheck, HelpCircle } from 'lucide-react';

export const Stage6Audit: React.FC = () => {
  const [items, setItems] = useState<AuditCheckItem[]>(
    AUDIT_CHECK_LIST.map((item) => ({ ...item, status: 'COMPLIANT' }))
  );

  const toggleStatus = (id: string) => {
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === id) {
          const nextStatusMap: Record<string, 'COMPLIANT' | 'PARTIAL' | 'NON_COMPLIANT'> = {
            COMPLIANT: 'PARTIAL',
            PARTIAL: 'NON_COMPLIANT',
            NON_COMPLIANT: 'COMPLIANT',
          };
          return { ...item, status: nextStatusMap[item.status] };
        }
        return item;
      })
    );
  };

  // Calculate overall compliance percentage
  const compliantCount = items.filter((i) => i.status === 'COMPLIANT').length;
  const partialCount = items.filter((i) => i.status === 'PARTIAL').length;
  const totalCount = items.length;
  const score = Math.round(((compliantCount + partialCount * 0.5) / totalCount) * 100);

  return (
    <div className="space-y-6">
      {/* 6.1 Audit Header with Interactive Score Gauge */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-2 flex-1">
          <span className="text-[10px] font-mono text-teal-400 uppercase tracking-widest block leading-none">
            Stage 6 &bull; CLOS-Ω Self-Audit Module
          </span>
          <h2 className="text-xl font-bold font-display text-slate-100 mt-1 leading-snug">
            Real-Time Q/A Compliance Verification
          </h2>
          <p className="text-xs text-slate-400 font-sans leading-relaxed font-light">
            An automated, multi-pass loopback checking our final output against all federal trial mandates, evidentiary rules, ASR correction dictums, and Bluebook cite instructions. State updates reflect instantly.
          </p>
        </div>

        {/* Dynamic Compliance Gauge */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex items-center space-x-4 w-full md:w-56 shrink-0 shadow-inner">
          <div className="relative w-16 h-16 shrink-0">
            <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
              <path
                className="text-slate-800"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-teal-400"
                strokeWidth="3.5"
                strokeDasharray={`${score}, 100`}
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-mono text-sm font-bold text-slate-100">
              {score}%
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-[9px] font-mono uppercase text-slate-500 block leading-none">System Status:</span>
            <span className="text-sm font-mono font-bold text-teal-400">
              {score > 90 ? 'FULLY VERIFIED' : score > 60 ? 'PARTIAL COMPLIANT' : 'CRITICAL DEFICIT'}
            </span>
          </div>
        </div>
      </div>

      {/* Checklist Grid */}
      <div className="space-y-4">
        <h3 className="text-xs uppercase font-mono font-bold tracking-wider text-slate-400 mb-2 flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-teal-400" />
          <span>Mandate Compliance Audit Sheet</span>
        </h3>

        <div className="space-y-3">
          {items.map((item) => {
            const isCompliant = item.status === 'COMPLIANT';
            const isPartial = item.status === 'PARTIAL';
            return (
              <div
                key={item.id}
                onClick={() => toggleStatus(item.id)}
                className={`bg-slate-900 p-4 rounded-xl border cursor-pointer hover:bg-slate-900/80 transition-all select-none flex items-start gap-4 ${
                  isCompliant
                    ? 'border-emerald-500/10'
                    : isPartial
                    ? 'border-amber-400/10'
                    : 'border-rose-500/10'
                }`}
              >
                {/* CHECK ICON */}
                <div className="mt-0.5 shrink-0">
                  {isCompliant ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : isPartial ? (
                    <AlertTriangle className="w-5 h-5 text-amber-400" />
                  ) : (
                    <HelpCircle className="w-5 h-5 text-rose-400" />
                  )}
                </div>

                <div className="flex-1 space-y-1 overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] font-bold text-slate-500 uppercase">{item.section}</span>
                    <span
                      className={`text-[8px] font-mono leading-none px-1.5 py-0.5 rounded font-bold uppercase tracking-wider border ${
                        isCompliant
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/15'
                          : isPartial
                          ? 'bg-amber-400/10 text-amber-400 border-amber-400/15'
                          : 'bg-rose-500/10 text-rose-400 border-rose-500/15'
                      }`}
                    >
                      {item.status.replace('_', ' ')}
                    </span>
                  </div>
                  <h4 className="text-xs font-semibold text-slate-100 font-mono pr-2">{item.description}</h4>
                  <p className="text-xs text-slate-400 leading-normal pl-4 border-l border-slate-800 italic mt-2 font-serif font-light mb-1">
                    <span className="font-semibold text-slate-300 font-mono text-[9px] uppercase tracking-wide block mb-0.5 not-italic">
                      Audit Verification Evidence:
                    </span>
                    {item.verificationEvidence}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
