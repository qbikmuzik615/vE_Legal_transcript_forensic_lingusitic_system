import React, { useState } from 'react';
import { RISK_MATRIX_DATA, STRATEGIC_PERSPECTIVES } from '../analysis/appellateReport';
import { Eye, ShieldAlert, Award, FileText, ArrowRight, Download, TrendingUp } from 'lucide-react';

export const Stage5Appellate: React.FC = () => {
  const [activePersona, setActivePersona] = useState<string>('OPPOSING_COUNSEL');

  const selectedPerspective = STRATEGIC_PERSPECTIVES.find((p) => p.persona === activePersona) || STRATEGIC_PERSPECTIVES[0];

  const getMetricBorderColor = (score: number, invert = false) => {
    const isBad = invert ? score > 60 : score < 40;
    if (isBad) return 'border-rose-950 bg-rose-950/5';
    return 'border-zinc-850 bg-zinc-950/20';
  };

  const getMetricColor = (score: number, invert = false) => {
    const isBad = invert ? score > 60 : score < 40;
    if (isBad) return 'bg-rose-550';
    return 'bg-teal-500';
  };

  const downloadAppellateBrief = () => {
    const textContent = `# STAGE 5 APPELLATE STRATEGIC BRIEF PREVIEW\n\n` +
      `## General Trial Risk Metrics\n` +
      `- Legal Merit rating: ${RISK_MATRIX_DATA.legalMeritScore}%\n` +
      `- Evidentiary Strength indices: ${RISK_MATRIX_DATA.evidentiaryStrengthScore}%\n` +
      `- Procedural Vulnerability probability: ${RISK_MATRIX_DATA.proceduralVulnerabilityScore}%\n` +
      `- Summary Reversal rating: ${RISK_MATRIX_DATA.appellateReversalRisk}%\n\n` +
      `## Mock Advocate Perspectives & Strategic Stances\n\n` +
      STRATEGIC_PERSPECTIVES.map(p => `### ${p.title} (Role: ${p.persona})\n` +
        `- **Stance**: "${p.stance}"\n` +
        `- **Core Arguments**: ${p.coreArguments.map(arg => `\n  * ${arg}`).join('')}\n` +
        `- **Gaps Exposed**: ${p.vulnerabilitiesUncovered.map(vuln => `\n  * ${vuln}`).join('')}\n` +
        `- **Recommended Actions**: ${p.tacticalCountermoves.map(m => `\n  * ${m}`).join('')}`).join('\n\n---\n\n');

    const blob = new Blob([textContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Appellate_Strategic_Brief.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      
      {/* Exporter Area */}
      <div className="bg-gradient-to-r from-teal-950/15 to-zinc-900 border border-zinc-850 rounded-2xl p-4.5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-xs uppercase font-mono font-bold tracking-wider text-teal-400 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4" />
            <span>Stage 5 Appellate Strategy & Citations Exporter</span>
          </h3>
          <p className="text-xs text-zinc-400 font-sans mt-0.5">
            Dumping Bluebook evidentiary citation guides, procedural error indices, and ruling prediction risk vectors.
          </p>
        </div>
        <button
          onClick={downloadAppellateBrief}
          className="w-full sm:w-auto bg-zinc-90 w hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-mono text-xs uppercase px-4 py-2 rounded-xl transition cursor-pointer flex items-center justify-center space-x-2"
        >
          <Download className="w-3.5 h-3.5 text-teal-400" />
          <span>Download Mock Strategic Brief</span>
        </button>
      </div>

      {/* Quantitative Risks row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Legal Merit Rating", value: RISK_MATRIX_DATA.legalMeritScore, desc: "Restored drug screen mandates" },
          { label: "Evidentiary Strength", value: RISK_MATRIX_DATA.evidentiaryStrengthScore, desc: "Lacking written commercial logs" },
          { label: "Procedural Vulnerability", value: RISK_MATRIX_DATA.proceduralVulnerabilityScore, desc: "Hearsay attorney testimony", invert: true },
          { label: "Appellate Reversal Risk", value: RISK_MATRIX_DATA.appellateReversalRisk, desc: "High judicial discretion", invert: true }
        ].map((item, idx) => (
          <div key={idx} className={`p-4 rounded-2xl border flex flex-col justify-between space-y-3.5 ${getMetricBorderColor(item.value, item.invert)}`}>
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase text-zinc-500 tracking-wider font-bold block">{item.label}</span>
              <p className="text-xl font-bold font-mono leading-none text-zinc-100">{item.value}%</p>
            </div>
            <div className="space-y-1 text-[10px] font-mono">
              <div className="w-full bg-zinc-950 h-1 rounded-full overflow-hidden">
                <div style={{ width: `${item.value}%` }} className={`h-full rounded-full ${getMetricColor(item.value, item.invert)}`} />
              </div>
              <span className="text-zinc-500 scale-95 block origin-left truncate">{item.desc}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Multi-Perspective split panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* Personas lists */}
        <div className="space-y-2 lg:col-span-1">
          <span className="text-[10px] uppercase font-mono text-zinc-550 px-1 font-bold block">Adversarial Simulation Personas</span>
          <div className="space-y-2">
            {STRATEGIC_PERSPECTIVES.map((pers) => {
              const isActive = pers.persona === activePersona;
              return (
                <button
                  key={pers.persona}
                  onClick={() => setActivePersona(pers.persona)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex flex-col space-y-1 text-xs cursor-pointer ${
                    isActive
                      ? 'bg-teal-500/10 border-teal-500/30 text-teal-300 font-medium'
                      : 'bg-zinc-900 border-zinc-855 text-zinc-500 hover:border-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  <span className="font-mono text-[9px] uppercase tracking-wider font-bold">
                    {pers.persona === 'OPPOSING_COUNSEL'
                      ? "Wife's Attorney (Beeson)"
                      : pers.persona === 'APPELLATE_REVIEW'
                      ? 'Appellate Judicial Panel'
                      : pers.persona === 'JUDICIAL_PERSPECTIVE'
                      ? 'Presiding Trial Judge'
                      : 'Neutral Settlement Mediator'}
                  </span>
                  <p className="font-sans font-light text-zinc-350 line-clamp-1 truncate">{pers.title}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Persona detailed results */}
        <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-805 lg:col-span-2 space-y-4">
          <div className="border-b border-zinc-800 pb-3">
            <span className="text-[9px] font-mono text-teal-400 uppercase tracking-widest block mb-0.5">Perspective Position</span>
            <h4 className="text-sm font-semibold text-zinc-100 font-sans leading-snug">
              {selectedPerspective.title}
            </h4>
          </div>

          <p className="text-xs text-zinc-300 border-l-2 p-3 pl-4 border-teal-500 bg-zinc-950 rounded-r-xl leading-relaxed italic font-light">
            "{selectedPerspective.stance}"
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono font-light leading-relaxed">
            <div>
              <span className="text-[9px] font-mono uppercase text-rose-455 font-bold block mb-1">Identified Gaps:</span>
              <ul className="space-y-1 list-disc list-inside text-zinc-400">
                {selectedPerspective.vulnerabilitiesUncovered.slice(0, 2).map((vuln, idx) => (
                  <li key={idx} className="truncate" title={vuln}>{vuln}</li>
                ))}
              </ul>
            </div>
            <div>
              <span className="text-[9px] font-mono uppercase text-emerald-400 font-bold block mb-1">Recommended Response:</span>
              <ul className="space-y-1 list-disc list-inside text-zinc-300">
                {selectedPerspective.tacticalCountermoves.slice(0, 2).map((m, idx) => (
                  <li key={idx} className="truncate" title={m}>{m}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
