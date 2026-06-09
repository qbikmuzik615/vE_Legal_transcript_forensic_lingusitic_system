import React, { useState } from 'react';
import { PROOF_MATRIX_SNAPSHOT } from '../analysis/appellateReport';
import { Scale, CheckCircle2, AlertTriangle, ShieldCheck, HelpCircle, FileText, ArrowRight } from 'lucide-react';

export const EvidenceMap: React.FC = () => {
  const [selectedNodeIdx, setSelectedNodeIdx] = useState<number>(0);

  const activeNode = PROOF_MATRIX_SNAPSHOT[selectedNodeIdx];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'CLEARED':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'PENDING':
        return 'bg-amber-400/10 text-amber-400 border-amber-400/20';
      default:
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6 space-y-4">
      <div className="border-b border-slate-850 pb-4 flex justify-between items-center flex-wrap gap-4">
        <div>
          <span className="text-[9px] font-mono text-teal-400 uppercase tracking-widest leading-none block">
            vΩ+ Element Linker Engine
          </span>
          <h3 className="text-sm uppercase font-mono font-bold tracking-wider text-slate-100 flex items-center space-x-2 mt-1">
            <Scale className="w-4 h-4 text-teal-400" />
            <span>Core Trial Proof Matrix Mapping</span>
          </h3>
        </div>
        <span className="bg-slate-950 text-slate-400 text-[10px] font-mono p-1 px-2 rounded border border-slate-850">
          State: Verified
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Node list selectors */}
        <div className="lg:col-span-1 space-y-2">
          {PROOF_MATRIX_SNAPSHOT.map((node, idx) => {
            const isActive = idx === selectedNodeIdx;
            return (
              <button
                key={idx}
                onClick={() => setSelectedNodeIdx(idx)}
                className={`w-full text-left p-3.5 rounded-xl border flex items-start space-x-3 text-xs tracking-wide transition-all duration-150 ${
                  isActive
                    ? 'bg-teal-500/10 border-teal-500/40 text-teal-300 font-semibold shadow-md'
                    : 'bg-slate-950/40 border-slate-850 text-slate-400 hover:border-slate-800 hover:text-slate-200'
                }`}
              >
                <FileText className={`w-4 h-4 shrink-0 mt-0.5 ${isActive ? 'text-teal-400' : 'text-slate-500'}`} />
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8px] text-slate-500 uppercase tracking-wider">Node #{idx + 1}</span>
                    <span className={`text-[8px] font-mono leading-none px-1 rounded uppercase tracking-wider border ${getStatusBadge(node.status)}`}>
                      {node.status}
                    </span>
                  </div>
                  <p className="font-sans line-clamp-1 leading-normal font-light">{node.legalElement}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed node connection overview */}
        <div className="lg:col-span-2 bg-slate-950/40 border border-slate-850 p-4 md:p-5 rounded-xl space-y-4 shadow-inner">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-900 pb-3">
            <div>
              <span className="text-[8px] font-mono text-slate-500 uppercase tracking-wider leading-none block">Statutory / Constitutional Element</span>
              <h4 className="text-sm font-semibold text-slate-100 font-sans tracking-tight leading-snug mt-1">
                {activeNode.legalElement}
              </h4>
            </div>
            <span className={`text-[9px] font-mono leading-none px-1.5 py-0.5 rounded uppercase tracking-wider border ${getStatusBadge(activeNode.status)}`}>
              {activeNode.status}
            </span>
          </div>

          {/* Supporting assertion */}
          <div className="space-y-1 text-xs">
            <span className="text-[9px] font-mono uppercase text-slate-500 font-bold block leading-none">Factual Assertion:</span>
            <p className="text-slate-200 leading-normal bg-slate-900/30 p-2.5 rounded border border-slate-900 font-light font-sans">{activeNode.supportingFactualAssertion}</p>
          </div>

          {/* Sponsoring witness & evidence source */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1 text-xs">
              <span className="text-[9px] font-mono uppercase text-slate-500 font-bold block leading-none">Evidence Source Location:</span>
              <p className="text-slate-300 font-mono leading-normal mt-1 text-[11px] truncate">{activeNode.evidenceSource}</p>
            </div>
            <div className="space-y-1 text-xs">
              <span className="text-[9px] font-mono uppercase text-slate-500 font-bold block leading-none">Sponsoring Witness:</span>
              <p className="text-teal-400 font-mono leading-normal mt-1 text-[11px]">{activeNode.witness}</p>
            </div>
          </div>

          {/* Anticipated Objection */}
          <div className="space-y-2 pt-3 border-t border-slate-900">
            <span className="text-[10px] font-mono uppercase tracking-widest text-rose-400 font-bold block leading-none">Anticipated Adversary Objection:</span>
            <p className="text-xs text-slate-400 italic bg-rose-500/5 p-3 rounded-lg border border-rose-500/10 leading-relaxed pl-4 font-mono pr-2">
              "{activeNode.objection}"
            </p>
          </div>

          {/* Planned Rebuttal */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold block leading-none">Pre-Planned Rebuttal / Custody Path:</span>
            <div className="flex items-start text-xs font-sans text-slate-300 leading-relaxed font-light pl-1 bg-emerald-500/5 p-3 rounded-lg border border-emerald-500/10">
              <ArrowRight className="w-3.5 h-3.5 text-emerald-500 mr-2 shrink-0 mt-0.5" />
              <span>{activeNode.rebuttal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
