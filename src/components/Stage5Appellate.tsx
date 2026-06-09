import React, { useState } from 'react';
import { RISK_MATRIX_DATA, STRATEGIC_PERSPECTIVES } from '../analysis/appellateReport';
import { Eye, ShieldAlert, Award, AlertTriangle, FileText, ArrowRight, TrendingUp } from 'lucide-react';

export const Stage5Appellate: React.FC = () => {
  const [activePersona, setActivePersona] = useState<string>('OPPOSING_COUNSEL');

  const selectedPerspective = STRATEGIC_PERSPECTIVES.find((p) => p.persona === activePersona) || STRATEGIC_PERSPECTIVES[0];

  const getMetricColor = (score: number, invert = false) => {
    const isBad = invert ? score > 60 : score < 40;
    const isWarn = invert ? (score > 35 && score <= 60) : (score >= 40 && score <= 65);
    
    if (isBad) return 'bg-rose-500 text-rose-400';
    if (isWarn) return 'bg-amber-400 text-amber-400';
    return 'bg-emerald-500 text-emerald-450';
  };

  const getMetricBorderColor = (score: number, invert = false) => {
    const isBad = invert ? score > 60 : score < 40;
    const isWarn = invert ? (score > 35 && score <= 60) : (score >= 40 && score <= 65);
    
    if (isBad) return 'border-rose-500/20 bg-rose-500/5';
    if (isWarn) return 'border-amber-500/20 bg-amber-500/5';
    return 'border-emerald-500/20 bg-emerald-500/5';
  };

  return (
    <div className="space-y-8">
      {/* 5.1 Quantitative Litigation Risk Matrix */}
      <div>
        <h3 className="text-xs uppercase font-mono font-bold tracking-wider text-slate-400 mb-4 flex items-center space-x-2">
          <TrendingUp className="w-4 h-4 text-indigo-400" />
          <span>Quantitative Litigation Risk Matrix Metrics</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Legal Merit Score */}
          <div className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 ${getMetricBorderColor(RISK_MATRIX_DATA.legalMeritScore)}`}>
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate-500 tracking-wider">Legal Merit Rating</span>
              <p className="text-xl font-bold font-mono leading-none">{RISK_MATRIX_DATA.legalMeritScore}%</p>
            </div>
            <div className="space-y-1">
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                <div style={{ width: `${RISK_MATRIX_DATA.legalMeritScore}%` }} className={`h-full rounded-full ${getMetricColor(RISK_MATRIX_DATA.legalMeritScore).split(' ')[0]}`} />
              </div>
              <span className="text-[9px] font-mono text-slate-500">Voluntary underemployment weakness</span>
            </div>
          </div>

          {/* Evidentiary Strength Score */}
          <div className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 ${getMetricBorderColor(RISK_MATRIX_DATA.evidentiaryStrengthScore)}`}>
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate-500 tracking-wider">Evidentiary Strength Score</span>
              <p className="text-xl font-bold font-mono leading-none">{RISK_MATRIX_DATA.evidentiaryStrengthScore}%</p>
            </div>
            <div className="space-y-1">
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                <div style={{ width: `${RISK_MATRIX_DATA.evidentiaryStrengthScore}%` }} className={`h-full rounded-full ${getMetricColor(RISK_MATRIX_DATA.evidentiaryStrengthScore).split(' ')[0]}`} />
              </div>
              <span className="text-[9px] font-mono text-slate-500">Uncertified drug testing gaps</span>
            </div>
          </div>

          {/* Procedural Vulnerability Score */}
          <div className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 ${getMetricBorderColor(RISK_MATRIX_DATA.proceduralVulnerabilityScore, true)}`}>
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate-500 tracking-wider">Procedural Vulnerability</span>
              <p className="text-xl font-bold font-mono leading-none">{RISK_MATRIX_DATA.proceduralVulnerabilityScore}%</p>
            </div>
            <div className="space-y-1">
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                <div style={{ width: `${RISK_MATRIX_DATA.proceduralVulnerabilityScore}%` }} className={`h-full rounded-full ${getMetricColor(RISK_MATRIX_DATA.proceduralVulnerabilityScore, true).split(' ')[0]}`} />
              </div>
              <span className="text-[9px] font-mono text-slate-500">Hearsay affidavit strike exposure</span>
            </div>
          </div>

          {/* Appellate Reversal Risk */}
          <div className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 ${getMetricBorderColor(40, true)}`}>
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate-500 tracking-wider">Appellate Reversal Risk</span>
              <p className="text-xl font-bold font-mono leading-none">{RISK_MATRIX_DATA.appellateReversalRisk}%</p>
            </div>
            <div className="space-y-1">
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                <div style={{ width: `${RISK_MATRIX_DATA.appellateReversalRisk}%` }} className="h-full rounded-full bg-emerald-500" />
              </div>
              <span className="text-[9px] font-mono text-slate-500">High judicial support discretion</span>
            </div>
          </div>
        </div>
      </div>

      {/* 5.2 Multi-Perspective Strategic analysis */}
      <div>
        <h3 className="text-xs uppercase font-mono font-bold tracking-wider text-slate-400 mb-4 flex items-center space-x-2">
          <Eye className="w-4 h-4 text-teal-400" />
          <span>Multi-Perspective Adversarial Simulation</span>
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Persona selector tabs */}
          <div className="space-y-2 lg:col-span-1">
            {STRATEGIC_PERSPECTIVES.map((pers) => {
              const isActive = pers.persona === activePersona;
              return (
                <button
                  key={pers.persona}
                  onClick={() => setActivePersona(pers.persona)}
                  className={`w-full text-left p-4 rounded-xl border transition flex items-start space-x-3 text-xs ${
                    isActive
                      ? 'bg-teal-500/10 border-teal-500/30 text-teal-300 font-medium'
                      : 'bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-700 hover:text-slate-350'
                  }`}
                >
                  <FileText className={`w-4 h-4 shrink-0 mt-0.5 ${isActive ? 'text-teal-400' : 'text-slate-500'}`} />
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono uppercase tracking-wider font-semibold block text-slate-400">
                      {pers.persona === 'OPPOSING_COUNSEL'
                        ? 'Wife\'s Counsel (Beeson)'
                        : pers.persona === 'APPELLATE_REVIEW'
                        ? 'Appellate Panel'
                        : pers.persona === 'JUDICIAL_PERSPECTIVE'
                        ? 'Presiding Judge'
                        : 'Neutral Mediator'}
                    </span>
                    <p className="font-sans font-light text-slate-300 line-clamp-1">{pers.title}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Persona Details */}
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 lg:col-span-2 space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <span className="text-[9px] font-mono text-teal-400 uppercase tracking-widest leading-none block mb-1">Active Advocate Position</span>
              <h4 className="text-base font-semibold text-slate-100 font-sans leading-snug">
                {selectedPerspective.title}
              </h4>
            </div>

            {/* Core stance description */}
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#94a3b8] font-bold block mb-1">Core Legal Stance</span>
              <p className="text-sm font-sans italic text-slate-300 border-l px-4 border-teal-500 leading-relaxed font-light">{selectedPerspective.stance}</p>
            </div>

            {/* Crucial arguments */}
            <div className="space-y-3">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#94a3b8] font-bold block mb-1.5">Key Arguments & Fact Anchors:</span>
              <div className="space-y-2">
                {selectedPerspective.coreArguments.map((arg, idx) => (
                  <div key={idx} className="flex items-start text-xs font-sans text-slate-450 leading-relaxed font-light pl-1">
                    <span className="text-teal-400 font-bold mr-2">{idx + 1}.</span>
                    <span>{arg}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Vulnerabilities identified by persona */}
            <div className="space-y-3 pt-3 border-t border-slate-800/80">
              <span className="text-[10px] font-mono uppercase tracking-widest text-rose-400 font-bold block mb-1.5 flex items-center space-x-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
                <span>Tactical Gaps Exposed:</span>
              </span>
              <div className="space-y-2">
                {selectedPerspective.vulnerabilitiesUncovered.map((vuln, idx) => (
                  <div key={idx} className="flex items-start text-xs font-sans text-slate-400 leading-relaxed pl-1">
                    <span className="text-rose-400 font-bold mr-2">&bull;</span>
                    <span>{vuln}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tactical countermoves */}
            <div className="space-y-3 pt-3 border-t border-slate-800/80">
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold block mb-1.5 flex items-center space-x-1.5">
                <Award className="w-3.5 h-3.5 text-emerald-500" />
                <span>Strategic Countermeasures Recommended</span>
              </span>
              <div className="space-y-2">
                {selectedPerspective.tacticalCountermoves.map((move, idx) => (
                  <div key={idx} className="flex items-start text-xs font-sans text-slate-300 leading-relaxed pl-1 font-light">
                    <ArrowRight className="w-3.5 h-3.5 text-emerald-500 mr-2 shrink-0 mt-0.5" />
                    <span>{move}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
