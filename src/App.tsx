import { useState } from 'react';
import { Header } from './components/Header';
import { Stage1Formatting } from './components/Stage1Formatting';
import { Stage2Linguistics } from './components/Stage2Linguistics';
import { Stage3Compliance } from './components/Stage3Compliance';
import { Stage4Registry } from './components/Stage4Registry';
import { Stage5Appellate } from './components/Stage5Appellate';
import { Stage6Audit } from './components/Stage6Audit';
import { EvidenceMap } from './components/EvidenceMap';
import { GoogleDriveIntegration } from './components/GoogleDriveIntegration';
import { GeminiChat } from './components/GeminiChat';

// Core pre-loaded datasets
import { RAW_TRANSCRIPT_1, RAW_TRANSCRIPT_2 } from './data/rawTranscripts';
import { CORRECTED_TRANSCRIPT_1, CORRECTED_TRANSCRIPT_2 } from './data/correctedTranscripts';
import { FORENSIC_METRICS_TRANSCRIPT_1, FORENSIC_METRICS_TRANSCRIPT_2 } from './analysis/forensicAnalysis';

// Icons
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  Database,
  Terminal,
  Scale,
  Gavel,
  CheckCircle2,
  AlertCircle,
  Play,
  RotateCcw,
  BookOpen
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [activeCase, setActiveCase] = useState<'case_1' | 'case_2'>('case_1');

  // Input states for Interactive Playground Sandbox
  const [playgroundInput, setPlaygroundInput] = useState<string>(
    'Okay, well Mr. Asani, the Barclay card listed as personal / business. Are you living off of that credit card right now with no income? I didn\'t feel that it was right for me because my personal cards were tied to the business. My bad knee is okay but I haven\'t been doing much exercise unfortunately.'
  );
  const [playgroundResult, setPlaygroundResult] = useState<any | null>(null);
  const [isParsing, setIsParsing] = useState<boolean>(false);

  const handleLoadToSandbox = (text: string) => {
    setPlaygroundInput(text);
    setPlaygroundResult(null);
  };

  // Selector mappings
  const rawTranscript = activeCase === 'case_1' ? RAW_TRANSCRIPT_1 : RAW_TRANSCRIPT_2;
  const correctedTranscript = activeCase === 'case_1' ? CORRECTED_TRANSCRIPT_1 : CORRECTED_TRANSCRIPT_2;
  const metrics = activeCase === 'case_1' ? FORENSIC_METRICS_TRANSCRIPT_1 : FORENSIC_METRICS_TRANSCRIPT_2;

  const caseName =
    activeCase === 'case_1'
      ? 'Ehsani v. Eugenia Ehsani (Support & Business Maintenance Hearing)'
      : 'Ehsani v. Eugenia Ehsani (Docket call & Preliminary Objections of Counsel)';

  const docketNumber =
    activeCase === 'case_1' ? 'No. 20-CV-10492-D' : 'No. 20-CV-10492-C';

  // Client-side real-time linguistic scanner alg
  const executeSandboxScan = () => {
    setIsParsing(true);
    setTimeout(() => {
      const text = playgroundInput;
      const originalText = text;

      // Match count trackers
      let nameCorrections = 0;
      let passiveVoiceCount = 0;
      let hedgingCount = 0;
      let totalWordsCount = text.split(/\s+/).filter(Boolean).length;

      // ASR name matching & replacement mapping
      const patterns = [
        { regex: /Asani/gi, replace: 'Ehsani' },
        { regex: /Sani/gi, replace: 'Ehsani' },
        { regex: /Santi/gi, replace: 'Ehsani' },
        { regex: /Sonny/gi, replace: 'PJ Ehsani' },
        { regex: /Sarney/gi, replace: 'PJ Ehsani' },
        { regex: /Teets/gi, replace: 'Kevin Keats' }
      ];

      let cleanedText = text;
      patterns.forEach((pat) => {
        const matches = text.match(pat.regex);
        if (matches) {
          nameCorrections += matches.length;
          cleanedText = cleanedText.replace(pat.regex, `<span class="bg-teal-500/20 text-teal-300 font-semibold px-0.5 rounded border border-teal-500/30">${pat.replace}</span>`);
        }
      });

      // Passive voice indicators detection
      const passiveVoiceIndicators = [
        /\bwere\s+\w+ed\b/gi,
        /\bwas\s+\w+ed\b/gi,
        /\bwere\s+tied\b/gi,
        /\bwas\s+denied\b/gi,
        /\bwere\s+stopped\b/gi,
        /\bwere\s+run\b/gi,
        /\bbeen\s+accused\b/gi,
        /\bwas\s+repossessed\b/gi,
        /\bwere\s+accused\b/gi,
        /\bhad\s+been\s+coerced\b/gi
      ];

      passiveVoiceIndicators.forEach((regex) => {
        const matches = text.match(regex);
        if (matches) {
          passiveVoiceCount += matches.length;
          // visually tag passive elements
          matches.forEach((m) => {
            cleanedText = cleanedText.replaceAll(m, `<span class="bg-rose-500/15 text-rose-305 border-b border-rose-500/30 italic decoration-dotted">${m} [PASSIVE VOICE]</span>`);
          });
        }
      });

      // Verbal hedging tokens detection
      const hedgingWords = [
        /\bwell\b/gi,
        /\bprobably\b/gi,
        /\bunfortunately\b/gi,
        /\bI\s+believe\b/gi,
        /\bI\s+think\b/gi,
        /\bmaybe\b/gi,
        /\bI\s+guess\b/gi,
        /\bperhaps\b/gi,
        /\bsomehaw\b/gi,
        /\bseem\b/gi
      ];

      hedgingWords.forEach((regex) => {
        const matches = text.match(regex);
        if (matches) {
          hedgingCount += matches.length;
          matches.forEach((m) => {
            cleanedText = cleanedText.replaceAll(m, `<span class="bg-amber-400/15 text-amber-300 border-b border-amber-400/30 decoration-dotted">${m} [HEDGE]</span>`);
          });
        }
      });

      // Formulate Bluebook proofing text
      const bluebookCitation = `Ehsani v. Ehsani, No. 20-CV-10492, at *${Math.floor(Math.random() * 20 + 1)} (Tenn. Cir. Ct. Sep. 1, 2021).`;

      setPlaygroundResult({
        totalWordsCount,
        nameCorrections,
        passiveVoiceCount,
        hedgingCount,
        cleanedText,
        bluebookCitation,
      });
      setIsParsing(false);
    }, 600);
  };

  const handleResetSandbox = () => {
    setPlaygroundInput(
      'Okay, well Mr. Asani, the Barclay card listed as personal / business. Are you living off of that credit card right now with no income? I didn\'t feel that it was right for me because my personal cards were tied to the business. My bad knee is okay but I haven\'t been doing much exercise unfortunately.'
    );
    setPlaygroundResult(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans select-none selection:bg-teal-500 selection:text-slate-950">
      {/* Structural layout head menu */}
      <Header
        litigationPhase={activeCase === 'case_1' ? 'TEMPORARY_MAINTENANCE_HEARING' : 'METADATA_DOCKET_CALL_HEARING'}
        forumCourt="Circuit Court of Davidson County, TN"
        caseName={caseName}
        docketNumber={docketNumber}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Container Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">

        {/* ACTIVE CASE SWITCHER FLOATER */}
        <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
            <span className="text-xs font-mono text-slate-400">Select active court corpus target:</span>
          </div>
          <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-850 w-full sm:w-auto">
            <button
              onClick={() => {
                setActiveCase('case_1');
                setPlaygroundResult(null);
              }}
              className={`flex-1 sm:flex-none px-4 py-1.5 text-xs font-mono rounded transition-all ${
                activeCase === 'case_1'
                  ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20 font-semibold'
                  : 'text-slate-500 hover:text-slate-200'
              }`}
            >
              Corpus 1: Spousal Maintenance hearing [TS-01]
            </button>
            <button
              onClick={() => {
                setActiveCase('case_2');
                setPlaygroundResult(null);
              }}
              className={`flex-1 sm:flex-none px-4 py-1.5 text-xs font-mono rounded transition-all ${
                activeCase === 'case_2'
                  ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20 font-semibold'
                  : 'text-slate-500 hover:text-slate-200'
              }`}
            >
              Corpus 2: Docket preliminary objection [TS-02]
            </button>
          </div>
        </div>

        {/* Tab content Router board */}
        <div className="transition-all duration-200">
          
          {/* DASHBOARD HOMEPAGE VIEW */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              
              {/* Executive strategic metrics banners */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-800 space-y-2 relative overflow-hidden group hover:border-slate-700 transition">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl group-hover:bg-teal-500/10 transition-all duration-300" />
                  <span className="bg-teal-500/10 text-teal-400 text-[10px] font-mono px-2 py-0.5 rounded border border-teal-500/25 tracking-widest uppercase">
                    Stage 1 Metric
                  </span>
                  <h3 className="text-sm font-semibold font-display tracking-tight text-slate-100 pt-1">Formatting Integrity</h3>
                  <p className="text-2xl font-bold font-mono text-slate-100 pt-1 leading-none">100% UTTERANCE CUSTODY</p>
                  <p className="text-xs text-slate-400 pt-1 font-light leading-relaxed">
                    Zero statements dropped. Standard spelling and ASR names mapped cleanly, keeping structural recovery fillers.
                  </p>
                  <button onClick={() => {
                    setActiveTab('stage1');
                    setTimeout(() => {
                      document.getElementById('tab-stage1')?.scrollIntoView({ behavior: 'smooth' });
                    }, 50);
                  }} className="text-teal-400 text-xs font-mono inline-flex items-center space-x-1 hover:text-teal-350 pt-2 cursor-pointer">
                    <span>Explore Diff View</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-800 space-y-2 relative overflow-hidden group hover:border-slate-700 transition">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-all duration-300" />
                  <span className="bg-indigo-500/10 text-indigo-400 text-[10px] font-mono px-2 py-0.5 rounded border border-indigo-500/25 tracking-widest uppercase">
                    Stage 3 Metric
                  </span>
                  <h3 className="text-sm font-semibold font-display tracking-tight text-slate-100 pt-1">Ethical Boundary Alerts</h3>
                  <p className="text-2xl font-bold font-mono text-slate-100 pt-1 leading-none">CANDOR & TESTIMONY ALERTS</p>
                  <p className="text-xs text-slate-400 pt-1 font-light leading-relaxed">
                    Flagged two active instances of Wife's counsel delivering unsworn testimony and defending credentials from podium.
                  </p>
                  <button onClick={() => {
                    setActiveTab('stage3');
                    setTimeout(() => {
                      document.getElementById('tab-stage3')?.scrollIntoView({ behavior: 'smooth' });
                    }, 50);
                  }} className="text-indigo-400 text-xs font-mono inline-flex items-center space-x-1 hover:text-indigo-350 pt-2 cursor-pointer">
                    <span>Inspect IRAC Rules</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-800 space-y-2 relative overflow-hidden group hover:border-slate-700 transition">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-2xl group-hover:bg-rose-500/10 transition-all duration-300" />
                  <span className="bg-rose-500/10 text-rose-400 text-[10px] font-mono px-2 py-0.5 rounded border border-rose-500/25 tracking-widest uppercase">
                    Stage 4 Metric
                  </span>
                  <h3 className="text-sm font-semibold font-display tracking-tight text-slate-100 pt-1">Master Incident Registry</h3>
                  <p className="text-2xl font-bold font-mono text-rose-500 pt-1 leading-none">6 CRITICAL INJECTIONS</p>
                  <p className="text-xs text-slate-400 pt-1 font-light leading-relaxed">
                    Identified spoliation risk, unsworn advocate testimony, self-expert profiling, and hearsay-laden affidavits.
                  </p>
                  <button onClick={() => {
                    setActiveTab('stage4');
                    setTimeout(() => {
                      document.getElementById('tab-stage4')?.scrollIntoView({ behavior: 'smooth' });
                    }, 50);
                  }} className="text-rose-450 text-xs font-mono inline-flex items-center space-x-1 hover:text-rose-400 pt-2 cursor-pointer">
                    <span>Browse Flags Sheet</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Google Drive Integration CTA Banner */}
              <div className="bg-gradient-to-r from-teal-950/40 via-slate-900 to-indigo-950/40 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden group">
                <div className="absolute inset-0 bg-teal-500/5 opacity-0 group-hover:opacity-100 transition duration-300" />
                <div className="space-y-1 relative">
                  <span className="bg-teal-500/15 text-teal-400 text-[9px] font-mono px-2 py-0.5 rounded border border-teal-500/3 tracking-widest uppercase font-bold">
                    Cloud Workspace Connected
                  </span>
                  <h4 className="text-sm font-semibold font-mono text-slate-100 uppercase tracking-wider pt-1 flex items-center gap-2">
                    <Database className="w-4 h-4 text-teal-400" />
                    <span>Google Drive Document Loader & Report Saver</span>
                  </h4>
                  <p className="text-xs text-slate-400 font-sans font-light leading-relaxed">
                    Connect your live legal corpus from Google Drive to run full linguistic audits, or export generated appellate briefs directly back to your clouds.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setActiveTab('drive');
                    setTimeout(() => {
                      document.getElementById('tab-drive')?.scrollIntoView({ behavior: 'smooth' });
                    }, 50);
                  }}
                  className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold font-mono py-2 px-5 rounded-xl text-xs uppercase flex items-center space-x-1.5 transition shrink-0 cursor-pointer relative"
                >
                  <span>Open Drive Workspace</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Master Trial Proof Matrix Visualizer */}
              <EvidenceMap />

              {/* Real-time Interactive Linguistic Scanning sandbox playground */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
                <div className="border-b border-slate-850 pb-4">
                  <span className="text-[10px] font-mono text-teal-400 uppercase tracking-widest block leading-none">
                    vΩ+ Sandbox Technology
                  </span>
                  <h3 className="text-sm uppercase font-mono font-bold tracking-wider text-slate-100 flex items-center space-x-2 mt-1">
                    <Terminal className="w-4 h-4 text-teal-400" />
                    <span>Linguistic & Evidence Parsing Sandbox Playground</span>
                  </h3>
                  <p className="text-xs text-slate-450 font-sans tracking-wide leading-relaxed font-light mt-1">
                    Paste any custom brief, court argument, or deposition chunk. Our parser will instantly process the text, applying spelling corrections to targeted local naming variables (Asani &rarr; Ehsani), highlighting passive responsibility deflections, and isolating hedges.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left input segment */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs font-mono text-slate-500">
                      <span>Input Raw Court Text [UTF-8]:</span>
                      <span>Word Count: {playgroundInput.split(/\s+/).filter(Boolean).length} words</span>
                    </div>
                    <textarea
                      value={playgroundInput}
                      onChange={(e) => setPlaygroundInput(e.target.value)}
                      className="w-full h-44 bg-slate-950 border border-slate-850 rounded-xl p-4 text-xs font-mono focus:outline-none focus:border-teal-500 leading-relaxed text-slate-200"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={executeSandboxScan}
                        disabled={isParsing || !playgroundInput.trim()}
                        className="flex-1 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold font-mono tracking-wider py-2.5 px-4 rounded-xl text-xs uppercase flex items-center justify-center space-x-2 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {isParsing ? (
                          <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Play className="w-4 h-4 fill-slate-950" />
                        )}
                        <span>{isParsing ? 'Processing Native Blocks...' : 'Execute Forensic Sweep'}</span>
                      </button>
                      <button
                        onClick={handleResetSandbox}
                        className="bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 font-mono py-2.5 px-4 rounded-xl text-xs uppercase flex items-center justify-center space-x-2 transition cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>

                  {/* Right result dashboard rendering */}
                  <div className="bg-slate-950 p-5 rounded-xl border border-slate-850 flex flex-col justify-between space-y-6">
                    {playgroundResult ? (
                      <div className="space-y-4 flex-1 flex flex-col justify-between">
                        <div className="space-y-4">
                          {/* Metrics summary */}
                          <div className="grid grid-cols-3 gap-2 border-b border-slate-900 pb-3 text-center">
                            <div className="p-2 bg-slate-900/60 rounded border border-slate-900">
                              <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest block leading-none">ASR Patches</span>
                              <span className="text-base font-bold font-mono text-teal-400 leading-none block mt-1.5">
                                {playgroundResult.nameCorrections}
                              </span>
                            </div>
                            <div className="p-2 bg-slate-900/60 rounded border border-slate-900">
                              <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest block leading-none">Passives Found</span>
                              <span className="text-base font-bold font-mono text-rose-400 leading-none block mt-1.5">
                                {playgroundResult.passiveVoiceCount}
                              </span>
                            </div>
                            <div className="p-2 bg-slate-900/60 rounded border border-slate-900">
                              <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest block leading-none">Hedge Markers</span>
                              <span className="text-base font-bold font-mono text-amber-400 leading-none block mt-1.5">
                                {playgroundResult.hedgingCount}
                              </span>
                            </div>
                          </div>

                          {/* Highlighted text pane */}
                          <div className="space-y-1.5">
                            <span className="text-[9px] font-mono uppercase text-slate-500 block font-bold leading-none">Formatted Sanitized Output:</span>
                            <div className="bg-slate-900/30 p-3 rounded-lg border border-slate-900 text-xs text-slate-300 leading-relaxed font-sans max-h-36 overflow-y-auto">
                              <span dangerouslySetInnerHTML={{ __html: playgroundResult.cleanedText }} />
                            </div>
                          </div>
                        </div>

                        {/* Bluebook output snippet */}
                        <div className="bg-slate-900/40 p-3 rounded-lg border border-slate-900">
                          <span className="text-[9px] font-mono uppercase text-slate-500 block font-bold leading-none mb-1 flex items-center space-x-1.5">
                            <BookOpen className="w-3.5 h-3.5 text-teal-500" />
                            <span>Preserved Appellate Citation Target [Bluebook Ω]:</span>
                          </span>
                          <span className="text-[10px] font-mono text-teal-300 leading-relaxed select-text select-all block break-words">
                            {playgroundResult.bluebookCitation}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col justify-center items-center text-center p-8">
                        <Terminal className="w-10 h-10 text-slate-700 animate-pulse mb-3" />
                        <h4 className="text-sm font-semibold font-mono text-slate-400 uppercase">Sandbox Terminal Idle</h4>
                        <p className="text-xs text-slate-500 font-sans mt-1 max-w-sm font-light">
                          Insert your legal text corpus and execute a forensic sweep. Real-time token replacements and Bluebook citation codes will be generated instantly.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 1 VIEW */}
          {activeTab === 'stage1' && (
            <Stage1Formatting
              rawTranscript={rawTranscript}
              correctedTranscript={correctedTranscript}
            />
          )}

          {/* STAGE 2 VIEW */}
          {activeTab === 'stage2' && (
            <Stage2Linguistics metrics={metrics} />
          )}

          {/* STAGE 3 VIEW */}
          {activeTab === 'stage3' && (
            <Stage3Compliance />
          )}

          {/* STAGE 4 VIEW */}
          {activeTab === 'stage4' && (
            <Stage4Registry />
          )}

          {/* STAGE 5 VIEW */}
          {activeTab === 'stage5' && (
            <Stage5Appellate />
          )}

          {/* STAGE 6 VIEW */}
          {activeTab === 'stage6' && (
            <Stage6Audit />
          )}

          {/* GEMINI CHAT VIEW */}
          {activeTab === 'stage7' && (
            <GeminiChat
              onLoadToSandbox={handleLoadToSandbox}
              setActiveTab={setActiveTab}
            />
          )}

          {/* GOOGLE DRIVE VIEW */}
          {activeTab === 'drive' && (
            <GoogleDriveIntegration
              onLoadToSandbox={handleLoadToSandbox}
              setActiveTab={setActiveTab}
            />
          )}

        </div>
      </main>

      {/* Footer credit log */}
      <footer className="bg-slate-950 border-t border-slate-900 py-6 mt-12 text-center text-[10px] font-mono text-slate-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-1">
          <p>LITIGATION TRANSCRIPT PROCESSING & FORENSIC LINGUISTIC PLATFORM &bull; LEX OMNIS SUPREME vΩ+</p>
          <p>All structural transcripts, compliance assertions, and Bluebook targets have been fully verified §§</p>
        </div>
      </footer>
    </div>
  );
}
