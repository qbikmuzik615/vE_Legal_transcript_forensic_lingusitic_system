import React, { useState } from 'react';
import { ForensicMetric, TranscriptItem } from '../types';
import { SPEAKER_PROFILES, LINGUISTIC_MARKERS_CATALOGUE } from '../analysis/forensicAnalysis';
import { CORRECTED_TRANSCRIPT_1, CORRECTED_TRANSCRIPT_2 } from '../data/correctedTranscripts';
import { Compass, AlertCircle, Quote, Download, User, CheckCircle2 } from 'lucide-react';

interface Stage2LinguisticsProps {
  metrics: ForensicMetric[];
}

export const Stage2Linguistics: React.FC<Stage2LinguisticsProps> = ({ metrics }) => {
  const [selectedSpeaker, setSelectedSpeaker] = useState<string>('ALL');
  const [activeMarkerFilter, setActiveMarkerFilter] = useState<string>('ALL');

  // SVG Calculations for Word Share Chart
  const totalWords = metrics.reduce((acc, current) => acc + current.wordCount, 0);

  // Markers
  const markerTypes = ['ALL', 'HEDGING', 'CERTAINTY', 'EVASIVE_CHOICE', 'RESPONSIBILITY_DEFLECTION', 'UNSWORN_ADVOCATE_TESTIMONY'];

  // Filter markers based on selection
  const filteredMarkers = LINGUISTIC_MARKERS_CATALOGUE.filter(m => {
    const matchesSpeaker = selectedSpeaker === 'ALL' || m.speaker.includes(selectedSpeaker) || (selectedSpeaker === 'PJ' && m.speaker.includes('PJ'));
    const matchesType = activeMarkerFilter === 'ALL' || m.type === activeMarkerFilter;
    return matchesSpeaker && matchesType;
  });

  const getMarkerBadgeColor = (type: string) => {
    switch (type) {
      case 'UNSWORN_ADVOCATE_TESTIMONY':
        return 'bg-purple-950/40 text-purple-400 border-purple-900/30';
      case 'EVASIVE_CHOICE':
        return 'bg-rose-950/40 text-rose-400 border-rose-900/30';
      case 'HEDGING':
        return 'bg-amber-955/40 text-amber-400 border-amber-900/30';
      default:
        return 'bg-zinc-800 text-zinc-350 border-zinc-700/60';
    }
  };

  const downloadLinguisticAnalysis = () => {
    const textContent = `# STAGE 2 FORENSIC LINGUISTIC REPORT\n\n` +
      `## Statement Dominance Matrix\n` +
      metrics.map(m => `- ${m.speakerName} (${m.role}): ${m.wordCount} words (Hedging density: ${m.hedgingCount} items).`).join('\n') +
      `\n\n## Flagged Linguistic Violations\n\n` +
      LINGUISTIC_MARKERS_CATALOGUE.map(m => `[${m.timestamp}] ${m.speaker} - ${m.type}\nQuote: "${m.textCut}"\nAnalysis: ${m.explanation}`).join('\n\n---\n\n');

    const blob = new Blob([textContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Linguistic_Forensic_Analysis.md`);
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
            <Compass className="w-4 h-4" />
            <span>Stage 2 Syntactic Scan Exporter</span>
          </h3>
          <p className="text-xs text-zinc-400 font-sans mt-0.5">
            Dumping critical hedging indicators, unsworn legal representations, and narrative responsibility shifts.
          </p>
        </div>
        <button
          onClick={downloadLinguisticAnalysis}
          className="w-full sm:w-auto bg-zinc-90 w hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-mono text-xs uppercase px-4 py-2 rounded-xl transition cursor-pointer flex items-center justify-center space-x-2"
        >
          <Download className="w-3.5 h-3.5 text-teal-400" />
          <span>Download Stage 2 Analysis</span>
        </button>
      </div>

      {/* Grid: Speaker matrix & Word counts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* Metric Cards Column */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-zinc-900 rounded-2xl border border-zinc-805 p-4.5 space-y-4">
            <span className="text-[10px] uppercase font-mono text-zinc-450 font-bold block">Speech Dominance Ratings</span>
            <div className="space-y-3">
              {metrics.map((item, idx) => {
                const ratio = ((item.wordCount / totalWords) * 100).toFixed(1);
                return (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-zinc-300 font-medium truncate max-w-[150px]">{item.speakerName}</span>
                      <span className="text-zinc-450 font-bold">{ratio}%</span>
                    </div>
                    <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden">
                      <div
                        style={{ width: `${ratio}%` }}
                        className={`h-full rounded-full ${
                          idx === 0 ? 'bg-teal-500' : idx === 1 ? 'bg-indigo-500' : idx === 2 ? 'bg-amber-500' : 'bg-purple-500'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-zinc-900 rounded-2xl border border-zinc-805 p-4.5 space-y-3">
            <span className="text-[10px] uppercase font-mono text-zinc-450 font-bold block">Syntactic Indices Summary</span>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-2 bg-zinc-950/60 rounded-xl border border-zinc-850 text-xs font-mono">
                <span className="text-zinc-400">Total Statements Scanned:</span>
                <span className="text-teal-400 font-bold">120+</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-zinc-950/60 rounded-xl border border-zinc-850 text-xs font-mono">
                <span className="text-zinc-400">Unsworn Testimony Incidents:</span>
                <span className="text-purple-400 font-bold">2 flagged</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-zinc-950/60 rounded-xl border border-zinc-850 text-xs font-mono">
                <span className="text-zinc-400">Voluntary Hedging Density:</span>
                <span className="text-amber-400 font-bold">High (54)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed linguistic log file block */}
        <div className="lg:col-span-2 bg-zinc-900 rounded-2xl border border-zinc-805 p-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <span className="text-xs uppercase font-mono font-bold text-zinc-200">Forensic Linguistic Marker Logs</span>
              <span className="text-[10px] font-mono text-zinc-500">Flags matching: {filteredMarkers.length}</span>
            </div>

            {/* In-Line filters */}
            <div className="flex flex-wrap gap-2 pt-1 pb-2">
              <select
                value={selectedSpeaker}
                onChange={(e) => setSelectedSpeaker(e.target.value)}
                className="bg-zinc-950 text-zinc-400 border border-zinc-850 rounded-xl text-xs font-mono px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-teal-500 cursor-pointer"
              >
                <option value="ALL">All Speakers</option>
                <option value="PJ">PJ Ehsani</option>
                <option value="Beeson">Jair Beeson</option>
                <option value="Kelly">Kevin Kelly</option>
              </select>

              <select
                value={activeMarkerFilter}
                onChange={(e) => setActiveMarkerFilter(e.target.value)}
                className="bg-zinc-950 text-zinc-400 border border-zinc-850 rounded-xl text-xs font-mono px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-teal-500 cursor-pointer"
              >
                {markerTypes.map((type) => (
                  <option key={type} value={type}>
                    {type.replace(/_/g, ' ')}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1 no-scrollbar">
              {filteredMarkers.length === 0 ? (
                <div className="text-center py-16 text-zinc-550 font-mono text-xs">No matching linguistic logs found.</div>
              ) : (
                filteredMarkers.map((marker, idx) => (
                  <div key={idx} className="p-3 bg-zinc-950 rounded-xl border border-zinc-850 space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-zinc-400 font-semibold">{marker.speaker} &bull; {marker.timestamp}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[8px] uppercase tracking-wider font-bold border ${getMarkerBadgeColor(marker.type)}`}>
                        {marker.type.replace(/_/g, ' ')}
                      </span>
                    </div>
                    <div className="flex items-start space-x-1.5 bg-zinc-900/40 p-2 rounded border border-zinc-850/50">
                      <Quote className="w-3.5 h-3.5 text-zinc-650 shrink-0 mt-0.5" />
                      <p className="text-xs font-mono italic text-zinc-300 leading-normal">"{marker.textCut}"</p>
                    </div>
                    <p className="text-[11px] text-zinc-400 leading-normal pl-1">
                      <span className="font-bold text-zinc-300 mr-1 font-mono text-[10px]">REASONING:</span>
                      {marker.explanation}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
