import React, { useState } from 'react';
import { SPEAKER_PROFILES } from '../analysis/forensicAnalysis';
import { IRAC_ANALYSES } from '../analysis/legalAssessment';
import { Scale, ShieldAlert, Award, FileText, CheckCircle2, AlertTriangle, ExternalLink, Download, User } from 'lucide-react';

export const Stage3Compliance: React.FC = () => {
  const [activeIrac, setActiveIrac] = useState<string>('IRAC_001');

  const selectedIrac = IRAC_ANALYSES.find((i) => i.id === activeIrac) || IRAC_ANALYSES[0];

  const getSeverityBadge = (level: string) => {
    switch (level) {
      case 'CRITICAL':
        return 'bg-rose-950/40 text-rose-400 border-rose-900/30';
      case 'MODERATE':
        return 'bg-amber-955/40 text-amber-400 border-amber-900/30';
      default:
        return 'bg-zinc-800 text-zinc-400 border-zinc-700/60';
    }
  };

  const downloadEthicsReport = () => {
    const textContent = `# STAGE 3 COMPLIANCE & ETHICS IRAC ANALYSIS\n\n` +
      `## Speaker Integrity & Factual Accuracy Summary\n` +
      SPEAKER_PROFILES.map(p => `- ${p.name} (${p.role}): Credibility score: ${p.credibilityScore}%. Compliance: ${p.ethicalComplianceStatus}.\nNotes: ${p.veracityNotes}`).join('\n\n') +
      `\n\n## Substantive IRAC Objections Ledger\n\n` +
      IRAC_ANALYSES.map(i => `### ${i.id}: ${i.issue}\n` +
        `- **Rule**: ${i.rule}\n` +
        `- **Authority**: ${i.ruleCitations.map(c => c.authority).join('; ')}\n` +
        `- **Analysis**: ${i.analysis}\n` +
        `- **Ruling Prediction**: ${i.conclusion}`).join('\n\n---\n\n');

    const blob = new Blob([textContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Compliance_And_Ethics_Report.md`);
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
            <Scale className="w-4 h-4" />
            <span>Stage 3 Ethics and Compliance Scrutiny Exporter</span>
          </h3>
          <p className="text-xs text-zinc-400 font-sans mt-0.5">
            Dumping the IRAC compliance matrices, credibility index, and advocate-witness violations.
          </p>
        </div>
        <button
          onClick={downloadEthicsReport}
          className="w-full sm:w-auto bg-zinc-90 w hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-mono text-xs uppercase px-4 py-2 rounded-xl transition cursor-pointer flex items-center justify-center space-x-2"
        >
          <Download className="w-3.5 h-3.5 text-teal-400" />
          <span>Download Ethics Brief</span>
        </button>
      </div>

      {/* Speaker Integrity Cards row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SPEAKER_PROFILES.slice(0, 3).map((profile) => {
          const isViolator = profile.ethicalComplianceStatus === 'VIOLATION_INDICATED';
          const isVulnerable = profile.ethicalComplianceStatus === 'VULNERABLE';
          return (
            <div
              key={profile.id}
              className="bg-zinc-900 p-4.5 rounded-2xl border border-zinc-805 hover:border-zinc-700 transition flex flex-col justify-between space-y-4 shadow-sm"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <div className="min-w-0">
                    <h4 className="text-xs font-semibold font-mono text-zinc-100 truncate block">
                      {profile.name}
                    </h4>
                    <p className="text-[9px] text-zinc-500 font-mono mt-0.5 uppercase tracking-wide">
                      {profile.role}
                    </p>
                  </div>
                  <span
                    className={`text-[8px] font-mono leading-none px-1.5 py-0.5 rounded font-bold uppercase tracking-wider border shrink-0 ${
                      isViolator
                        ? 'bg-rose-950/40 text-rose-400 border-rose-900/30'
                        : isVulnerable
                        ? 'bg-amber-955/40 text-amber-400 border-amber-900/30'
                        : 'bg-emerald-955/40 text-emerald-400 border-emerald-900/30'
                    }`}
                  >
                    {profile.ethicalComplianceStatus.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 leading-normal font-sans line-clamp-3">{profile.veracityNotes}</p>
              </div>

              <div className="pt-2 border-t border-zinc-850/80 grid grid-cols-2 gap-2 text-center font-mono text-[10px]">
                <div className="bg-zinc-950/60 p-1.5 rounded border border-zinc-850">
                  <p className="text-[8px] text-zinc-500 uppercase tracking-wider leading-none mb-1">Accuracy</p>
                  <p className="text-xs font-bold text-teal-400">{profile.factualAccuracyScore}%</p>
                </div>
                <div className="bg-zinc-950/60 p-1.5 rounded border border-zinc-850">
                  <p className="text-[8px] text-zinc-500 uppercase tracking-wider leading-none mb-1">Credibility</p>
                  <p className={`text-xs font-bold ${profile.credibilityScore > 70 ? 'text-teal-400' : profile.credibilityScore > 40 ? 'text-amber-400' : 'text-rose-400'}`}>
                    {profile.credibilityScore}%
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* IRAC Split Core layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* IRAC Selectors */}
        <div className="space-y-2 lg:col-span-1">
          <span className="text-[10px] uppercase font-mono text-zinc-500 px-1 font-bold block">Controlling Objections</span>
          <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1 no-scrollbar">
            {IRAC_ANALYSES.map((irac) => {
              const isActive = irac.id === activeIrac;
              return (
                <button
                  key={irac.id}
                  onClick={() => setActiveIrac(irac.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex flex-col space-y-2 text-xs cursor-pointer ${
                    isActive
                      ? 'bg-teal-500/10 border-teal-500/30 text-teal-300 font-medium'
                      : 'bg-zinc-900 border-zinc-805 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-mono text-[9px] uppercase tracking-wider font-bold">{irac.id}</span>
                    <span className={`text-[8px] font-mono leading-none px-1.5 py-0.5 rounded border uppercase font-bold tracking-wider ${getSeverityBadge(irac.flagLevel)}`}>
                      {irac.flagLevel}
                    </span>
                  </div>
                  <p className="font-sans line-clamp-2 leading-normal">{irac.issue}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Viewer */}
        <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-805 lg:col-span-2 space-y-5">
          <div className="flex justify-between items-start border-b border-zinc-800 pb-3">
            <div>
              <span className="text-[9px] font-mono text-teal-400 uppercase tracking-widest">{selectedIrac.id} &bull; Deterministic Review</span>
              <h4 className="text-sm font-semibold text-zinc-100 font-mono mt-0.5 leading-snug">
                {selectedIrac.issue}
              </h4>
            </div>
            <span className={`text-[9px] font-mono leading-none px-2 py-1 rounded border font-bold uppercase tracking-wider shrink-0 ${getSeverityBadge(selectedIrac.flagLevel)}`}>
              {selectedIrac.flagLevel}
            </span>
          </div>

          {/* Rule */}
          <div className="space-y-1">
            <span className="text-[9px] font-mono uppercase tracking-wider text-zinc-500 font-bold block">Controlling Legal Mandate</span>
            <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-950 p-3 rounded-xl border border-zinc-850 font-mono font-light">{selectedIrac.rule}</p>
          </div>

          {/* Analysis */}
          <div className="space-y-1">
            <span className="text-[9px] font-mono uppercase tracking-wider text-zinc-500 font-bold block">Substantive Transcript Application</span>
            <p className="text-xs text-zinc-300 leading-normal font-sans font-light">{selectedIrac.analysis}</p>
          </div>

          {/* Precedents and conclusion row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-zinc-850 bg-zinc-950/20 p-3 rounded-xl">
            <div>
              <span className="text-[9px] font-mono uppercase text-[#e4e4e7]/75 font-bold block">Binding Precedent Authority:</span>
              <p className="text-xs font-serif italic text-zinc-400 mt-1">{selectedIrac.comparativeCaseLaw[0].authority}</p>
              <p className="text-[10px] text-zinc-500 mt-0.5">{selectedIrac.comparativeCaseLaw[0].citation}</p>
            </div>
            <div>
              <span className="text-[9px] font-mono uppercase text-teal-400 font-bold block">Appellate Recommendation:</span>
              <p className="text-xs text-zinc-300 font-sans mt-1 leading-normal">{selectedIrac.conclusion}</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
