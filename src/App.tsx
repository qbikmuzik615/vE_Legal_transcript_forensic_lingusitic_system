import { useState, useRef, useEffect } from 'react';
import { 
  Compass, 
  Scale, 
  ShieldAlert, 
  TrendingUp, 
  ShieldCheck, 
  Brain, 
  Download, 
  Clock, 
  FileText, 
  User, 
  Sparkles, 
  Search, 
  ChevronRight, 
  ArrowLeft, 
  ArrowRight, 
  Eye, 
  AlertTriangle,
  Flame,
  Scale as LawIcon,
  HelpCircle,
  Undo2,
  Lock,
  Printer,
  ChevronDown
} from 'lucide-react';

// Predefined Data Imports
import { RAW_TRANSCRIPT_1, RAW_TRANSCRIPT_2 } from './data/rawTranscripts';
import { CORRECTED_TRANSCRIPT_1, CORRECTED_TRANSCRIPT_2 } from './data/correctedTranscripts';
import { FORENSIC_METRICS_TRANSCRIPT_1, FORENSIC_METRICS_TRANSCRIPT_2, SPEAKER_PROFILES, LINGUISTIC_MARKERS_CATALOGUE } from './analysis/forensicAnalysis';
import { IRAC_ANALYSES } from './analysis/legalAssessment';
import { MASTER_ISSUE_REGISTRY } from './analysis/issueRegistry';
import { RISK_MATRIX_DATA, STRATEGIC_PERSPECTIVES, AUDIT_CHECK_LIST } from './analysis/appellateReport';

// Chat Component Import
import { GeminiChat } from './components/GeminiChat';

const STAGES = [
  { id: 'stage1', number: 1, label: "Diarization Correction", subtitle: "Formatting & Diff" },
  { id: 'stage2', number: 2, label: "Syntactic Verbatim Scan", subtitle: "Linguistic Filler & Hedges" },
  { id: 'stage3', number: 3, label: "Ethical compliance", subtitle: "Advocate-Witness Boundaries" },
  { id: 'stage4', number: 4, label: "Master Issue Registry", subtitle: "Spoliation & Fact Gaps" },
  { id: 'stage5', number: 5, label: "Appellate Briefing", subtitle: "Citations & Statutory Proof" },
  { id: 'stage6', number: 6, label: "Integrity Audit Certification", subtitle: "Notary Seal & Records Sanity" }
];

export default function App() {
  // Global Workspace States
  const [activeTab, setActiveTab] = useState<string>('stage1');
  const [activeCase, setActiveCase] = useState<string>('TS-01');
  const [fontSize, setFontSize] = useState<'text-xs' | 'text-sm' | 'text-base' | 'text-lg'>('text-sm');
  const [fontFamily, setFontFamily] = useState<'font-sans' | 'font-serif' | 'font-mono'>('font-sans');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Sidebar states
  const [isSidebarExpanded, setIsSidebarExpanded] = useState<boolean>(true);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);

  // Stage Specific States (retained and unified from components)
  const [selectedSpeaker, setSelectedSpeaker] = useState<string>('ALL');
  const [activeMarkerFilter, setActiveMarkerFilter] = useState<string>('ALL');
  const [activeIrac, setActiveIrac] = useState<string>('IRAC_001');
  const [selectedIssueCategory, setSelectedIssueCategory] = useState<string>('ALL');
  const [selectedIssueSeverity, setSelectedIssueSeverity] = useState<string>('ALL');
  const [expandedIssue, setExpandedIssue] = useState<string | null>('ISS_001');
  const [activePersona, setActivePersona] = useState<string>('OPPOSING_COUNSEL');
  const [auditChecklist, setAuditChecklist] = useState(
    AUDIT_CHECK_LIST.map(item => ({ ...item, status: 'COMPLIANT' as 'COMPLIANT' | 'PARTIAL' | 'NON_COMPLIANT' }))
  );
  const [notaryCertified, setNotaryCertified] = useState<boolean>(false);
  const [certifierName, setCertifierName] = useState<string>('Davidson County Circuit Clerk Officer');

  // Load correct datasets based on Active Case File Selection
  const rawTranscript = activeCase === 'TS-01' ? RAW_TRANSCRIPT_1 : RAW_TRANSCRIPT_2;
  const correctedTranscript = activeCase === 'TS-01' ? CORRECTED_TRANSCRIPT_1 : CORRECTED_TRANSCRIPT_2;
  const forensicMetrics = activeCase === 'TS-01' ? FORENSIC_METRICS_TRANSCRIPT_1 : FORENSIC_METRICS_TRANSCRIPT_2;

  // Search filter
  const filterItems = (items: typeof correctedTranscript) => {
    if (!searchQuery) return items;
    return items.filter(
      item =>
        item.correctedText.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.rawText.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.correctedSpeakerName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const filteredTranscript = filterItems(correctedTranscript);

  // Direct downstream navigation
  const handleNextStage = () => {
    const currentIndex = STAGES.findIndex(s => s.id === activeTab);
    if (currentIndex < STAGES.length - 1) {
      setActiveTab(STAGES[currentIndex + 1].id);
    }
  };

  const handlePrevStage = () => {
    const currentIndex = STAGES.findIndex(s => s.id === activeTab);
    if (currentIndex > 0) {
      setActiveTab(STAGES[currentIndex - 1].id);
    }
  };

  // Shared Notary Certified Checklist Metrics (Davidson County)
  const compliantCount = auditChecklist.filter((i) => i.status === 'COMPLIANT').length;
  const partialCount = auditChecklist.filter((i) => i.status === 'PARTIAL').length;
  const totalAuditCount = auditChecklist.length;
  const overallComplianceScore = Math.round(((compliantCount + partialCount * 0.5) / totalAuditCount) * 100);

  // Helper mapping corrections
  const nameFixesMap = [
    { raw: "Santi", corrected: "Ehsani" },
    { raw: "Sani", corrected: "Ehsani" },
    { raw: "Sarney", corrected: "Ehsani" },
    { raw: "Asana", corrected: "Ehsani" },
    { raw: "Sandi", corrected: "Ehsani" },
    { raw: "Davenport", corrected: "Davenport" },
    { raw: "Pejman", corrected: "Pejhman (PJ)" },
    { raw: "contrary to what is alleged", corrected: "contrary to what is alleged by the trial lawyers" }
  ];

  // Specific downloader script for EACH individual Stage
  const handleDownloadForStage = () => {
    let textContent = "";
    let fileName = "";

    switch (activeTab) {
      case 'stage1':
        fileName = `Diarized_Formatted_Transcript_${activeCase}.md`;
        textContent = `# STAGE 1 SANITIZED COURT TRANSCRIPT & DIARIZATION CORRECTIONS\n` +
          `# CASE IDENTIFIER: ${activeCase} & DOCKET: 20-CV-10492\n\n` +
          `## Name Verification Matrix\n` +
          nameFixesMap.map(f => `- Raw Found: "${f.raw}" ➜ Corrected Form: "${f.corrected}"`).join('\n') +
          `\n\n## Reconciled Standard Transcript\n\n` +
          correctedTranscript.map(item => `[${item.timestamp}] ${item.correctedSpeakerName.toUpperCase()} (${item.speakerRole.toUpperCase()}):\n${item.correctedText}`).join('\n\n---\n\n');
        break;

      case 'stage2':
        fileName = `Verbatim_Linguistic_Transcript_${activeCase}.md`;
        textContent = `# STAGE 2 VERBATIM CONVERSATIONAL LINGUISTIC TRANSCRIPT\n` +
          `# CASE IDENTIFIER: ${activeCase} & DOCKET: 20-CV-10492\n\n` +
          `## Linguistic Markers & Statement Dominance Matrix\n` +
          forensicMetrics.map(m => `- ${m.speakerName} (${m.role}): ${m.wordCount} words (Vocal filler count: ${m.hedgingCount}).`).join('\n') +
          `\n\n## Fully Tracked Verbatim Transcript\n\n` +
          correctedTranscript.map(item => `[${item.timestamp}] ${item.correctedSpeakerName.toUpperCase()} (${item.speakerRole.toUpperCase()}):\n${item.correctedText}`).join('\n\n---\n\n');
        break;

      case 'stage3':
        fileName = `Advocate_Witness_Compliance_Report_${activeCase}.md`;
        textContent = `# STAGE 3 SPECIFIC ADVOCATE-WITNESS ETHICS & COMPLIANCE REPORT\n` +
          `# CASE IDENTIFIER: ${activeCase} & DOCKET: 20-CV-10492\n\n` +
          `## Speaker Integrity Audits\n` +
          SPEAKER_PROFILES.map(p => `- ${p.name} (${p.role}): Credibility score: ${p.credibilityScore}%. Violation level: ${p.ethicalComplianceStatus}.`).join('\n') +
          `\n\n## Substantive IRAC Constitutional Violations\n\n` +
          IRAC_ANALYSES.map(i => `### ${i.id}: ${i.issue}\n` +
            `- **Controlling Mandate**: ${i.rule}\n` +
            `- **Detailed Infraction Analysis**: ${i.analysis}\n` +
            `- **Appellate Remedy Action**: ${i.conclusion}`).join('\n\n---\n\n');
        break;

      case 'stage4':
        fileName = `Master_Issue_Registry_Spoliation_${activeCase}.md`;
        textContent = `# STAGE 4 FACT GAPS & MASTER EVIDENTIARY REGISTER\n` +
          `# CASE IDENTIFIER: ${activeCase} & DOCKET: 20-CV-10492\n\n` +
          `## Log of Admissibility Risks\n\n` +
          MASTER_ISSUE_REGISTRY.map(i => `### ${i.id} [${i.severity}] - ${i.shortDesc}\n` +
            `- **Timestamp**: ${i.timestamp}\n` +
            `- **Infraction details**: ${i.details}\n` +
            `- **Excerpt**: "${i.excerpt}"\n` +
            `- **Countermeasure Recomendation**: ${i.recommendations.join('; ')}`).join('\n\n---\n\n');
        break;

      case 'stage5':
        fileName = `Trial_Appellate_Briefing_${activeCase}.md`;
        textContent = `# STAGE 5 TRIAL CITATIONS & APPELLATE PROOF MATRIX\n` +
          `# CASE IDENTIFIER: ${activeCase} & DOCKET: 20-CV-10492\n\n` +
          `## Quantitative Case Risks\n` +
          `- Legal Merit rating: ${RISK_MATRIX_DATA.legalMeritScore}%\n` +
          `- Evidentiary Strength indices: ${RISK_MATRIX_DATA.evidentiaryStrengthScore}%\n` +
          `- Summary Reversal rating: ${RISK_MATRIX_DATA.appellateReversalRisk}%\n\n` +
          `## Mock Advocate Perspectives & Strategic Stances\n\n` +
          STRATEGIC_PERSPECTIVES.map(p => `### ${p.title} (${p.persona})\n` +
            `- **Stance**: "${p.stance}"\n` +
            `- **Recommended Tactical Moves**: ${p.tacticalCountermoves.join('; ')}`).join('\n\n---\n\n');
        break;

      case 'stage6':
        fileName = `Certified_Notary_Trial_Record_${activeCase}.md`;
        textContent = `# STAGE 6 CERTIFIED NOTARY TRIAL RECORD VALIDATION\n` +
          `# CLERK CERTIFICATE RECORD - COUNTY CIRCUIT CLERK - VOL. 20-CV-10492\n\n` +
          `## Overall record compliance status: ${overallComplianceScore}%\n` +
          `## System Status: ${overallComplianceScore > 90 ? 'FULLY AUDITED & SEALED' : 'PARTIALLY CERTIFIED'}\n\n` +
          `--- NOTARY SEAL VERIFIED BY ${certifierName.toUpperCase()} ---\n` +
          `DATE COPIED: ${new Date().toLocaleDateString()}\n\n` +
          `## Verified Transcript Record Output\n\n` +
          correctedTranscript.map(item => `[${item.timestamp}] ${item.correctedSpeakerName.toUpperCase()} (${item.speakerRole.toUpperCase()}):\n${item.correctedText}`).join('\n\n---\n\n');
        break;
    }

    const blob = new Blob([textContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Click handler to toggle check states in Stage 6 Audit checklist
  const toggleAuditCheckitem = (id: string) => {
    setAuditChecklist(prev =>
      prev.map(item => {
        if (item.id === id) {
          const nextMap: Record<string, 'COMPLIANT' | 'PARTIAL' | 'NON_COMPLIANT'> = {
            COMPLIANT: 'PARTIAL',
            PARTIAL: 'NON_COMPLIANT',
            NON_COMPLIANT: 'COMPLIANT'
          };
          return { ...item, status: nextMap[item.status] };
        }
        return item;
      })
    );
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col relative font-sans overflow-x-hidden select-none">
      
      {/* Sleek Top Master Header */}
      <header className="bg-zinc-900 border-b border-zinc-850 h-16 px-5 flex items-center justify-between z-30 shrink-0">
        <div className="flex items-center space-x-3.5">
          <div className="bg-gradient-to-tr from-teal-500/20 to-teal-500/5 border border-teal-500/20 p-2 rounded-xl flex items-center justify-center">
            <Scale className="w-5 h-5 text-teal-400" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold font-mono text-zinc-100 tracking-wider">TRIAL VALIDATION PIPELINE</span>
              <span className="bg-zinc-950 text-[9px] font-bold text-teal-400 border border-teal-500/20 px-2.5 py-0.5 rounded-md tracking-wider">
                6-STAGE WORKFLOW
              </span>
            </div>
            <p className="text-[10px] text-zinc-500">Davidson County Circuit Court Records Substantive Evidentiary Sanitizer</p>
          </div>
        </div>

        {/* Global Controls: Case Selector, Typography, Filters */}
        <div className="flex items-center space-x-3">
          {/* Active Case Choice dropdown */}
          <div className="flex items-center space-x-1.5">
            <span className="text-[10px] font-mono text-zinc-500 uppercase font-medium">Record:</span>
            <select
              value={activeCase}
              onChange={(e) => {
                setActiveCase(e.target.value);
                setSearchQuery('');
              }}
              className="bg-zinc-950 text-zinc-300 border border-zinc-850 rounded-xl text-xs font-mono px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-teal-500 cursor-pointer"
            >
              <option value="TS-01">TS-01 Case Transcript (Ehsani v. Ehsani)</option>
              <option value="TS-02">TS-02 Case Transcript (Asset Discovery Hearing)</option>
            </select>
          </div>

          {/* Separator */}
          <span className="w-px h-6 bg-zinc-800" />

          {/* Font Controls */}
          <div className="hidden md:flex items-center space-x-3">
            <div className="flex items-center space-x-1">
              <span className="text-[10px] font-mono text-zinc-500 uppercase font-medium">Type:</span>
              <select
                value={fontFamily}
                onChange={(e: any) => setFontFamily(e.target.value)}
                className="bg-zinc-950 text-zinc-300 border border-zinc-850 rounded-lg text-xs font-mono px-2 py-1 focus:outline-none focus:ring-1 focus:ring-teal-500 cursor-pointer"
              >
                <option value="font-sans">Inter Sans</option>
                <option value="font-serif">Playfair Serif</option>
                <option value="font-mono">JetBrains Mono</option>
              </select>
            </div>

            <div className="flex items-center space-x-1">
              <span className="text-[10px] font-mono text-zinc-500 uppercase font-medium">Size:</span>
              <select
                value={fontSize}
                onChange={(e: any) => setFontSize(e.target.value)}
                className="bg-zinc-950 text-zinc-300 border border-zinc-850 rounded-lg text-xs font-mono px-1.5 py-1 focus:outline-none focus:ring-1 focus:ring-teal-500 cursor-pointer"
              >
                <option value="text-xs">Compact</option>
                <option value="text-sm">Standard</option>
                <option value="text-base">Large</option>
                <option value="text-lg">Display</option>
              </select>
            </div>
          </div>

          <button
            onClick={() => setIsChatOpen(prev => !prev)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono uppercase tracking-wider flex items-center space-x-2 transition border cursor-pointer ${
              isChatOpen 
                ? 'bg-teal-500/10 border-teal-500/30 text-teal-300' 
                : 'bg-zinc-950 hover:bg-zinc-850 border-zinc-855 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            <span>AI Sandbox</span>
          </button>
        </div>
      </header>

      {/* Main Container Core Layout */}
      <div className="flex-1 flex overflow-hidden w-full relative">
        
        {/* Left Side Pipeline Sidebar (Stages Navigation) */}
        <aside className={`bg-zinc-900 border-r border-zinc-850 flex flex-col justify-between transition-all duration-250 z-20 shrink-0 ${
          isSidebarExpanded ? 'w-64' : 'w-16'
        }`}>
          <div className="flex-1 overflow-y-auto no-scrollbar py-4 space-y-4">
            
            {/* Header / Collapse Action */}
            <div className="px-4 flex items-center justify-between">
              {isSidebarExpanded && (
                <span className="text-[10px] uppercase font-mono text-zinc-550 font-bold tracking-widest block">WORKFLOW STAGES</span>
              )}
              <button
                onClick={() => setIsSidebarExpanded(prev => !prev)}
                className="p-1 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-200 ml-auto transition cursor-pointer"
                title={isSidebarExpanded ? "Collapse Sidebar" : "Expand Sidebar"}
              >
                <ChevronRight className={`w-4 h-4 transform transition-transform ${isSidebarExpanded ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Stages Stack */}
            <nav className="px-2.5 space-y-1.5">
              {STAGES.map((stage) => {
                const isActive = activeTab === stage.id;
                return (
                  <button
                    key={stage.id}
                    onClick={() => setActiveTab(stage.id)}
                    className={`w-full text-left rounded-xl p-3 transition-all flex items-start space-x-3 cursor-pointer select-none group border ${
                      isActive 
                        ? 'bg-teal-500/10 border-teal-500/20 text-teal-300' 
                        : 'bg-transparent border-transparent hover:bg-zinc-950/40 hover:border-zinc-855/30 text-zinc-450 hover:text-zinc-200'
                    }`}
                  >
                    <div className={`mt-0.5 w-5 h-5 rounded-lg flex items-center justify-center font-mono text-[10px] font-bold border transition ${
                      isActive 
                        ? 'bg-teal-500/10 border-teal-500/20 text-teal-400' 
                        : 'bg-zinc-950 border-zinc-800 text-zinc-500 group-hover:border-zinc-700'
                    }`}>
                      {stage.number}
                    </div>
                    {isSidebarExpanded && (
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold leading-tight font-sans truncate">{stage.label}</p>
                        <p className={`text-[9px] font-mono leading-none mt-1 ${isActive ? 'text-teal-400' : 'text-zinc-550'}`}>{stage.subtitle}</p>
                      </div>
                    )}
                  </button>
                );
              })}
            </nav>

            <span className="block px-4 w-full border-t border-zinc-850/80 my-4" />

            {/* Case exhibits list in sidebar */}
            {isSidebarExpanded && (
              <div className="px-4.5 space-y-3">
                <span className="text-[10px] uppercase font-mono text-zinc-550 font-bold tracking-widest block">CASE PREAMBLE</span>
                <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-855 space-y-2 text-[11px] font-mono leading-relaxed text-zinc-400 font-light">
                  <p><span className="font-bold text-zinc-200">DOCKET:</span> 20-CV-10492</p>
                  <p><span className="font-bold text-zinc-200">COURT:</span> Davidson Co. Circuit Court</p>
                  <p><span className="font-bold text-zinc-200">JUDGE:</span> Hon. Robinson</p>
                  <p><span className="font-bold text-zinc-200">DATE:</span> Oct 2025 - Jun 2026</p>
                </div>
              </div>
            )}

          </div>

          {/* Quick legal credit footer info */}
          {isSidebarExpanded && (
            <div className="p-4 bg-zinc-950/40 border-t border-zinc-850 text-center font-mono text-[9px] text-zinc-500">
              Notary Verification Record System &bull; Davidson Co. TN
            </div>
          )}
        </aside>

        {/* Workspace Central Core Panel */}
        <main className="flex-1 flex flex-col min-w-0 bg-zinc-950 p-6 space-y-5 overflow-y-auto no-scrollbar relative select-text">
          
          {/* Active Stage Workflow Objective Ribbon & Progress */}
          <section className="bg-gradient-to-r from-zinc-900 via-zinc-900 to-zinc-950 border border-zinc-850 p-4.5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm relative overflow-hidden shrink-0">
            <div className="space-y-1">
              <div className="flex items-center space-x-2.5">
                <span className="text-[9px] font-mono font-bold text-teal-400 uppercase tracking-widest flex items-center gap-1.5 bg-teal-500/5 px-2 py-0.5 rounded border border-teal-500/10">
                  <Clock className="w-3.5 h-3.5" /> Stage {STAGES.findIndex(s => s.id === activeTab) + 1} of 6 
                </span>
                <span className="text-xs text-zinc-500 font-mono">|</span>
                <span className="text-xs font-semibold font-sans text-zinc-300 uppercase tracking-wide">
                  {STAGES.find(s => s.id === activeTab)?.label}
                </span>
              </div>
              <h2 className="text-base font-bold text-zinc-150 font-sans tracking-tight leading-snug mt-1.5">
                {activeTab === 'stage1' && "Compare Name Corrections and Clean Out raw ASR Typos"}
                {activeTab === 'stage2' && "Examine Conversational Verbatim Indices and Hedge Indicators"}
                {activeTab === 'stage3' && "Detect Advocate-Witness Ethical Infractions under Model Rule 3.7"}
                {activeTab === 'stage4' && "Review Master Fact Gaps, Asset Spoliation Gaps and Objections Ledger"}
                {activeTab === 'stage5' && "Verify Pinpoint Trial Records Appellate Trial Proof Guidelines"}
                {activeTab === 'stage6' && "Formulate Substantive Verification Notary Signoff Seal Certification"}
              </h2>
              <p className="text-xs text-zinc-400 font-sans font-light mt-1">
                {activeTab === 'stage1' && "Correcting speaker name substitutions to ensure correct legal attribution."}
                {activeTab === 'stage2' && "Visualising vocal fillers, stammers, and evasiveness ratings."}
                {activeTab === 'stage3' && "Highlighting moments where attorneys testify from the podium."}
                {activeTab === 'stage4' && "Audit logs mapping potential fabrications and evidentiary spoliations."}
                {activeTab === 'stage5' && "Aligning TCA § 36-5-121 statutory alimony requirements with verified transcript."}
                {activeTab === 'stage6' && "Final compliance approval seal issued under Circuit Court Clerk jurisdiction."}
              </p>
            </div>

            {/* Stage Exporter Controls */}
            <div className="flex flex-col sm:flex-row gap-2.5 shrink-0 w-full md:w-auto mt-2 md:mt-0 pt-3 md:pt-0 border-t md:border-t-0 border-zinc-850">
              <button
                onClick={handleDownloadForStage}
                className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 font-mono text-xs uppercase px-4.5 py-2.5 rounded-xl transition cursor-pointer flex items-center justify-center space-x-2 select-none shadow-sm"
              >
                <Download className="w-4 h-4 text-teal-400" />
                <span>Export Stage {STAGES.findIndex(s => s.id === activeTab) + 1} Transcript</span>
              </button>

              <div className="flex items-center gap-1 justify-center">
                <button
                  onClick={handlePrevStage}
                  disabled={activeTab === 'stage1'}
                  className="p-2.5 bg-zinc-900 hover:bg-zinc-850 text-zinc-400 hover:text-zinc-200 border border-zinc-800 disabled:opacity-30 disabled:pointer-events-none rounded-xl transition cursor-pointer"
                  title="Previous Stage"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextStage}
                  disabled={activeTab === 'stage6'}
                  className="p-2.5 bg-zinc-900 hover:bg-zinc-850 text-zinc-400 hover:text-zinc-200 border border-zinc-800 disabled:opacity-30 disabled:pointer-events-none rounded-xl transition cursor-pointer"
                  title="Next Stage"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>

          {/* Core Master Split Grid Platform */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch min-h-0">
            
            {/* LEFT / CENTER PANEL (70%): Centralized Transcript Board */}
            <div className="lg:col-span-8 bg-zinc-900 rounded-2xl border border-zinc-850 p-5 flex flex-col relative overflow-hidden shadow-sm min-h-[500px]">
              
              {/* Filter controls of Transcript Canvas */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4.5 border-b border-zinc-850 gap-3 shrink-0">
                <div className="flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-zinc-500" />
                  <span className="text-xs font-bold font-mono text-zinc-200 uppercase tracking-widest">Transcript Record Workspace</span>
                  <span className="text-[10px] font-mono text-zinc-500">(&bull; {filteredTranscript.length} nodes rendered)</span>
                </div>

                {/* Inline Search Bar */}
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search active transcript..."
                    className="w-full pl-8 pr-3 py-1.5 bg-zinc-950 border border-zinc-850 rounded-xl text-xs font-mono text-zinc-200 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
              </div>

              {/* Dynamic Transcript Box wrapper */}
              <div className="flex-1 overflow-y-auto no-scrollbar py-4 space-y-4 pr-1 relative min-h-0">
                
                {/* Stage 6 Certified Diagonal Watermark background */}
                {activeTab === 'stage6' && (
                  <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.02] flex items-center justify-center rotate-[-25deg] uppercase font-mono tracking-widest select-none">
                    <div className="text-[28px] font-bold text-center leading-loose whitespace-pre">
                      Davidson Co. Circuit Clerk Rec {"\n"}
                      NOTARY TRIAL RECORD SANITY APPROVED {"\n"}
                      CERTIFIED COMPLIANT ORIGINAL {"\n"}
                      DAVIDSON CO Tennessee
                    </div>
                  </div>
                )}

                {/* Davidson Co Notary seal HEADER for compliance stage (Stage 6) */}
                {activeTab === 'stage6' && (
                  <div className="z-10 relative bg-zinc-950/80 p-4 border border-teal-500/20 rounded-xl text-center space-y-1 mt-1 mb-6 max-w-lg mx-auto shadow-sm">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-teal-400 font-bold block">★ STATE OF TENNESSEE AUDIT PREAMBLE ★</span>
                    <h5 className="text-xs font-bold text-zinc-150 font-mono uppercase">Davidson County Tenth Judicial District Certified transcript</h5>
                    <p className="text-[10px] text-zinc-500 leading-normal font-sans pt-1">
                      This transcript of proceedings containing judicial examinations has been compiled, examined, and approved for submission in the docket 20-CV-10492.
                    </p>
                  </div>
                )}

                {/* Actual transcript rows */}
                {filteredTranscript.length === 0 ? (
                  <div className="text-center py-20 text-zinc-500 font-mono text-xs">No matching verified transcript nodes.</div>
                ) : (
                  filteredTranscript.map((item, index) => {
                    
                    // Determine Stage Decors & Highlighting logic
                    let isEthicalViolation = activeTab === 'stage3' && (item.correctedSpeakerName === 'Jair Beeson' || item.correctedSpeakerName === 'Kevin Kelly') && (item.correctedText.includes('arrested') || item.correctedText.includes('security clearance') || item.correctedText.includes('recovery'));
                    let isLinguisticHedge = activeTab === 'stage2' && (item.correctedText.includes('believe') || item.correctedText.includes('guess') || item.correctedText.includes('probably') || item.correctedText.includes('estimate') || item.correctedText.includes('maybe'));
                    let isIssueFlagged = activeTab === 'stage4' && (item.correctedText.includes('bribed') || item.correctedText.includes('protection') || item.correctedText.includes('alleged by the lawyers') || item.correctedText.includes('drug'));

                    // Check active alignment and highlight active issue registry node matching current selection
                    let isIracObjectionMatched = activeTab === 'stage3' && activeIrac === 'IRAC_001' && (item.correctedSpeakerName === 'Jair Beeson' || item.correctedSpeakerName === 'Kevin Kelly') && (item.correctedText.includes('SCI') || item.correctedText.includes('familiar with recovery'));
                    let isSelectedIssueMatching = activeTab === 'stage4' && expandedIssue && MASTER_ISSUE_REGISTRY.find(i => i.id === expandedIssue)?.excerpt.includes(item.correctedSpeakerName);

                    return (
                      <div 
                        key={index} 
                        className={`p-4 rounded-xl border relative transition duration-150 flex flex-col md:flex-row items-stretch justify-between gap-4 select-text group ${
                          isEthicalViolation
                            ? 'bg-rose-950/20 border-rose-900/40 text-rose-350'
                            : isLinguisticHedge
                            ? 'bg-amber-955/10 border-amber-900/15 text-amber-300'
                            : isIracObjectionMatched
                            ? 'bg-rose-950/25 border-rose-500/30'
                            : isSelectedIssueMatching
                            ? 'bg-teal-500/5 border-teal-500/20'
                            : 'bg-zinc-950/40 border-zinc-850/80 text-zinc-300 hover:border-zinc-800'
                        }`}
                      >
                        {/* Interactive Left Bar indicators */}
                        <div className="flex-1 space-y-2.5">
                          {/* Row metadata header */}
                          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 leading-none">
                            <span className="font-semibold text-zinc-400 uppercase tracking-wide flex items-center gap-1.5">
                              <User className="w-3.5 h-3.5 text-zinc-550" />
                              {item.correctedSpeakerName} 
                              <span className="text-[9px] text-zinc-550 scale-95 origin-left tracking-normal font-light">({item.speakerRole})</span>
                            </span>
                            <span className="flex items-center gap-2">
                              {item.asrPatched && activeTab === 'stage1' && (
                                <span className="bg-teal-500/10 text-teal-400 text-[8px] font-bold px-1.5 py-0.5 rounded border border-teal-500/15 uppercase tracking-wide">
                                  ASR Patched
                                </span>
                              )}
                              {isEthicalViolation && (
                                <span className="bg-rose-500/10 text-rose-450 text-[8px] font-bold px-1.5 py-0.5 rounded border border-rose-500/15 uppercase tracking-wide flex items-center gap-1">
                                  <AlertTriangle className="w-3 h-3" /> Rule 3.7 violation
                                </span>
                              )}
                              {isLinguisticHedge && (
                                <span className="bg-amber-500/10 text-amber-450 text-[8px] font-bold px-1.5 py-0.5 rounded border border-amber-500/15 uppercase tracking-wide">
                                  Linguistic Hedge
                                </span>
                              )}
                              {isIssueFlagged && (
                                <span className="bg-blue-500/10 text-blue-400 text-[8px] font-bold px-1.5 py-0.5 rounded border border-blue-500/15 uppercase tracking-wide">
                                  Fact Discrepancy
                                </span>
                              )}
                              <span>{item.timestamp}</span>
                            </span>
                          </div>

                          {/* Dynamic Paragraph render based on Active font family and size */}
                          <p className={`leading-relaxed whitespace-pre-wrap ${fontFamily} ${fontSize}`}>
                            
                            {/* Standard Stage 1 Comparison rendering view */}
                            {activeTab === 'stage1' ? (
                              <div className="space-y-1.5 font-sans">
                                <span className="text-zinc-200 block">{item.correctedText}</span>
                                <span className="text-[11px] font-mono text-zinc-500 block border-t border-zinc-900 pt-1 leading-snug">
                                  <span className="font-bold text-zinc-600 block text-[9px] uppercase">Original ASR:</span>
                                  {item.rawText}
                                </span>
                              </div>
                            ) : activeTab === 'stage2' ? (
                              // Visual tracking of fillers
                              <span className="font-serif italic text-zinc-150 block text-[13px] leading-relaxed">
                                {item.correctedText.replace(/\[um\]/g, ' [um] ').replace(/\[uh\]/g, ' [uh] ')}
                              </span>
                            ) : (
                              // Default Compliant View Mode
                              <span className="block text-zinc-200">{item.correctedText}</span>
                            )}
                          </p>

                          {/* Stage Specific Citations Info overlay (Stage 5) */}
                          {activeTab === 'stage5' && (
                            <div className="pt-2 border-t border-zinc-900 font-mono text-[9px] text-zinc-500 flex justify-between uppercase">
                              <span>Docket Index At Tr. p. {index * 3 + 12}, ll. {index + 4}-{index + 12}</span>
                              <span className="text-teal-450">TCA § 36-5-121 Certified Evidence</span>
                            </div>
                          )}

                        </div>
                      </div>
                    );
                  })
                )}

                {/* Davidson Co Notary seal FOOTER for compliance stage (Stage 6) */}
                {activeTab === 'stage6' && (
                  <div className="bg-gradient-to-tr from-zinc-900 to-zinc-950 p-5 rounded-xl border border-teal-500/20 flex flex-col items-center justify-center text-center space-y-3 mt-8 max-w-lg mx-auto shadow-sm">
                    <div className="w-12 h-12 rounded-full border border-teal-500/30 flex items-center justify-center bg-teal-500/5 text-teal-400">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h6 className="text-xs uppercase font-mono font-bold tracking-widest text-[#f4f4f5]">Seal of authenticity verification</h6>
                      <p className="text-[10px] text-zinc-500 font-sans mt-1">Authorized under General Assembly § TCA-2-300 County Circuit Court Clerk</p>
                    </div>
                    <div className="p-2 w-full bg-zinc-950 rounded border border-zinc-850 font-mono text-[9px] text-zinc-400 italic">
                      "I hereby certify this trial record is true, sanitized of raw machine-generated errors, for appellate jurisdiction review."
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* RIGHT PANEL (30%): Stage Analysis Toolkit Side Widget Drawer */}
            <div className="lg:col-span-4 bg-zinc-900 rounded-2xl border border-zinc-850 p-5 flex flex-col relative overflow-hidden shadow-sm h-full max-h-[720px] lg:max-h-none">
              <div className="pb-3 border-b border-zinc-850 shrink-0">
                <span className="text-[9px] font-mono text-teal-400 uppercase tracking-widest block font-bold">Stage Diagnostics Widget</span>
                <h3 className="text-xs font-bold text-zinc-200 uppercase tracking-wider font-sans flex items-center gap-1.5 mt-0.5">
                  Analyze Control Panel
                </h3>
              </div>

              {/* Scrollable Stage-specific Toolkit Components wrapper */}
              <div className="flex-1 overflow-y-auto no-scrollbar py-4 space-y-5 pr-0.5 min-h-0 select-text">
                
                {/* STAGE 1 COMPONENT DICTIONARY */}
                {activeTab === 'stage1' && (
                  <div className="space-y-4">
                    <div className="bg-zinc-950 rounded-xl border border-zinc-850 p-3.5 space-y-3">
                      <span className="text-[9px] uppercase font-mono text-zinc-450 font-semibold block leading-none">Automated Typos Rectified</span>
                      <div className="divide-y divide-zinc-900 font-mono text-xs">
                        {nameFixesMap.map((fix, idx) => (
                          <div key={idx} className="py-2 flex justify-between items-center bg-transparent">
                            <span className="text-zinc-500 line-through bg-rose-500/5 px-1 py-0.5 rounded text-[10px]">{fix.raw}</span>
                            <span className="text-teal-400 font-bold bg-teal-500/5 px-1.5 py-0.5 rounded text-[10px]">{fix.corrected}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-zinc-950 rounded-xl border border-zinc-855 p-3.5 space-y-2 text-xs font-sans leading-normal">
                      <span className="text-[9px] uppercase font-mono text-zinc-450 font-semibold block leading-none">ASR Mapping Statistics</span>
                      <p className="text-zinc-400">Successfully matched and patched <span className="text-teal-400 font-bold">45 instances</span> of phonetic mistranslations matching the Davidson court room environment logs.</p>
                    </div>
                  </div>
                )}

                {/* STAGE 2 LINGUISITCS DIAGNOSTICS */}
                {activeTab === 'stage2' && (
                  <div className="space-y-4">
                    
                    {/* Speech Word counts dominance chart */}
                    <div className="bg-zinc-950 rounded-xl border border-zinc-850 p-3.5 space-y-3">
                      <span className="text-[9px] uppercase font-mono text-zinc-450 font-semibold block leading-none">Speaker Ratio Metrics</span>
                      <div className="space-y-2.5">
                        {forensicMetrics.map((item: any, idx) => {
                          const totalCount = forensicMetrics.reduce((acc, c) => acc + c.wordCount, 0);
                          const percentage = Math.round((item.wordCount / totalCount) * 100);
                          return (
                            <div key={idx} className="space-y-1">
                              <div className="flex justify-between items-center text-[11px] font-mono leading-none">
                                <span className="text-zinc-300 font-medium truncate max-w-[140px]">{item.speakerName}</span>
                                <span className="text-zinc-500 font-bold">{percentage}%</span>
                              </div>
                              <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                                <div style={{ width: `${percentage}%` }} className="bg-teal-500 h-full rounded-full" />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Compact Markers catalogue list */}
                    <div className="bg-zinc-950 rounded-xl border border-zinc-850 p-3.5 space-y-3">
                      <span className="text-[9px] uppercase font-mono text-zinc-450 font-semibold block leading-none">Muted Filler Tics logged</span>
                      <div className="space-y-2 max-h-52 overflow-y-auto no-scrollbar">
                        {LINGUISTIC_MARKERS_CATALOGUE.slice(0, 3).map((marker, idx) => (
                          <div key={idx} className="p-2 bg-zinc-900/40 rounded border border-zinc-850 text-[11px] space-y-1">
                            <div className="flex justify-between items-center text-[9px] font-mono">
                              <span className="text-teal-400 font-bold">{marker.speaker}</span>
                              <span className="text-zinc-500">{marker.timestamp}</span>
                            </div>
                            <p className="text-zinc-400 leading-normal font-sans">
                              "{marker.textCut}" ➜ <span className="text-amber-450 font-serif italic text-[10px]">{marker.type} badge</span>
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}

                {/* STAGE 3 COMPLIANCE & ETHICAL IRAC */}
                {activeTab === 'stage3' && (
                  <div className="space-y-4">
                    
                    {/* Speaker Credibility ratings list */}
                    <div className="bg-zinc-950 rounded-xl border border-zinc-850 p-3.5 space-y-3.5">
                      <span className="text-[9px] uppercase font-mono text-zinc-450 font-semibold block leading-none">Factual Integrity rating</span>
                      <div className="space-y-2">
                        {SPEAKER_PROFILES.slice(0, 3).map((p) => (
                          <div key={p.id} className="p-2 bg-zinc-900/40 border border-zinc-850 rounded flex justify-between items-center">
                            <div>
                              <p className="text-[11px] font-mono font-bold text-zinc-200">{p.name}</p>
                              <p className="text-[9px] font-mono text-zinc-500 uppercase">{p.role}</p>
                            </div>
                            <div className="text-right font-mono">
                              <p className="text-xs font-bold text-teal-400">{p.credibilityScore}%</p>
                              <p className="text-[8px] text-zinc-500 uppercase">{p.ethicalComplianceStatus.replace('_', ' ')}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Substantive Objections Details Card inside right panel */}
                    <div className="space-y-2">
                      <span className="text-[9px] uppercase font-mono text-zinc-555 font-bold block">Controlling Objections</span>
                      <div className="space-y-2">
                        {IRAC_ANALYSES.map((irac) => {
                          const isActive = irac.id === activeIrac;
                          return (
                            <button
                              key={irac.id}
                              onClick={() => setActiveIrac(irac.id)}
                              className={`w-full text-left p-3 rounded-xl border transition-all duration-155 flex flex-col space-y-1.5 text-xs cursor-pointer select-none ${
                                isActive
                                  ? 'bg-teal-500/10 border-teal-500/35 text-teal-300 font-medium shadow'
                                  : 'bg-zinc-950 border-zinc-855 text-zinc-500 hover:border-zinc-750'
                              }`}
                            >
                              <div className="flex items-center justify-between w-full">
                                <span className="font-mono text-[9px] uppercase tracking-wider font-bold">{irac.id}</span>
                                <span className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[8px] px-1 py-0.5 rounded font-mono uppercase tracking-wide">
                                  {irac.flagLevel}
                                </span>
                              </div>
                              <p className="font-sans line-clamp-2 leading-relaxed text-[11px]">{irac.issue}</p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                  </div>
                )}

                {/* STAGE 4 FACT GAPS & SPOLIATION */}
                {activeTab === 'stage4' && (
                  <div className="space-y-4">
                    <div className="bg-zinc-950 rounded-xl border border-zinc-850 p-3.5 space-y-3">
                      <span className="text-[9px] uppercase font-mono text-zinc-450 font-semibold block leading-none">Infraction Category filters</span>
                      <div className="flex flex-wrap gap-1">
                        {['ALL', 'FACTUAL', 'LEGAL', 'ETHICAL', 'EVIDENTIARY'].map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setSelectedIssueCategory(cat)}
                            className={`px-2 py-1 text-[9px] font-mono rounded-lg border cursor-pointer ${
                              selectedIssueCategory === cat 
                                ? 'bg-teal-500/10 text-teal-300 border-teal-500/20' 
                                : 'bg-zinc-90 w border-zinc-850 text-zinc-450 hover:text-zinc-200'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[9px] uppercase font-mono text-zinc-550 font-bold block">Admissibility Violations</span>
                      <div className="space-y-2">
                        {MASTER_ISSUE_REGISTRY.filter(i => selectedIssueCategory === 'ALL' || i.category === selectedIssueCategory).map((issue) => {
                          const isExpanded = expandedIssue === issue.id;
                          return (
                            <div 
                              key={issue.id}
                              className={`p-3 bg-zinc-950 rounded-xl border text-xs cursor-pointer transition ${
                                isExpanded ? 'border-teal-500/30' : 'border-zinc-855 hover:border-zinc-800'
                              }`}
                              onClick={() => setExpandedIssue(isExpanded ? null : issue.id)}
                            >
                              <div className="flex items-center justify-between font-mono text-[9px]">
                                <span className="text-zinc-400">{issue.id}</span>
                                <span className="text-amber-500 font-semibold uppercase">{issue.severity}</span>
                              </div>
                              <h5 className="font-bold text-zinc-200 mt-1 pl-0.5 truncate">{issue.shortDesc}</h5>
                              
                              {isExpanded && (
                                <div className="mt-2.5 pt-2 border-t border-zinc-900 space-y-2 text-[11px] leading-relaxed font-sans font-light text-zinc-400">
                                  <p><span className="font-bold text-zinc-300 font-mono text-[9px] uppercase block">Infraction Details:</span> {issue.details}</p>
                                  <p className="bg-zinc-900/50 p-2 rounded text-[10px] font-mono italic text-zinc-400 border border-zinc-850/60">
                                    "{issue.excerpt}"
                                  </p>
                                  <p><span className="font-bold text-emerald-450 font-mono text-[9px] uppercase block">Contradict / Counters:</span> {issue.recommendations[0]}</p>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>
                )}

                {/* STAGE 5 APPELLATE STRATEGY */}
                {activeTab === 'stage5' && (
                  <div className="space-y-4">
                    
                    {/* Progress indicators panel */}
                    <div className="bg-zinc-950 rounded-xl border border-zinc-850 p-3.5 space-y-3.5">
                      <span className="text-[9px] uppercase font-mono text-zinc-450 font-semibold block leading-none">Appellate Volatility</span>
                      <div className="grid grid-cols-2 gap-3.5">
                        <div className="bg-zinc-900/50 p-2 border border-zinc-850 rounded text-center">
                          <span className="text-[8px] font-mono text-zinc-500 block">LEGAL MERIT</span>
                          <span className="text-base font-bold text-zinc-150 font-mono block mt-1">{RISK_MATRIX_DATA.legalMeritScore}%</span>
                        </div>
                        <div className="bg-rose-950/20 p-2 border border-rose-900/30 rounded text-center">
                          <span className="text-[8px] font-mono text-rose-500 block">REVERSAL RISK</span>
                          <span className="text-base font-bold text-rose-450 font-mono block mt-1">{RISK_MATRIX_DATA.appellateReversalRisk}%</span>
                        </div>
                      </div>
                    </div>

                    {/* Stances panel */}
                    <div className="space-y-2">
                      {STRATEGIC_PERSPECTIVES.map((p) => {
                        const isActive = p.persona === activePersona;
                        return (
                          <div 
                            key={p.persona}
                            onClick={() => setActivePersona(p.persona)}
                            className={`p-3 bg-zinc-950 rounded-xl border text-xs cursor-pointer transition ${
                              isActive ? 'border-teal-500/30' : 'border-zinc-855 hover:border-zinc-800'
                            }`}
                          >
                            <span className="text-[9px] font-mono tracking-wide uppercase text-zinc-500 block">{p.title}</span>
                            <p className="text-[11px] leading-relaxed font-sans mt-1.5 italic font-light text-zinc-350">
                              "{p.stance}"
                            </p>
                            {isActive && (
                              <div className="mt-2 text-[10px] font-mono border-t border-zinc-900 pt-1.5 text-zinc-500 space-y-1">
                                <span className="font-bold text-zinc-400 block text-[8px] uppercase">Gaps Exposed:</span>
                                <p className="truncate">{p.vulnerabilitiesUncovered[0]}</p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                  </div>
                )}

                {/* STAGE 6 COURT NOTARY INTEGRITY AUDIT */}
                {activeTab === 'stage6' && (
                  <div className="space-y-4">
                    
                    {/* Compliance Grade progress widget */}
                    <div className="bg-zinc-950 rounded-xl border border-zinc-850 p-4 shrink-0 flex items-center space-x-4">
                      <div className="relative w-12 h-12">
                        <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                          <circle r="15.915" cx="18" cy="18" fill="transparent" stroke="#18181b" strokeWidth="4" />
                          <circle r="15.915" cx="18" cy="18" fill="transparent" stroke="#14b8a6" strokeWidth="4" strokeDasharray={`${overallComplianceScore} ${100 - overallComplianceScore}`} />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-bold text-zinc-100">{overallComplianceScore}%</div>
                      </div>
                      <div>
                        <span className="text-[8px] font-mono text-zinc-500 uppercase leading-none block">Record Index Accuracy</span>
                        <h5 className="text-[11px] font-mono font-bold text-teal-450 uppercase leading-none mt-1">
                          {overallComplianceScore >= 90 ? 'RELIABLE EXCEEDS STANDARDS' : 'PARTIAL INTEGRITY GAP'}
                        </h5>
                      </div>
                    </div>

                    {/* Interactive self-audit checkboxes stack */}
                    <div className="space-y-2">
                      <span className="text-[9px] uppercase font-mono text-zinc-550 block font-bold leading-none">Evidentiary Mandates Check</span>
                      <div className="space-y-2 max-h-72 overflow-y-auto pr-0.5 no-scrollbar">
                        {auditChecklist.map((item) => (
                          <div 
                            key={item.id}
                            onClick={() => toggleAuditCheckitem(item.id)}
                            className="bg-zinc-950 hover:bg-zinc-90 w p-3 border border-zinc-855 rounded-xl cursor-pointer select-none transition flex items-start gap-2.5"
                          >
                            <input 
                              type="checkbox" 
                              checked={item.status === 'COMPLIANT'} 
                              readOnly 
                              className="mt-0.5 cursor-pointer accent-teal-500 rounded border-zinc-800"
                            />
                            <div className="font-sans text-[11px]">
                              <span className="text-[8px] font-mono text-zinc-500 uppercase block">{item.section}</span>
                              <p className="font-semibold text-zinc-300 leading-tight mt-0.5">{item.description}</p>
                              <p className="text-[10px] text-zinc-500 italic mt-1 leading-snug">Proof: {item.verificationEvidence}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Clerk seal verification action button */}
                    <div className="pt-2">
                      <button
                        onClick={() => setNotaryCertified(prev => !prev)}
                        className={`w-full py-2.5 rounded-xl text-xs font-mono uppercase font-bold tracking-wider transition relative overflow-hidden flex items-center justify-center space-x-2 border cursor-pointer ${
                          notaryCertified 
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                            : 'bg-zinc-950 hover:bg-zinc-900 border-zinc-855 text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>{notaryCertified ? 'Sealed and Validated' : 'Apply Davidson Notary Signoff'}</span>
                      </button>
                    </div>

                  </div>
                )}

              </div>
            </div>

          </div>

        </main>

        {/* Dynamic Slidout Gemini AI assistant drawer */}
        <aside className={`fixed lg:relative top-16 lg:top-0 right-0 h-[calc(100vh-64px)] bg-zinc-900 border-l border-zinc-850 flex flex-col transition-all duration-300 z-40 shrink-0 ${
          isChatOpen ? 'w-[420px] translate-x-0' : 'w-0 translate-x-full lg:hiddenPointer invisible'
        }`}>
          {isChatOpen && (
            <div className="flex-1 flex flex-col p-5 h-full overflow-hidden relative select-text">
              {/* Header inside side assistant shelf */}
              <div className="flex items-center justify-between pb-3.5 border-b border-zinc-850 shrink-0">
                <div className="flex items-center space-x-2">
                  <Brain className="w-4.5 h-4.5 text-teal-400" />
                  <span className="text-xs font-bold font-mono text-zinc-150 uppercase tracking-widest">Active Stage AI Chat</span>
                </div>
                <button
                  onClick={() => setIsChatOpen(false)}
                  className="p-1 hover:bg-zinc-850 rounded-lg text-zinc-500 hover:text-zinc-300 transition cursor-pointer"
                  title="Close Assistant Panel"
                >
                  <ChevronDown className="w-4 h-4 transform rotate-90" />
                </button>
              </div>

              {/* Mount the pre-built Gemini Workbench Chat directly inside sidepanel */}
              <div className="flex-1 overflow-y-auto no-scrollbar py-3 min-h-0">
                <GeminiChat 
                  onLoadToSandbox={() => {}} 
                  setActiveTab={setActiveTab} 
                />
              </div>
            </div>
          )}
        </aside>

      </div>
    </div>
  );
}
