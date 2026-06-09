import React, { useState } from 'react';
import { MASTER_ISSUE_REGISTRY } from '../analysis/issueRegistry';
import { ShieldAlert, AlertCircle, Info, Filter, ArrowRight, CornerDownRight, Quote } from 'lucide-react';

export const Stage4Registry: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('ALL');
  const [expandedIssue, setExpandedIssue] = useState<string | null>('ISS_001');

  // Categories
  const categories = ['ALL', 'FACTUAL', 'LEGAL', 'PROCEDURAL', 'ETHICAL', 'EVIDENTIARY', 'CREDIBILITY', 'STRATEGIC'];
  // Severities
  const severities = ['ALL', 'CRITICAL', 'MODERATE', 'MINOR', 'INFORMATIONAL'];

  const filteredIssues = MASTER_ISSUE_REGISTRY.filter((issue) => {
    const matchesCategory = selectedCategory === 'ALL' || issue.category === selectedCategory;
    const matchesSeverity = selectedSeverity === 'ALL' || issue.severity === selectedSeverity;
    return matchesCategory && matchesSeverity;
  });

  const getSeverityIcon = (level: string) => {
    switch (level) {
      case 'CRITICAL':
        return <ShieldAlert className="w-4 h-4 text-rose-500" />;
      case 'MODERATE':
        return <AlertCircle className="w-4 h-4 text-amber-500" />;
      default:
        return <Info className="w-4 h-4 text-blue-400" />;
    }
  };

  const getSeverityBadge = (level: string) => {
    switch (level) {
      case 'CRITICAL':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'MODERATE':
        return 'bg-amber-400/10 text-amber-400 border-amber-400/20';
      case 'MINOR':
        return 'bg-blue-500/10 text-blue-450 border-blue-550/20';
      default:
        return 'bg-slate-800 text-slate-400 border-slate-700/60';
    }
  };

  return (
    <div className="space-y-6">
      {/* Search filters */}
      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-4">
        {/* Category filters */}
        <div className="flex flex-col space-y-2">
          <span className="text-[10px] uppercase font-mono text-slate-500 tracking-wider flex items-center space-x-2">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter by Category:</span>
          </span>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 text-xs font-mono rounded ${
                  selectedCategory === cat
                    ? 'bg-teal-500/10 text-teal-400 font-bold border border-teal-500/20 shadow'
                    : 'bg-slate-950/60 border border-slate-900 text-slate-400 hover:border-slate-800 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Severity filters */}
        <div className="flex flex-col space-y-2 border-t border-slate-800 pt-3">
          <span className="text-[10px] uppercase font-mono text-slate-500 tracking-wider flex items-center space-x-2">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter by Severity:</span>
          </span>
          <div className="flex flex-wrap gap-1.5">
            {severities.map((sev) => (
              <button
                key={sev}
                onClick={() => setSelectedSeverity(sev)}
                className={`px-3 py-1 text-xs font-mono rounded ${
                  selectedSeverity === sev
                    ? 'bg-teal-500/10 text-teal-400 font-bold border border-teal-500/20 shadow'
                    : 'bg-slate-950/60 border border-slate-900 text-slate-400 hover:border-slate-800 hover:text-slate-200'
                }`}
              >
                {sev}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Issues list count header */}
      <div className="flex justify-between items-center text-xs font-mono text-slate-500 px-1">
        <span>Issues Flagged Audit Log:</span>
        <span>Showing {filteredIssues.length} of {MASTER_ISSUE_REGISTRY.length} issues</span>
      </div>

      {/* Main Issue Expandable Grid */}
      <div className="space-y-4">
        {filteredIssues.length === 0 ? (
          <div className="bg-slate-950 border border-slate-900 text-center py-24 text-slate-500 font-mono text-xs rounded-2xl">
            No matching legal or procedural issues found with the current filters.
          </div>
        ) : (
          filteredIssues.map((issue) => {
            const isExpanded = expandedIssue === issue.id;
            return (
              <div
                key={issue.id}
                className={`bg-slate-900 rounded-2xl border transition-all duration-150 ${
                  isExpanded ? 'border-teal-500/30 ring-1 ring-teal-500/10 shadow-lg' : 'border-slate-800 hover:border-slate-700/80 shadow'
                }`}
              >
                {/* Header Collapsed Clicker */}
                <button
                  onClick={() => setExpandedIssue(isExpanded ? null : issue.id)}
                  className="w-full text-left p-4 md:p-5 flex items-start gap-4 focus:outline-none"
                >
                  <span className="mt-0.5 shrink-0">{getSeverityIcon(issue.severity)}</span>
                  <div className="flex-1 space-y-1 ml-1 overflow-hidden">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-slate-500 uppercase">{issue.id}</span>
                      <span className="font-mono text-[9px] font-bold uppercase tracking-wider bg-slate-950 text-slate-400 px-1.5 py-0.5 rounded leading-none border border-slate-900">
                        {issue.category}
                      </span>
                      <span className={`text-[9px] font-mono leading-none px-1.5 py-0.5 rounded font-bold uppercase tracking-wider border ${getSeverityBadge(issue.severity)}`}>
                        {issue.severity}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 ml-auto leading-none mt-1 md:mt-0">{issue.timestamp}</span>
                    </div>
                    <h4 className="text-sm font-semibold tracking-tight text-slate-100 font-sans leading-snug">
                      {issue.shortDesc}
                    </h4>
                  </div>
                  <div className="shrink-0 leading-none mt-1 md:mt-0 self-center">
                    <span className="text-slate-500 font-mono text-xl hover:text-slate-300">
                      {isExpanded ? '−' : '+'}
                    </span>
                  </div>
                </button>

                {/* Expanded Detailed View */}
                {isExpanded && (
                  <div className="p-5 pt-0 border-t border-slate-800/80 space-y-6">
                    {/* Excerpt transcript highlight */}
                    <div className="space-y-1.5 mt-4">
                      <span className="text-[9px] font-mono uppercase text-slate-400 block font-bold leading-none">Transcript Excerpt Context:</span>
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 flex items-start space-x-2">
                        <Quote className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                        <p className="text-sm text-slate-300 italic font-mono leading-relaxed inline break-words pr-2">
                          {issue.excerpt}
                        </p>
                      </div>
                    </div>

                    {/* Factual breakdown description */}
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#94a3b8] font-bold block mb-1">Evidentiary Infraction Details</span>
                      <p className="text-sm text-slate-300 font-sans leading-relaxed font-light">{issue.details}</p>
                    </div>

                    {/* Legal citation framework */}
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#94a3b8] font-bold block mb-1">Applicable Legal Standards</span>
                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 flex items-center justify-between text-xs font-mono text-slate-300">
                        <span>{issue.applicableLaw}</span>
                        {issue.citationUrl && (
                          <a
                            href={issue.citationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-teal-400 hover:text-teal-300 flex items-center space-x-1"
                          >
                            <span>Standards Link</span>
                            <span className="text-[10px]">&#8599;</span>
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Potential consequences list */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-rose-400 font-bold block leading-none">Potential Appellate Consequences:</span>
                      <div className="space-y-1.5">
                        {issue.consequences.map((cons, cIdx) => (
                          <div key={cIdx} className="flex items-start text-xs font-sans text-slate-400 leading-relaxed pl-1">
                            <CornerDownRight className="w-3.5 h-3.5 text-rose-500/80 mr-2 shrink-0 mt-0.5" />
                            <span>{cons}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Recommended action protocols */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold block leading-none">Recommended Remediation Action Items:</span>
                      <div className="space-y-1.5">
                        {issue.recommendations.map((rec, rIdx) => (
                          <div key={rIdx} className="flex items-start text-xs font-sans text-slate-300 leading-relaxed font-light">
                            <ArrowRight className="w-3.5 h-3.5 text-emerald-500/80 mr-2 shrink-0 mt-0.5" />
                            <span>{rec}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
