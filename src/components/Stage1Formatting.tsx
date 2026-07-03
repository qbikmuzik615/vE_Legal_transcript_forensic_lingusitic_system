import React, { useState } from 'react';
import { TranscriptItem } from '../types';
import { Search, ToggleLeft, ToggleRight, Sparkles, Filter, FileText, CheckCircle2, Download, Terminal } from 'lucide-react';

interface Stage1FormattingProps {
  rawTranscript: TranscriptItem[];
  correctedTranscript: TranscriptItem[];
  fontSize: 'text-xs' | 'text-sm' | 'text-base' | 'text-lg';
  fontFamily: 'font-sans' | 'font-serif' | 'font-mono';
}

export const Stage1Formatting: React.FC<Stage1FormattingProps> = ({
  rawTranscript,
  correctedTranscript,
  fontSize,
  fontFamily,
}) => {
  const [viewMode, setViewMode] = useState<'comparative' | 'corrected' | 'raw'>('comparative');
  const [searchQuery, setSearchTerm] = useState('');
  const [highlightASR, setHighlightASR] = useState(true);

  // Filter transcripts by search term
  const filterItems = (items: TranscriptItem[]) => {
    if (!searchQuery) return items;
    return items.filter(
      (item) =>
        item.rawText.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.correctedText.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.correctedSpeakerName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const filteredRaw = filterItems(rawTranscript);
  const filteredCorrected = filterItems(correctedTranscript);

  // Download Action Helper
  const downloadTranscriptFile = (type: 'corrected' | 'raw') => {
    const isCorrected = type === 'corrected';
    const list = isCorrected ? correctedTranscript : rawTranscript;
    const headerPrefix = isCorrected 
      ? "# STAGE 1 SANITIZED LEGAL TRANSCRIPT & ASR CORRECTIONS\n# VERIFIED CUSTODY TRANSCRIPT\n\n"
      : "# OUT-OF-BOX RAW ASR TRANSCRIPTS (UNSANITIZED)\n\n";

    const textContent = headerPrefix + list.map(item => {
      if (isCorrected) {
        return `[${item.timestamp}] ${item.correctedSpeakerName.toUpperCase()} (${item.speakerRole.toUpperCase()}):\n${item.correctedText}`;
      } else {
        return `[${item.timestamp}] ${item.rawSpeakerName.toUpperCase()}:\n${item.rawText}`;
      }
    }).join('\n\n---\n\n');

    const blob = new Blob([textContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Ehsani_Court_Transcript_${isCorrected ? 'Sanitized_Stage1' : 'Raw_ASR'}.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Helper function to highlight corrected entities in HTML format
  const renderHighlightedText = (text: string, asrPatched: boolean) => {
    if (!asrPatched || !highlightASR) return <span>{text}</span>;

    // Define replacement map for visual highlights
    const matches = [
      { regex: /Ehsani/gi, replacement: '<span class="bg-blue-500/20 text-blue-300 font-semibold px-1 py-0.5 rounded border border-blue-500/30">Ehsani</span>' },
      { regex: /Pejhman/gi, replacement: '<span class="bg-indigo-500/20 text-indigo-300 font-semibold px-1 py-0.5 rounded border border-indigo-500/30">Pejhman</span>' },
      { regex: /PJ/g, replacement: '<span class="bg-blue-500/20 text-blue-300 font-semibold px-1 py-0.5 rounded border border-blue-500/30">PJ</span>' },
      { regex: /Beeson/gi, replacement: '<span class="bg-amber-500/20 text-amber-300 font-semibold px-1 py-0.5 rounded border border-amber-500/30">Beeson</span>' },
      { regex: /Kelly/gi, replacement: '<span class="bg-sky-500/20 text-sky-300 font-semibold px-1 py-0.5 rounded border border-sky-500/30">Kelly</span>' },
      { regex: /Keats/gi, replacement: '<span class="bg-purple-500/20 text-purple-300 font-semibold px-1 py-0.5 rounded border border-purple-500/30">Keats</span>' },
      { regex: /Davenport/gi, replacement: '<span class="bg-emerald-500/20 text-emerald-300 font-semibold px-1 py-0.5 rounded border border-emerald-500/30">Davenport</span>' },
      { regex: /contrary to what is alleged by the lawyers/gi, replacement: '<span class="bg-pink-500/20 text-pink-300 px-1 py-0.5 rounded border border-pink-500/30 italic">contrary to what is alleged by the lawyers [ASR FIXED]</span>' },
      { regex: /going to put myself/gi, replacement: '<span class="bg-pink-500/20 text-pink-300 px-1 py-0.5 rounded border border-pink-500/30 italic">going to put myself [ASR FIXED]</span>' },
      { regex: /the truth, the whole truth, and nothing but the truth, so help you God/gi, replacement: '<span class="bg-blue-500/20 text-blue-300 px-1 py-0.5 rounded border border-blue-500/30 font-semibold">the truth, the whole truth, and nothing but the truth, so help you God [OATH RESTORED]</span>' }
    ];

    let highlighted = text;
    matches.forEach(({ regex, replacement }) => {
      highlighted = highlighted.replace(regex, replacement);
    });

    return <span dangerouslySetInnerHTML={{ __html: highlighted }} />;
  };

  return (
    <div className="space-y-6">
      {/* Configuration Action Panel */}
      <div className="bg-zinc-900 p-4.5 rounded-2xl border border-zinc-805 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search transcript utterances..."
            value={searchQuery}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-xs font-mono text-zinc-200 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* View Mode Selectors */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-800">
            <button
              onClick={() => setViewMode('comparative')}
              className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all cursor-pointer ${
                viewMode === 'comparative' ? 'bg-blue-500/10 text-blue-400 font-bold border border-blue-500/25' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Side-by-Side (Diff)
            </button>
            <button
              onClick={() => setViewMode('corrected')}
              className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all cursor-pointer ${
                viewMode === 'corrected' ? 'bg-blue-500/10 text-blue-400 font-bold border border-blue-500/25' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Corrected Standard
            </button>
            <button
              onClick={() => setViewMode('raw')}
              className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all cursor-pointer ${
                viewMode === 'raw' ? 'bg-blue-500/10 text-blue-400 font-bold border border-blue-500/25' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Raw Out-Of-Box ASR
            </button>
          </div>

          {/* Toggle Highlights */}
          <button
            onClick={() => setHighlightASR(!highlightASR)}
            className="flex items-center space-x-2 text-xs font-mono text-zinc-400 hover:text-zinc-205 bg-zinc-950 border border-zinc-800 px-3 py-1.5 rounded-xl cursor-pointer"
          >
            {highlightASR ? <ToggleRight className="text-blue-400 w-5 h-5" /> : <ToggleLeft className="text-zinc-500 w-5 h-5" />}
            <span>Highlights</span>
          </button>
        </div>
      </div>

      {/* Primary Feature: Fast Transcript Downloads Area */}
      <div className="bg-gradient-to-r from-blue-950/25 to-zinc-900 border border-zinc-800/80 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <h3 className="text-xs uppercase font-mono font-bold tracking-wider text-blue-400 flex items-center gap-1.5">
            <Download className="w-4 h-4" />
            <span>Secure Transcript Exporters (.md / .txt)</span>
          </h3>
          <p className="text-xs text-zinc-400 leading-normal font-sans">
            Instantly download full active case recordings including correct spelling diarization and critical evidentiary flags.
          </p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto shrink-0">
          <button
            onClick={() => downloadTranscriptFile('corrected')}
            className="flex-1 sm:flex-initial bg-blue-600 hover:bg-blue-500 text-white font-mono font-bold text-xs uppercase px-4 py-2 rounded-xl transition cursor-pointer flex items-center justify-center space-x-2"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Get Sanitized Standard</span>
          </button>
          <button
            onClick={() => downloadTranscriptFile('raw')}
            className="flex-1 sm:flex-initial bg-transparent hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-mono text-xs uppercase px-4 py-2 rounded-xl transition cursor-pointer flex items-center justify-center space-x-2"
          >
            <Terminal className="w-3.5 h-3.5 text-zinc-500" />
            <span>Get Raw ASR</span>
          </button>
        </div>
      </div>

      {/* Main Transcript Board applying font selectors dynamically */}
      <div className={`space-y-4 ${fontSize} ${fontFamily}`}>
        {viewMode === 'comparative' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Raw Column */}
            <div className="space-y-4 bg-zinc-950 p-4.5 rounded-2xl border border-zinc-900 max-h-[550px] overflow-y-auto pr-2">
              <div className="sticky top-0 bg-zinc-950 pb-2 border-b border-zinc-900 z-10 flex justify-between items-center">
                <span className="text-xs uppercase font-mono font-bold tracking-wider text-red-400">
                  RAW ASR TRANSCRIPT (UNSANITIZED)
                </span>
                <span className="text-[10px] font-mono text-zinc-500">Matches: {filteredRaw.length}</span>
              </div>

              {filteredRaw.length === 0 ? (
                <div className="text-center py-20 text-zinc-500 font-mono text-xs">No matching raw utterances found.</div>
              ) : (
                filteredRaw.map((item) => (
                  <div key={item.id} className="p-3 bg-zinc-900/40 rounded-xl border border-zinc-900 hover:border-zinc-800 transition">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-mono font-bold text-zinc-400">{item.rawSpeakerName}</span>
                      <span className="text-[10px] font-mono text-zinc-500">{item.timestamp}</span>
                    </div>
                    <p className="leading-relaxed break-words text-zinc-400">{item.rawText}</p>
                  </div>
                ))
              )}
            </div>

            {/* Corrected Column */}
            <div className="space-y-4 bg-zinc-950 p-4.5 rounded-2xl border border-zinc-900 max-h-[550px] overflow-y-auto pr-2">
              <div className="sticky top-0 bg-zinc-950 pb-2 border-b border-zinc-900 z-10 flex justify-between items-center">
                <span className="text-xs uppercase font-mono font-bold tracking-wider text-blue-400">
                  STANDARD COMPLIANT TRANSCRIPT (SANITIZED)
                </span>
                <span className="text-[10px] font-mono text-zinc-500">Matches: {filteredCorrected.length}</span>
              </div>

              {filteredCorrected.length === 0 ? (
                <div className="text-center py-20 text-zinc-500 font-mono text-xs">No matching corrected utterances found.</div>
              ) : (
                filteredCorrected.map((item) => (
                  <div key={item.id} className="p-3 bg-zinc-900/80 rounded-xl border border-zinc-800 hover:border-zinc-700 transition">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-mono font-bold text-zinc-100">{item.correctedSpeakerName}</span>
                          <span className="bg-zinc-800 text-zinc-400 text-[9px] font-mono px-1.5 py-0.5 rounded uppercase tracking-wider font-semibold">
                            {item.speakerRole}
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-zinc-550">{item.timestamp}</span>
                    </div>
                    <p className="leading-relaxed text-zinc-200">{renderHighlightedText(item.correctedText, item.asrPatched)}</p>

                    {item.linguisticMarkers && item.linguisticMarkers.length > 0 && (
                      <div className="mt-2.5 pt-2 border-t border-zinc-800/80 flex flex-col space-y-1">
                        {item.linguisticMarkers.map((marker, mIdx) => (
                          <div key={mIdx} className="flex items-center space-x-1.5 text-[10px] font-mono">
                            <span className="bg-amber-400/10 text-amber-400 border border-amber-400/20 px-1 rounded text-[9px] font-semibold uppercase">
                              {marker.type}
                            </span>
                            <span className="text-zinc-450">"{marker.phrase}" &bull; {marker.explanation}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {viewMode === 'corrected' && (
          <div className="space-y-4 bg-zinc-950 p-6 rounded-2xl border border-zinc-900 max-h-[550px] overflow-y-auto">
            <div className="sticky top-0 bg-zinc-950 pb-3 border-b border-zinc-900 z-10 flex justify-between items-center mb-4">
              <span className="text-xs uppercase font-mono font-bold tracking-wider text-blue-400">
                Corrected Standard Legal Transcript Output (Clean)
              </span>
              <span className="text-[10px] font-mono text-zinc-400">Total Statements: {filteredCorrected.length}</span>
            </div>

            {filteredCorrected.length === 0 ? (
              <div className="text-center py-20 text-zinc-500 font-mono text-xs">No matching utterances found.</div>
            ) : (
              <div className="space-y-1 max-w-4xl mx-auto">
                {filteredCorrected.map((item) => (
                  <div key={item.id} className="py-3 border-b border-zinc-900/60 last:border-0 hover:bg-zinc-900/30 transition-all px-3 rounded-xl flex items-start space-x-4">
                    <span className="text-[10px] font-mono text-zinc-550 w-16 pt-1 shrink-0">{item.timestamp}</span>
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono font-bold text-zinc-200">{item.correctedSpeakerName}</span>
                        <span className="text-[9px] font-mono uppercase bg-zinc-800 text-zinc-455 px-1.5 py-0.5 rounded tracking-wider">
                          {item.speakerRole}
                        </span>
                      </div>
                      <p className="leading-relaxed text-zinc-300 font-light">
                        {renderHighlightedText(item.correctedText, item.asrPatched)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {viewMode === 'raw' && (
          <div className="space-y-4 bg-zinc-950 p-6 rounded-2xl border border-zinc-900 max-h-[550px] overflow-y-auto">
            <div className="sticky top-0 bg-zinc-950 pb-3 border-b border-zinc-900 z-10 flex justify-between items-center mb-4">
              <span className="text-xs uppercase font-mono font-bold tracking-wider text-red-400">
                Unprocessed Raw ASR Transcriptions (Containing Diarization & phonetic errors)
              </span>
              <span className="text-[10px] font-mono text-zinc-400 font-bold">Total Statements: {filteredRaw.length}</span>
            </div>

            {filteredRaw.length === 0 ? (
              <div className="text-center py-20 text-zinc-500 font-mono text-xs">No matching raw utterances found.</div>
            ) : (
              <div className="space-y-2 max-w-4xl mx-auto">
                {filteredRaw.map((item) => (
                  <div key={item.id} className="p-3 bg-zinc-900/20 rounded-xl border border-zinc-900 hover:border-zinc-805 transition">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-mono font-semibold text-red-405">{item.rawSpeakerName}</span>
                      <span className="text-[10px] font-mono text-zinc-550">{item.timestamp}</span>
                    </div>
                    <p className="leading-relaxed text-zinc-400 break-words">{item.rawText}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
