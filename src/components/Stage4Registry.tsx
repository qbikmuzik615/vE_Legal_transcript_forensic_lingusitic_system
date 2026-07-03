import React, { useState } from 'react';
import { MASTER_ISSUE_REGISTRY } from '../analysis/issueRegistry';
import { ShieldAlert, AlertCircle, Info, Filter, ArrowRight, Download, CornerDownRight, Quote } from 'lucide-react';

export const Stage4Registry: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('ALL');
  const [expandedIssue, setExpandedIssue] = useState<string | null>('ISS_001');

  // Categories
  const categories = ['ALL', 'FACTUAL', 'LEGAL', 'PROCEDURAL', 'ETHICAL', 'EVIDENTIARY', 'CREDIBILITY', 'STRATEGIC'];
  // Severities
  const severities = ['ALL', 'CRITICAL', 'MODERATE', 'MINOR'];

  const filteredIssues = MASTER_ISSUE_REGISTRY.filter((issue) => {
    const matchesCategory = selectedCategory === 'ALL' || issue.category === selectedCategory;
    const matchesSeverity = selectedSeverity === 'ALL' || issue.severity === selectedSeverity;
    return matchesCategory && matchesSeverity;
  });

  const getSeverityIcon = (level: string) => {
    switch (level) {
      case 'CRITICAL':
        return <ShieldAlert className="w-4 h-4 text-rose-550" />;
      case 'MODERATE':
        return <AlertCircle className="w-4 h-4 text-amber-505" />;
      default:
        return <Info className="w-4 h-4 text-teal-400" />;
    }
  };

  const getSeverityBadge = (level: string) => {
    switch (level) {
      case 'CRITICAL':
        return 'bg-rose-950/40 text-rose-455 border-rose-900/30';
      case 'MODERATE':
        return 'bg-amber-955/40 text-amber-400 border-amber-900/30';
      case 'MINOR':
        return 'bg-blue-950/30 text-blue-400 border-blue-900/20';
      default:
        return 'bg-zinc-800 text-zinc-400 border-zinc-700/60';
    }
  };

  const downloadRegistryReport = () => {
    const textContent = `# STAGE 4 ISSUE REGISTRY & SPOLIATION LOG\n\n` +
      MASTER_ISSUE_REGISTRY.map(i => `### ${i.id} [${i.severity}] - ${i.shortDesc}\n` +
        `- **Category**: ${i.category}\n` +
        `- **Timestamp**: ${i.timestamp}\n` +
        `- **Excerpt**: "${i.excerpt}"\n` +
        `- **Details**: ${i.details}\n` +
        `- **Remediation recommendations**: ${i.recommendations.join('; ')}`).join('\n\n---\n\n');

    const blob = new Blob([textContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Evidentiary_Issue_Registry.md`);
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
            <ShieldAlert className="w-4 h-4" />
            <span>Stage 4 Evidentiary Issue Registry Exporter</span>
          </h3>
          <p className="text-xs text-zinc-400 font-sans mt-0.5">
            Systematically cataloging spoliation risk vectors, procedural foreclosure claims, and unsworn hearsay markers.
          </p>
        </div>
        <button
          onClick={downloadRegistryReport}
          className="w-full sm:w-auto bg-zinc-90 w hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-mono text-xs uppercase px-4 py-2 rounded-xl transition cursor-pointer flex items-center justify-center space-x-2"
        >
          <Download className="w-3.5 h-3.5 text-teal-400" />
          <span>Download Issue Registry</span>
        </button>
      </div>

      {/* Simplified Filter Bar */}
      <div className="bg-zinc-900 p-4 rounded-2xl border border-zinc-850 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] uppercase font-mono text-zinc-500 font-bold flex items-center gap-1"><Filter className="w-3.5 h-3.5" /> Category:</span>
          <div className="flex flex-wrap gap-1">
            {categories.slice(0, 5).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 text-[10px] font-mono rounded-lg border transition-all cursor-pointer ${
                  selectedCategory === cat ? 'bg-teal-500/10 text-teal-300 border-teal-500/25' : 'bg-zinc-950 text-zinc-450 border-zinc-850 hover:text-zinc-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-mono text-zinc-500 font-bold">Severity:</span>
          <select
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e.target.value)}
            className="bg-zinc-950 text-zinc-400 border border-zinc-850 rounded-xl text-xs font-mono px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-teal-500 cursor-pointer"
          >
            {severities.map((sev) => (
              <option key={sev} value={sev}>{sev === 'ALL' ? 'All Severities' : sev}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Interactive Issue List */}
      <div className="space-y-4">
        {filteredIssues.map((issue) => {
          const isExpanded = expandedIssue === issue.id;
          return (
            <div
              key={issue.id}
              className={`bg-zinc-900 rounded-2xl border transition-all duration-150 ${
                isExpanded ? 'border-teal-500/35 ring-1 ring-teal-500/5' : 'border-zinc-850 hover:border-zinc-800'
              }`}
            >
              <button
                onClick={() => setExpandedIssue(isExpanded ? null : issue.id)}
                className="w-full text-left p-4.5 flex items-start justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="mt-0.5 shrink-0">{getSeverityIcon(issue.severity)}</div>
                  <div className="min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="text-[9px] font-mono leading-none font-bold text-zinc-500 bg-zinc-950 border border-zinc-850 px-1.5 py-0.5 rounded uppercase tracking-wider">{issue.id}</span>
                      <span className={`text-[8px] font-mono leading-none px-1.5 py-0.5 rounded font-bold uppercase tracking-wider ${getSeverityBadge(issue.severity)}`}>
                        {issue.severity}
                      </span>
                    </div>
                    <h4 className="text-xs font-semibold font-mono text-zinc-200 mt-1.5 truncate max-w-xl">
                      {issue.shortDesc}
                    </h4>
                  </div>
                </div>
                <span className="text-zinc-500 font-mono text-lg shrink-0 select-none">{isExpanded ? '−' : '+'}</span>
              </button>

              {isExpanded && (
                <div className="p-4.5 pt-0 border-t border-zinc-850/60 space-y-4">
                  <div className="space-y-1.5 mt-3">
                    <span className="text-[9px] font-mono uppercase text-zinc-550 block font-bold leading-none">Excerpts:</span>
                    <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850 flex items-start space-x-1.5">
                      <Quote className="w-3.5 h-3.5 text-zinc-700 shrink-0 mt-0.5" />
                      <p className="text-xs text-zinc-400 italic font-mono leading-normal pr-2">"{issue.excerpt}"</p>
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] font-mono uppercase text-zinc-550 block font-bold leading-none">Infraction details:</span>
                    <p className="text-xs text-zinc-300 font-sans leading-normal mt-1">{issue.details}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-zinc-850 text-xs text-zinc-400 font-mono font-light">
                    <div>
                      <span className="text-[9px] font-mono uppercase text-rose-455 font-bold block leading-none">Strategic Threat:</span>
                      <p className="text-xs text-zinc-400 leading-normal mt-1">{issue.consequences[0]}</p>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono uppercase text-emerald-400 font-bold block leading-none">Countermeasure Remediation:</span>
                      <p className="text-xs text-zinc-300 font-sans mt-1">{issue.recommendations[0]}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
