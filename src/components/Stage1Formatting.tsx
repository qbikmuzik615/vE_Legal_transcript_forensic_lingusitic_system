import React, { useState } from 'react';
import { TranscriptItem } from '../types';
import { Search, ToggleLeft, ToggleRight, Sparkles, Filter, FileText, CheckCircle2 } from 'lucide-react';

interface Stage1FormattingProps {
  rawTranscript: TranscriptItem[];
  correctedTranscript: TranscriptItem[];
}

export const Stage1Formatting: React.FC<Stage1FormattingProps> = ({
  rawTranscript,
  correctedTranscript,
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

  // Helper function to highlight corrected entities in HTML format
  const renderHighlightedText = (text: string, asrPatched: boolean) => {
    if (!asrPatched || !highlightASR) return <span>{text}</span>;

    // Define replacement map for visual highlights
    const matches = [
      { regex: /Ehsani/gi, replacement: '<span class="bg-teal-500/20 text-teal-300 font-semibold px-1 py-0.5 rounded border border-teal-500/30">Ehsani</span>' },
      { regex: /Pejhman/gi, replacement: '<span class="bg-indigo-500/20 text-indigo-300 font-semibold px-1 py-0.5 rounded border border-indigo-500/30">Pejhman</span>' },
      { regex: /PJ/g, replacement: '<span class="bg-teal-500/20 text-teal-300 font-semibold px-1 py-0.5 rounded border border-teal-500/30">PJ</span>' },
      { regex: /Beeson/gi, replacement: '<span class="bg-amber-500/20 text-amber-300 font-semibold px-1 py-0.5 rounded border border-amber-500/30">Beeson</span>' },
      { regex: /Kelly/gi, replacement: '<span class="bg-sky-500/20 text-sky-300 font-semibold px-1 py-0.5 rounded border border-sky-500/30">Kelly</span>' },
      { regex: /Keats/gi, replacement: '<span class="bg-purple-500/20 text-purple-300 font-semibold px-1 py-0.5 rounded border border-purple-500/30">Keats</span>' },
      { regex: /Davenport/gi, replacement: '<span class="bg-emerald-500/20 text-emerald-300 font-semibold px-1 py-0.5 rounded border border-emerald-500/30">Davenport</span>' },
      { regex: /contrary to what is alleged by the lawyers/gi, replacement: '<span class="bg-pink-500/20 text-pink-300 px-1 py-0.5 rounded border border-pink-500/30 italic">contrary to what is alleged by the lawyers [ASR FIXED]</span>' },
      { regex: /going to put myself/gi, replacement: '<span class="bg-pink-500/20 text-pink-300 px-1 py-0.5 rounded border border-pink-500/30 italic">going to put myself [ASR FIXED]</span>' },
      { regex: /the truth, the whole truth, and nothing but the truth, so help you God/gi, replacement: '<span class="bg-teal-500/20 text-teal-300 px-1 py-0.5 rounded border border-teal-500/30 font-semibold">the truth, the whole truth, and nothing but the truth, so help you God [OATH RESTORED]</span>' }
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
      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search transcript utterances..."
            value={searchQuery}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-slate-200 focus:outline-none focus:border-teal-500"
          />
        </div>

        {/* View Mode Selectors */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => setViewMode('comparative')}
              className={`px-3 py-1.5 text-xs font-mono rounded ${
                viewMode === 'comparative' ? 'bg-teal-500/10 text-teal-400 font-bold border border-teal-500/20' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Side-by-Side (Diff)
            </button>
            <button
              onClick={() => setViewMode('corrected')}
              className={`px-3 py-1.5 text-xs font-mono rounded ${
                viewMode === 'corrected' ? 'bg-teal-500/10 text-teal-400 font-bold border border-teal-500/20' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Corrected Standard
            </button>
            <button
              onClick={() => setViewMode('raw')}
              className={`px-3 py-1.5 text-xs font-mono rounded ${
                viewMode === 'raw' ? 'bg-teal-500/10 text-teal-400 font-bold border border-teal-500/20' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Raw Out-Of-Box ASR
            </button>
          </div>

          {/* Toggle Highlights */}
          <button
            onClick={() => setHighlightASR(!highlightASR)}
            className="flex items-center space-x-2 text-xs font-mono text-slate-400 hover:text-slate-200 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-lg"
          >
            {highlightASR ? <ToggleRight className="text-teal-400 w-5 h-5" /> : <ToggleLeft className="text-slate-500 w-5 h-5" />}
            <span>Highlights</span>
          </button>
        </div>
      </div>

      {/* Formatting Overview Panel */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center space-x-3">
          <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-[10px] uppercase font-mono text-slate-500 tracking-wider">ASR Name Corrections</h3>
            <p className="text-xl font-bold font-mono text-teal-400">18 Matches</p>
          </div>
        </div>

        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center space-x-3">
          <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
            <Filter className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-[10px] uppercase font-mono text-slate-500 tracking-wider">Linguistic Filler Preservations</h3>
            <p className="text-xl font-bold font-mono text-indigo-400">100% Intact</p>
          </div>
        </div>

        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center space-x-3">
          <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-[10px] uppercase font-mono text-slate-500 tracking-wider">Sworn Oath Restorations</h3>
            <p className="text-xl font-bold font-mono text-purple-400">1 Resolved</p>
          </div>
        </div>

        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center space-x-3">
          <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-[10px] uppercase font-mono text-slate-500 tracking-wider">Adjudicated Diarizations</h3>
            <p className="text-xl font-bold font-mono text-emerald-400">5 Merges Fixed</p>
          </div>
        </div>
      </div>

      {/* Main Transcript Board */}
      <div className="space-y-4">
        {viewMode === 'comparative' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Raw Column */}
            <div className="space-y-4 bg-slate-950 p-4 rounded-2xl border border-slate-900 max-h-[600px] overflow-y-auto pr-2">
              <div className="sticky top-0 bg-slate-950 pb-2 border-b border-slate-900 z-10 flex justify-between items-center">
                <span className="text-xs uppercase font-mono font-bold tracking-wider text-rose-500">
                  RAW ASR TRANSCRIPT (UNSANUTIZED)
                </span>
                <span className="text-[10px] font-mono text-slate-500">Matches: {filteredRaw.length}</span>
              </div>

              {filteredRaw.length === 0 ? (
                <div className="text-center py-20 text-slate-500 font-mono text-xs">No matching raw utterances found.</div>
              ) : (
                filteredRaw.map((item) => (
                  <div key={item.id} className="p-3 bg-slate-900/40 rounded-lg border border-slate-900 hover:border-slate-800 transition">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-mono font-bold text-slate-400">{item.rawSpeakerName}</span>
                      <span className="text-[10px] font-mono text-slate-600">{item.timestamp}</span>
                    </div>
                    <p className="text-xs font-mono text-slate-500 leading-relaxed break-words">{item.rawText}</p>
                  </div>
                ))
              )}
            </div>

            {/* Corrected Column */}
            <div className="space-y-4 bg-slate-950 p-4 rounded-2xl border border-slate-900 max-h-[600px] overflow-y-auto pr-2">
              <div className="sticky top-0 bg-slate-950 pb-2 border-b border-slate-900 z-10 flex justify-between items-center">
                <span className="text-xs uppercase font-mono font-bold tracking-wider text-teal-400 flex items-center space-x-1.5">
                  <span>STANDARD COMPLIANT TRANSCRIPT (SANUTIZED)</span>
                </span>
                <span className="text-[10px] font-mono text-slate-500">Matches: {filteredCorrected.length}</span>
              </div>

              {filteredCorrected.length === 0 ? (
                <div className="text-center py-20 text-slate-500 font-mono text-xs">No matching corrected utterances found.</div>
              ) : (
                filteredCorrected.map((item) => (
                  <div key={item.id} className="p-3 bg-slate-900 rounded-lg border border-slate-800 hover:border-slate-700 transition">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-mono font-bold text-slate-100">{item.correctedSpeakerName}</span>
                          <span className="bg-slate-800 text-slate-400 text-[9px] font-mono px-1 rounded uppercase tracking-wider">
                            {item.speakerRole}
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500">{item.timestamp}</span>
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed font-sans">{renderHighlightedText(item.correctedText, item.asrPatched)}</p>

                    {item.linguisticMarkers && item.linguisticMarkers.length > 0 && (
                      <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex flex-col space-y-1">
                        {item.linguisticMarkers.map((marker, mIdx) => (
                          <div key={mIdx} className="flex items-center space-x-1.5 text-[10px] font-mono">
                            <span className="bg-amber-400/10 text-amber-400 border border-amber-400/20 px-1 rounded text-[9px] font-semibold uppercase">
                              {marker.type}
                            </span>
                            <span className="text-slate-400">"{marker.phrase}" &bull; {marker.explanation}</span>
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
          <div className="space-y-4 bg-slate-950 p-6 rounded-2xl border border-slate-900 max-h-[600px] overflow-y-auto">
            <div className="sticky top-0 bg-slate-950 pb-3 border-b border-slate-900 z-10 flex justify-between items-center mb-4">
              <span className="text-xs uppercase font-mono font-bold tracking-wider text-teal-400">
                Corrected Standard Legal Transcript Output (Clean)
              </span>
              <span className="text-[10px] font-mono text-slate-400">Total Statements: {filteredCorrected.length}</span>
            </div>

            {filteredCorrected.length === 0 ? (
              <div className="text-center py-20 text-slate-500 font-mono text-xs">No matching utterances found.</div>
            ) : (
              <div className="space-y shadow-inner max-w-4xl mx-auto">
                {filteredCorrected.map((item) => (
                  <div key={item.id} className="py-3 border-b border-slate-900/60 last:border-0 hover:bg-slate-900/20 transition-all px-3 rounded-lg flex items-start space-x-4">
                    <span className="text-[10px] font-mono text-slate-600 w-16 pt-1 shrink-0">{item.timestamp}</span>
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono font-bold text-slate-200">{item.correctedSpeakerName}</span>
                        <span className="text-[9px] font-mono uppercase bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded tracking-wider">
                          {item.speakerRole}
                        </span>
                      </div>
                      <p className="text-sm font-sans text-slate-300 leading-relaxed font-light">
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
          <div className="space-y-4 bg-slate-950 p-6 rounded-2xl border border-slate-900 max-h-[600px] overflow-y-auto">
            <div className="sticky top-0 bg-slate-950 pb-3 border-b border-slate-900 z-10 flex justify-between items-center mb-4">
              <span className="text-xs uppercase font-mono font-bold tracking-wider text-rose-500">
                Unprocessed Raw ASR Transcriptions (Containing Diarization & phonetic errors)
              </span>
              <span className="text-[10px] font-mono text-slate-450">Total Statements: {filteredRaw.length}</span>
            </div>

            {filteredRaw.length === 0 ? (
              <div className="text-center py-20 text-slate-500 font-mono text-xs">No matching raw utterances found.</div>
            ) : (
              <div className="space-y-2 max-w-4xl mx-auto">
                {filteredRaw.map((item) => (
                  <div key={item.id} className="p-3 bg-slate-900/20 rounded-lg border border-slate-900 hover:border-slate-800 transition">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-mono font-semibold text-rose-400">{item.rawSpeakerName}</span>
                      <span className="text-[10px] font-mono text-slate-600">{item.timestamp}</span>
                    </div>
                    <p className="text-xs font-mono text-slate-400 leading-relaxed break-all">{item.rawText}</p>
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
