import React, { useState } from 'react';
import { SPEAKER_PROFILES } from '../analysis/forensicAnalysis';
import { IRAC_ANALYSES } from '../analysis/legalAssessment';
import { Scale, ShieldAlert, Award, FileText, CheckCircle2, AlertTriangle, ExternalLink, User } from 'lucide-react';

export const Stage3Compliance: React.FC = () => {
  const [activeIrac, setActiveIrac] = useState<string>('IRAC_001');

  const selectedIrac = IRAC_ANALYSES.find((i) => i.id === activeIrac) || IRAC_ANALYSES[0];

  const getSeverityBadge = (level: string) => {
    switch (level) {
      case 'CRITICAL':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'MODERATE':
        return 'bg-amber-400/10 text-amber-400 border-amber-400/20';
      default:
        return 'bg-slate-800 text-slate-400 border-slate-700/60';
    }
  };

  return (
    <div className="space-y-8">
      {/* 3.1 Speaker Veracity Profiles */}
      <div>
        <h3 className="text-xs uppercase font-mono font-bold tracking-wider text-slate-400 mb-4 flex items-center space-x-2">
          <ShieldAlert className="w-4 h-4 text-rose-500" />
          <span>Factual Veracity & Credibility Cards</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SPEAKER_PROFILES.map((profile) => {
            const isViolator = profile.ethicalComplianceStatus === 'VIOLATION_INDICATED';
            const isVulnerable = profile.ethicalComplianceStatus === 'VULNERABLE';
            return (
              <div
                key={profile.id}
                className="bg-slate-900 p-5 rounded-2xl border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-semibold font-mono text-slate-100 flex items-center space-x-1.5">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        <span>{profile.name}</span>
                      </h4>
                      <p className="text-[10px] text-slate-500 font-mono mt-0.5 uppercase tracking-wide">
                        {profile.role}
                      </p>
                    </div>
                    {/* Compliance Indicator */}
                    <span
                      className={`text-[9px] font-mono leading-none px-1.5 py-0.5 rounded font-bold uppercase tracking-wider border ${
                        isViolator
                          ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                          : isVulnerable
                          ? 'bg-amber-400/10 text-amber-400 border-amber-400/20'
                          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
                      }`}
                    >
                      {profile.ethicalComplianceStatus.replace('_', ' ')}
                    </span>
                  </div>

                  {/* Veracity description */}
                  <p className="text-xs text-slate-400 leading-relaxed font-light">{profile.veracityNotes}</p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 grid grid-cols-2 gap-4 text-center font-mono">
                  <div className="bg-slate-950/60 p-2 rounded border border-slate-950">
                    <p className="text-[9px] text-slate-500 uppercase tracking-widest leading-none mb-1">Veracity rating</p>
                    <p className="text-lg font-bold text-teal-400">{profile.factualAccuracyScore}%</p>
                  </div>
                  <div className="bg-slate-950/60 p-2 rounded border border-slate-950">
                    <p className="text-[9px] text-slate-500 uppercase tracking-widest leading-none mb-1">Credibility</p>
                    <p className={`text-lg font-bold ${profile.credibilityScore > 70 ? 'text-teal-400' : profile.credibilityScore > 40 ? 'text-amber-400' : 'text-rose-400'}`}>
                      {profile.credibilityScore}%
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3.2 Dynamic IRAC Explorer */}
      <div>
        <h3 className="text-xs uppercase font-mono font-bold tracking-wider text-slate-400 mb-4 flex items-center space-x-2">
          <Scale className="w-4 h-4 text-teal-400" />
          <span>Controlling Scrutiny & IRAC Assessment Engine</span>
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* IRAC Selectors */}
          <div className="space-y-2 lg:col-span-1">
            {IRAC_ANALYSES.map((irac) => {
              const isActive = irac.id === activeIrac;
              return (
                <button
                  key={irac.id}
                  onClick={() => setActiveIrac(irac.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-start space-x-3 text-xs ${
                    isActive
                      ? 'bg-teal-500/10 border-teal-500/30 text-teal-300 font-medium shadow-md'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <FileText className={`w-4 h-4 shrink-0 mt-0.5 ${isActive ? 'text-teal-400' : 'text-slate-500'}`} />
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] uppercase tracking-wider">{irac.id}</span>
                      <span className={`text-[8px] font-mono leading-none px-1 py-0.5 rounded border uppercase font-bold tracking-wider ${getSeverityBadge(irac.flagLevel)}`}>
                        {irac.flagLevel}
                      </span>
                    </div>
                    <p className="font-sans line-clamp-2 leading-relaxed">{irac.issue}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active IRAC Value Dashboard */}
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 lg:col-span-2 space-y-6">
            {/* Header info */}
            <div className="flex justify-between items-start border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-mono text-teal-400 uppercase tracking-widest">{selectedIrac.id} &bull; Case Record Analysis</span>
                <h4 className="text-base font-semibold text-slate-100 font-sans mt-0.5 leading-snug">
                  {selectedIrac.issue}
                </h4>
              </div>
              <span className={`text-[10px] font-mono leading-none px-2 py-1 rounded border font-bold uppercase tracking-wider ${getSeverityBadge(selectedIrac.flagLevel)}`}>
                {selectedIrac.flagLevel}
              </span>
            </div>

            {/* Rule segment */}
            <div className="space-y-3.5">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#94a3b8] font-bold block mb-1">Citable Legal Rule</span>
                <p className="text-sm text-slate-300 leading-relaxed bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-light pr-4">{selectedIrac.rule}</p>
              </div>

              {/* Citations list */}
              <div className="space-y-2">
                <span className="text-[9px] font-mono uppercase text-slate-500 block font-semibold leading-none">[Bluebook Authorities]:</span>
                <div className="space-y-1.5">
                  {selectedIrac.ruleCitations.map((citation, cIdx) => (
                    <div key={cIdx} className="bg-slate-950/50 p-2.5 rounded border border-slate-950 flex items-center justify-between text-[11px] font-mono text-slate-400 group hover:border-slate-850 hover:bg-slate-950/80 transition">
                      <div className="flex items-start space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 text-teal-500/80 shrink-0" />
                        <div>
                          <p className="text-slate-300 font-medium italic">{citation.authority}</p>
                          <p className="text-[10px] text-slate-500 font-light mt-0.5">"{citation.text}"</p>
                        </div>
                      </div>
                      {citation.url && (
                        <a
                          href={citation.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-600 hover:text-teal-400 transition ml-2 shrink-0 self-start mt-0.5"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Analysis details */}
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#94a3b8] font-bold block mb-1.5">Record Analysis</span>
                <p className="text-sm text-slate-300 leading-relaxed font-light font-sans">{selectedIrac.analysis}</p>
              </div>

              {/* Sub classifications of analysis */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-800 bg-slate-950/30 p-4 rounded-xl">
                <div>
                  <span className="text-[9px] font-mono uppercase text-slate-500 font-bold block">Procedural Compliance:</span>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">{selectedIrac.proceduralSubAnalysis}</p>
                </div>
                <div>
                  <span className="text-[9px] font-mono uppercase text-slate-500 font-bold block">Factual Accuracy:</span>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">{selectedIrac.factualAccuracyAssessment}</p>
                </div>
                <div className="md:col-span-2 pt-2 border-t border-slate-900">
                  <span className="text-[9px] font-mono uppercase text-slate-500 font-bold block">Evidentiary Issues / Admissibility:</span>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">{selectedIrac.evidentiaryIssues}</p>
                </div>
              </div>
            </div>

            {/* Comparative Precedents */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#94a3b8] font-bold block mb-1.5">Appellate Precedent Matching</span>
              <div className="space-y-2">
                {selectedIrac.comparativeCaseLaw.map((precedent, pIdx) => (
                  <div key={pIdx} className="bg-slate-950/80 p-3 rounded-lg border border-slate-850 flex flex-col md:flex-row justify-between gap-2 md:gap-4">
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono uppercase bg-indigo-500/20 text-indigo-400 border border-indigo-500/25 px-1.5 py-0.5 rounded leading-none inline-block">
                        Analogous Case
                      </span>
                      <p className="text-xs font-mono font-bold text-slate-200 mt-1">{precedent.authority}</p>
                      <p className="text-xs text-slate-400 font-sans font-light leading-relaxed">{precedent.citation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Conclusion */}
            <div className="border-t border-slate-800 pt-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-teal-400 font-bold block mb-1 flex items-center space-x-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-teal-500" />
                <span>Deterministic Ruling Prediction</span>
              </span>
              <p className="text-sm font-sans font-semibold text-slate-200 leading-relaxed">{selectedIrac.conclusion}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
