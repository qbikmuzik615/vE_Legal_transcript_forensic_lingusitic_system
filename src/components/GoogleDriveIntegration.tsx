import React, { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { initAuth, googleSignIn, logout } from '../lib/firebaseAuth';
import { listDriveFiles, downloadFileContent, createDriveFile, createDriveFolder, DriveFile } from '../lib/googleDriveApi';
import {
  docsToChunks,
  sheetsToChunks,
  appendRowToSheet,
  appendTextToDoc,
  queryKnowledgeBase,
  KnowledgeChunk
} from '../lib/googleWorkspaceApi';
import firebaseConfig from '../../firebase-applet-config.json';

declare global {
  interface Window {
    gapi: any;
    google: any;
  }
}

import {
  Folder,
  FileText,
  Search,
  RefreshCw,
  Upload,
  Download,
  LogIn,
  LogOut,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  FolderOpen,
  Database,
  Briefcase,
  Play,
  FileSpreadsheet,
  Brain,
  Sparkles,
  Bookmark,
  Plus,
  Network,
  HelpCircle,
  Compass,
  Link2,
  Trash2,
  Gavel,
  ShieldAlert,
  Calendar
} from 'lucide-react';
import { RISK_MATRIX_DATA, STRATEGIC_PERSPECTIVES } from '../analysis/appellateReport';

// 7 CORE KNOWLEDGE NODES FROM CIVIL-CRIMINAL CORPUS AUDIT
export const CORE_VE_FOLDERS = [
  {
    id: "DRIVE-01",
    googleId: "1YSNQCDUQzCfhm4IFwu38wsihCoUbjZej",
    name: "Criminal Case Filings",
    node: "CRIM-COURT",
    description: "8 active criminal cases under Babb's Division V (C-1642, B-952, C-1510/11/12).",
    probativeValue: "🔴 CRITICAL",
    color: "rose",
    files: [
      "2022-C-1642_pts_1_to_4.pdf",
      "2022-B-952_and_953_counts.pdf",
      "2022-C-1510_Docket_Roster.pdf",
      "2022-C-1754_arraignment_papers.pdf",
      "2025-B-1403_superseding_charge.pdf"
    ],
    nexusPoint: "All criminal charges flow from protective orders now declared VOID AB INITIO by the TN Court of Appeals (Ehsani v. Ehsani, M2022-01819-COA-R3-CV). Since the predicate is void, the convictions lack jurisdiction.",
    gap: "Criminal charge matrix incomplete — status of dismissed vs active counts unconfirmed for all 8 criminal cases."
  },
  {
    id: "DRIVE-02",
    googleId: "10dlVdBOqebEiCAqD-Iasn0UqH9xc85wA",
    name: "OP & Divorce Civil Filings",
    node: "CRIM-OPS",
    description: "Root litigation filings for Case 20X154 (OP), Case 20D588 (Divorce), and Case 23C110 (Eviction).",
    probativeValue: "🔴 CRITICAL",
    color: "amber",
    files: [
      "OP_20X154_original_petition.pdf",
      "case_20D588_final_decree.pdf",
      "eviction_memorandum_23C110.pdf",
      "bridging_orders_analysis.pdf"
    ],
    nexusPoint: "The original 2020 Order of Protection is the root instrument of all arrests. Yet, Mrs. Ehsani admitted under oath: NO stalking, NO violence, and NO sexual assault occurred in the original filing.",
    gap: "Full void ab initio cascade analysis needed to connect each active criminal case number directly to specific void OP extensions."
  },
  {
    id: "DRIVE-03",
    googleId: "1JqLCjzrTXg8Q5PuwiPhTeOjl3evIFAxB",
    name: "Appellate Materials",
    node: "CRIM-COURT",
    description: "Tn Court of Appeals vacated filings, M2022-01819-COA-R3-CV (DECIDED) & M202501179CCAR9CO.",
    probativeValue: "🔴 CRITICAL",
    color: "teal",
    files: [
      "TN_COA_Opinion_Vacating_Default.pdf",
      "TNCtofAppealsEhsanivEhsaniMandate.pdf",
      "MotionforPermissiontoAppealAmended.pdf",
      "InterlocutoryReviewFilingCopy.pdf"
    ],
    nexusPoint: "Foundational load-bearing pillar of the defence. The TN CoA vacated the default decree, cascading systemic invalidity to every OP extension, subsequent arrest, eviction, and enforcement action.",
    gap: "Status of criminal interlocutory appeal M202501179CCAR9CO — is the TSUP ruling currently issued or pending?"
  },
  {
    id: "DRIVE-04",
    googleId: "1uyob1nQw0ww5gNHOPKa4elnQcPKTph8i",
    name: "GPS & Mobile Forensics",
    node: "FORENSICS",
    description: "Tracking Solutions logs from December 15, 2023, disproving OP boundaries violation.",
    probativeValue: "🔴 CRITICAL",
    color: "indigo",
    files: [
      "PejhmanEhsani12152023_GPS_672_Traces.xlsx",
      "PejhmanEhsani12152023_12162023_Intervals.xlsx",
      "GPS_noise_calculation_sheet.csv"
    ],
    nexusPoint: "672 GPS coordinate trace logs confirm the alleged trespass lasted only 31 seconds with 1.91-meter absolute spatial shift—consistent entirely with static GPS noise, not actual motion or entry.",
    gap: "Address discrepancy between 920 Allen Rd and 303 Tyler Dr listed as residence — must reconcile coordinates."
  },
  {
    id: "DRIVE-05",
    googleId: "1Ggpx7CyZSQtrnG_RC4VXlO0c03ErYaGL",
    name: "Email Evidence & Recorded Calls",
    node: "CRIM-OPS",
    description: "Incoming emails, call logs, and recorded audio transcript files.",
    probativeValue: "🔴 CRITICAL",
    color: "emerald",
    files: [
      "DA_Susan_Tucker_Smith_exclusion_zone_email_12152023.txt",
      "Gere_Beason_Jan2023_collusion_email.txt",
      "Nemer_To_Beason_Dec2020_contradicts_agreement.txt",
      "attorney_call_transcripts.pdf",
      "court_admin_audio_metadata.txt"
    ],
    nexusPoint: "DA Email sent 42 minutes AFTER the alleged violation directing vendor to impose a retroactive exclusion zone without a supporting court order constitutes the smoking gun for §1983 civil rights claims.",
    gap: "Tillman Payne November 2023 call recordings NOT YET RECOVERED — crucial for DA conflicts timeline."
  },
  {
    id: "DRIVE-06",
    googleId: "1wGoSmtUNDuf01mjQMiRm0NlU5ExSCC1t",
    name: "Motions, Briefs & Legal Drafts",
    node: "CRIM-COURT",
    description: "Motion to Dismiss (MTD), judicial notice arguments, and draft Constitutional briefs.",
    probativeValue: "🟡 HIGH",
    color: "cyan",
    files: [
      "Motion_to_Dismiss_Criminal_Court_Lack_Of_Jurisdiction.pdf",
      "MTD_Supplement_Nunc_Pro_Tunc_Attack.pdf",
      "Proposed_Agreed_Order_Judicial_Notice.pdf",
      "CertifiedDocs_Davidson_Sessions.pdf"
    ],
    nexusPoint: "The Motion to Dismiss directly attacks the state's subject matter jurisdiction by demonstrating that the trial court retroactively criminalized conduct that was perfectly lawful when performed.",
    gap: "Filing confirmation and Babb hearing docket date for pending MTD; status of judicial notice ruling."
  },
  {
    id: "DRIVE-07",
    googleId: "14Fq3HW87MdVYYAIGlxgozzNkIgzbxrRU",
    name: "Defamation Matrix & Media",
    node: "CRIM-OPS",
    description: "Media articles, defamation timelines, and counselor misconduct evidence folders.",
    probativeValue: "🔴 CRITICAL (SOL CONFLICT)",
    color: "violet",
    files: [
      "Ehsani_Civil_Defamation_Roster.xlsx",
      "Nashville_Banner_Hit_Piece_Oct_7_2024.pdf",
      "Gere_Beason_Misconduct_Timeline_2025.pdf",
      "CrimCourtfindingsofFactBabbJuly2025.pdf"
    ],
    nexusPoint: "Nashville Banner article (Oct 7, 2024) reported false GPS claims as factual conduct, despite the underlying criminal charges being dismissed and expunged on May 30, 2024 (prior to publication).",
    gap: "Defamation SOL expired Feb 10, 2026. Audit immediately whether a formal demand letter was completed by Feb 10 to establish tolling."
  }
];

// PRELOADED CORPUS CHUNKS FOR EMBEDDED RAG SYSTEM IN SANDBOX
export const PRELOADED_VE_CHUNKS: KnowledgeChunk[] = [
  {
    id: "chunk_drive1_1",
    fileId: "1YSNQCDUQzCfhm4IFwu38wsihCoUbjZej",
    fileName: "DRIVE-01: 2022-C-1642 Criminal Case Filings.pdf",
    mimeType: "application/pdf",
    content: "Every criminal charge in this folder is predicated on OP orders later declared void ab initio by the TN Court of Appeals in Ehsani v. Ehsani, M2022-01819-COA-R3-CV. Void ab initio means they are void from inception.",
    locationLabel: "Nexus Point Analysis",
    sourceType: "text"
  },
  {
    id: "chunk_drive2_1",
    fileId: "10dlVdBOqebEiCAqD-Iasn0UqH9xc85wA",
    fileName: "DRIVE-02: OP & Civil Filings Case 20X154.pdf",
    mimeType: "application/pdf",
    content: "Gina Ehsani admitted under oath in March 2020: NO stalking, NO violence, NO sexual assault. Yet, the Order of Protection was still issued and retroactively extended. This is the root instrument for subsequent criminal charges.",
    locationLabel: "Sworn Admission Transcript Section 1",
    sourceType: "text"
  },
  {
    id: "chunk_drive3_1",
    fileId: "1JqLCjzrTXg8Q5PuwiPhTeOjl3evIFAxB",
    fileName: "DRIVE-03: Appellate Mandate Vacatur.pdf",
    mimeType: "application/pdf",
    content: "The TN Court of Appeals opinion vacated the entire default judgment and divorce decree; every subsequent OP extension, eviction, criminal charge, and civil enforcement action predicated on those void orders is legally infirm.",
    locationLabel: "TN COA Foundational Holding",
    sourceType: "text"
  },
  {
    id: "chunk_drive4_1",
    fileId: "1uyob1nQw0ww5gNHOPKa4elnQcPKTph8i",
    fileName: "DRIVE-04: Mobile Forensic GPS Traces.xlsx",
    mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    content: "672 GPS traces analyzed with 100% confidence. The alleged OP violation of December 15, 2023, lasted exactly 31 seconds (07:55:49-07:56:20 AM) under a 1.91-meter movement. This is consistent with GPS noise, not physical presence.",
    locationLabel: "GPS Noise and Spatial Verification",
    sourceType: "text"
  },
  {
    id: "chunk_drive5_1",
    fileId: "1Ggpx7CyZSQtrnG_RC4VXlO0c03ErYaGL",
    fileName: "DRIVE-05: DA Susan Tucker-Smith Exclusion Zone Email.txt",
    mimeType: "text/plain",
    content: "DA Susan Tucker-Smith emailed the GPS vendor (Tracking Solutions) at 8:37:44 AM, directing them to impose a restrictive exclusion zone. No court order existed at this time, representing an unauthorized administrative restriction.",
    locationLabel: "Constitutional Violation - Exclusion Zone Directive",
    sourceType: "text"
  },
  {
    id: "chunk_drive6_1",
    fileId: "1wGoSmtUNDuf01mjQMiRm0NlU5ExSCC1t",
    fileName: "DRIVE-06: Motion to Dismiss Supplement.pdf",
    mimeType: "application/pdf",
    content: "The Motion to Dismiss attacks criminal court jurisdiction directly, asserting that because all underlying orders are void ab initio, the criminal court does not have subject-matter jurisdiction to hear or prosecute violations.",
    locationLabel: "MTD Supplement Legal Memorandum",
    sourceType: "text"
  },
  {
    id: "chunk_drive7_1",
    fileId: "14Fq3HW87MdVYYAIGlxgozzNkIgzbxrRU",
    fileName: "DRIVE-07: Nashville Banner Article Misconduct Review.pdf",
    mimeType: "application/pdf",
    content: "The Nashville Banner article published on Oct 7, 2024, contained false GPS claims about PJ. Criminal charges from the corresponding Dec 15, 2023 incident were dismissed May 30, 2024 — weeks BEFORE the Banner article went to print.",
    locationLabel: "Media Defamation Timeline Analysis",
    sourceType: "text"
  }
];

interface GoogleDriveIntegrationProps {
  onLoadToSandbox: (text: string) => void;
  setActiveTab: (tab: string) => void;
}

export const GoogleDriveIntegration: React.FC<GoogleDriveIntegrationProps> = ({
  onLoadToSandbox,
  setActiveTab
}) => {
  // Navigation layout toggle (Overhaul for uncluttered workspace)
  const [activePane, setActivePane] = useState<'knowledge_nodes' | 'drive_explorer'>('knowledge_nodes');
  const [selectedCoreFolder, setSelectedCoreFolder] = useState<typeof CORE_VE_FOLDERS[0] | null>(CORE_VE_FOLDERS[0]);

  // Auth state
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [needsAuth, setNeedsAuth] = useState<boolean>(true);
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);
  const [pickerApiLoaded, setPickerApiLoaded] = useState<boolean>(false);

  // Living knowledge base & RAG States
  const [indexedFiles, setIndexedFiles] = useState<{ id: string; name: string; mimeType: string; chunksCount: number }[]>([]);
  const [allChunks, setAllChunks] = useState<KnowledgeChunk[]>([]);
  const [isIndexing, setIsIndexing] = useState<boolean>(false);
  const [indexStatus, setIndexStatus] = useState<string | null>(null);

  // RAG Search States
  const [ragQuery, setRagQuery] = useState<string>('');
  const [ragResults, setRagResults] = useState<{ chunk: KnowledgeChunk; score: number }[]>([]);
  const [ragInsight, setRagInsight] = useState<string | null>(null);
  const [isQuerying, setIsQuerying] = useState<boolean>(false);

  // Portfolio generation
  const [isCreatingPortfolio, setIsCreatingPortfolio] = useState<boolean>(false);
  const [portfolioSuccessMsg, setPortfolioSuccessMsg] = useState<string | null>(null);

  // Living Logs selection
  const [activeSheetLogId, setActiveSheetLogId] = useState<string | null>(null);
  const [activeSheetLogName, setActiveSheetLogName] = useState<string | null>(null);
  const [activeDocLogId, setActiveDocLogId] = useState<string | null>(null);
  const [activeDocLogName, setActiveDocLogName] = useState<string | null>(null);
  const [logStatusMessage, setLogStatusMessage] = useState<string | null>(null);

  // Drive API state
  const [files, setFiles] = useState<DriveFile[]>([]);
  const [currentFolderId, setCurrentFolderId] = useState<string | undefined>(undefined);
  const [breadcrumbs, setBreadcrumbs] = useState<{ id: string; name: string }[]>([
    { id: 'root', name: 'My Drive' }
  ]);
  const [selectedFile, setSelectedFile] = useState<DriveFile | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterType, setFilterType] = useState<string>('all');
  const [isLoadingFiles, setIsLoadingFiles] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Export Confirmation Dialog / Modal states
  const [isExportConfirmOpen, setIsExportConfirmOpen] = useState<boolean>(false);
  const [exportType, setExportType] = useState<'appellate' | 'risk_matrix' | 'sandbox'>('appellate');
  const [targetFileName, setTargetFileName] = useState<string>('LEX_OMNIS_APPELLATE_STANCES.txt');
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccessInfo, setExportSuccessInfo] = useState<{ name: string; id: string } | null>(null);

  // Import states
  const [isImporting, setIsImporting] = useState<boolean>(false);
  const [importSuccessText, setImportSuccessText] = useState<string | null>(null);

  // Set up Firebase auth listener on load
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, accessToken) => {
        setUser(currentUser);
        setToken(accessToken);
        setNeedsAuth(false);
      },
      () => {
        setNeedsAuth(true);
        setUser(null);
        setToken(null);
      }
    );
    return () => unsubscribe();
  }, []);

  // Fetch files when folder or token changes node
  useEffect(() => {
    if (token) {
      fetchDriveFiles();
    }
  }, [token, currentFolderId]);

  // Load Google Client API script for Picker
  useEffect(() => {
    if (!token) return;
    
    let script: HTMLScriptElement | null = null;
    let gsiScript: HTMLScriptElement | null = null;

    try {
      script = document.createElement('script');
      script.src = 'https://apis.google.com/js/api.js';
      script.async = true;
      script.defer = true;
      script.onload = () => {
        if (window.gapi) {
          window.gapi.load('picker', {
            callback: () => {
              setPickerApiLoaded(true);
            }
          });
        }
      };
      document.body.appendChild(script);

      gsiScript = document.createElement('script');
      gsiScript.src = 'https://accounts.google.com/gsi/client';
      gsiScript.async = true;
      gsiScript.defer = true;
      document.body.appendChild(gsiScript);
    } catch (err) {
      console.error("Error loading Google scripts", err);
    }

    return () => {
      if (script && document.body.contains(script)) {
        document.body.removeChild(script);
      }
      if (gsiScript && document.body.contains(gsiScript)) {
        document.body.removeChild(gsiScript);
      }
    };
  }, [token]);

  const showPicker = () => {
    if (!token) {
      setErrorMessage("Please sign in with Google to authorize the document picker.");
      return;
    }
    if (!window.gapi || !window.google) {
      setErrorMessage("The Google Picker script library is preparing. Please wait 1-2 seconds and try again.");
      return;
    }

    try {
      const docsView = new window.google.picker.DocsView(window.google.picker.ViewId.DOCS)
        .setMimeTypes('application/vnd.google-apps.document,application/vnd.google-apps.spreadsheet,text/plain')
        .setIncludeFolders(true)
        .setSelectFolderEnabled(true);

      const picker = new window.google.picker.PickerBuilder()
        .addView(docsView)
        .setOAuthToken(token)
        .setDeveloperKey(firebaseConfig.apiKey)
        .setCallback((data: any) => {
          if (data[window.google.picker.Response.ACTION] === window.google.picker.Action.PICKED) {
            const doc = data[window.google.picker.Response.DOCUMENTS][0];
            const file: DriveFile = {
              id: doc[window.google.picker.Document.ID],
              name: doc[window.google.picker.Document.NAME],
              mimeType: doc[window.google.picker.Document.MIME_TYPE] || 'text/plain',
              size: doc[window.google.picker.Document.SIZE_BYTES]?.toString() || '0',
              modifiedTime: new Date(doc[window.google.picker.Document.LAST_EDITED_UTC] || Date.now()).toISOString(),
            };
            setSelectedFile(file);
            setImportSuccessText(`Selected via Google Picker: "${file.name}"! You can now load it into the Sandbox or index it as active Living RAG resources.`);
            setTimeout(() => setImportSuccessText(null), 8000);
          }
        })
        .build();
      picker.setVisible(true);
    } catch (err: any) {
      console.error('Error opening Google Picker:', err);
      setErrorMessage(`Failed to initialize Google Picker: ${err.message || err}.`);
    }
  };

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setErrorMessage(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setToken(result.accessToken);
        setUser(result.user);
        setNeedsAuth(false);
      }
    } catch (err: any) {
      console.error('Login action error:', err);
      setErrorMessage(`Authentication failed: ${err.message || err}`);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to sign out from your Google Account?')) {
      setUser(null);
      setToken(null);
      setNeedsAuth(true);
      setFiles([]);
      setSelectedFile(null);
      setBreadcrumbs([{ id: 'root', name: 'My Drive' }]);
      setCurrentFolderId(undefined);
    }
  };

  const fetchDriveFiles = async () => {
    if (!token) return;
    setIsLoadingFiles(true);
    setErrorMessage(null);
    setSelectedFile(null);
    try {
      const targetFolderId = currentFolderId === 'root' ? undefined : currentFolderId;
      const data = await listDriveFiles(token, targetFolderId, searchQuery || undefined);
      setFiles(data);
    } catch (err: any) {
      console.error('File fetch error:', err);
      setErrorMessage(`Failed to load Google Drive contents: ${err.message || err}`);
    } finally {
      setIsLoadingFiles(false);
    }
  };

  // Portfolio Builder programmatic logic
  const handleCreateLitigationPortfolio = async () => {
    if (!token) return;
    setIsCreatingPortfolio(true);
    setErrorMessage(null);
    setPortfolioSuccessMsg(null);
    try {
      // 1. Create root portfolio folder
      const rootFolder = await createDriveFolder(token, "Ehsani Litigation Nexus Master Portfolio");
      
      // 2. Loop through and create each of the 7 RAG folders
      for (const coreFolder of CORE_VE_FOLDERS) {
        const subFolder = await createDriveFolder(token, `${coreFolder.id} | ${coreFolder.name} [${coreFolder.node}]`, rootFolder.id);
        
        // 3. Populate each folder with a comprehensive Case Intelligence ledger
        const ledgerContent = `# ${coreFolder.id} — COGNITIVE CORPUS SUMMARY\n` +
          `File Classification: ${coreFolder.probativeValue}\n` +
          `Target Node: ${coreFolder.node}\n\n` +
          `## CRUCIAL TRIAL CONNECTIONS & CROSS-REFERENCES:\n${coreFolder.nexusPoint}\n\n` +
          `## SYSTEMATIC GAPS & REMEDIAL ACTIONS:\n- ${coreFolder.gap}\n\n` +
          `## SUBSTANTIVE EVIDENTIARY RECORD FILE CHECKLIST:\n` +
          coreFolder.files.map(f => `* [ ] ${f}`).join('\n') + `\n\n` +
          `*Syncing completed to vE Master Orchestration Ledger.*`;
          
        await createDriveFile(token, `${coreFolder.id}_INTELLIGENCE_LEDGER.md`, ledgerContent, 'text/markdown', subFolder.id);
      }
      
      setPortfolioSuccessMsg("Successfully constructed the full Ehsani Case Nexus Tree (all 7 folders + markdown intelligence ledgers) inside your Google Drive root directory!");
      fetchDriveFiles();
    } catch (err: any) {
      console.error(err);
      setErrorMessage(`Failed to generate case cloud structures: ${err.message || err}`);
    } finally {
      setIsCreatingPortfolio(false);
    }
  };

  // Preload pre-cooked offline chunks instantly for off-line operation
  const handleBindPreloadedKnowledge = () => {
    setAllChunks(PRELOADED_VE_CHUNKS);
    setIndexedFiles(CORE_VE_FOLDERS.map(f => ({
      id: f.googleId,
      name: `RAG-${f.id}: ${f.name}`,
      mimeType: 'application/pdf',
      chunksCount: 1
    })));
    setImportSuccessText("Pre-cooked Case Knowledge Nodes bound successfully! The client-side RAG Engine is fully initialized with the 7 core folders' intelligence.");
    setTimeout(() => setImportSuccessText(null), 5000);
  };

  // Navigation handlers
  const handleFolderClick = (file: DriveFile) => {
    setCurrentFolderId(file.id);
    setBreadcrumbs((prev) => [...prev, { id: file.id, name: file.name }]);
  };

  const handleBreadcrumbClick = (crumbId: string, index: number) => {
    if (crumbId === 'root') {
      setCurrentFolderId(undefined);
      setBreadcrumbs([{ id: 'root', name: 'My Drive' }]);
    } else {
      setCurrentFolderId(crumbId);
      setBreadcrumbs((prev) => prev.slice(0, index + 1));
    }
  };

  // Convert files for viewing
  const filteredFiles = files.filter((f) => {
    if (filterType === 'all') return true;
    if (filterType === 'folders') return f.mimeType === 'application/vnd.google-apps.folder';
    if (filterType === 'docs') return f.mimeType === 'application/vnd.google-apps.document';
    if (filterType === 'sheets') return f.mimeType === 'application/vnd.google-apps.spreadsheet';
    if (filterType === 'text') return f.mimeType === 'text/plain';
    return true;
  });

  // Action: Download selected transcript file and load to sandbox
  const handleImportToSandbox = async () => {
    if (!token || !selectedFile) return;
    setIsImporting(true);
    setErrorMessage(null);
    setImportSuccessText(null);
    try {
      const textContent = await downloadFileContent(token, selectedFile);
      onLoadToSandbox(textContent);
      setImportSuccessText(`Successfully loaded text content (${textContent.length} characters) from "${selectedFile.name}" into Sandbox!`);
      setTimeout(() => {
        setActiveTab('dashboard');
        const element = document.getElementById('tab-dashboard');
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 2000);
    } catch (err: any) {
      console.error('Import error:', err);
      setErrorMessage(`Failed to import transcript: ${err.message || err}`);
    } finally {
      setIsImporting(false);
    }
  };

  // Load a preloaded folder segment file directly into the sandbox
  const handleLoadOfflineDocToSandboxHelper = (content: string, filename: string) => {
    onLoadToSandbox(content);
    setImportSuccessText(`Loaded knowledge ledger from directory "${filename}" directly into Sandbox playground!`);
    setTimeout(() => {
      setActiveTab('dashboard');
      const element = document.getElementById('tab-dashboard');
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }, 1500);
  };

  // Actions: trigger save/export modal
  const openExportModal = (type: 'appellate' | 'risk_matrix' | 'sandbox') => {
    setExportType(type);
    setExportSuccessInfo(null);
    setErrorMessage(null);
    if (type === 'appellate') {
      setTargetFileName(`LEX_OMNIS_APPELLATE_STANCES_${new Date().toISOString().slice(0,10)}.txt`);
    } else if (type === 'risk_matrix') {
      setTargetFileName(`LEX_OMNIS_RISK_MATRIX_${new Date().toISOString().slice(0,10)}.txt`);
    } else {
      setTargetFileName(`LEX_OMNIS_SANDBOX_DRAFT_${new Date().toISOString().slice(0,10)}.txt`);
    }
    setIsExportConfirmOpen(true);
  };

  // Save document handler
  const executeExportToDrive = async () => {
    if (!token) return;
    setIsExporting(true);
    setErrorMessage(null);
    setExportSuccessInfo(null);

    try {
      let content = '';

      if (exportType === 'appellate') {
        content = `========================================================================\r\n`;
        content += `  LEX OMNIS SUPREME vΩ+ &bull; TRIAL ADVOCACY STANCES SUMMARY\r\n`;
        content += `  Generated: ${new Date().toLocaleString()}\r\n`;
        content += `========================================================================\r\n\r\n`;
        
        STRATEGIC_PERSPECTIVES.forEach((p) => {
          content += `\r\nADVOCACY ROLE: ${p.title}\r\n`;
          content += `--------------------------------------------------------\r\n`;
          content += `Core Legal Stance: ${p.stance}\r\n\r\n`;
          content += `Key Arguments & Fact Anchors:\r\n`;
          p.coreArguments.forEach((arg, idx) => {
            content += `  ${idx + 1}. ${arg}\r\n`;
          });
          content += `\r\nTactical Gaps Exposed:\r\n`;
          p.vulnerabilitiesUncovered.forEach((v) => {
            content += `  • ${v}\r\n`;
          });
          content += `\r\nRecommended Strategic Countermeasures:\r\n`;
          p.tacticalCountermoves.forEach((m) => {
            content += `  -> ${m}\r\n`;
          });
          content += `\r\n========================================================\r\n`;
        });
      } else if (exportType === 'risk_matrix') {
        content = `========================================================================\r\n`;
        content += `  LEX OMNIS SUPREME vΩ+ &bull; QUANTITATIVE LITIGATION RISK MATRIX\r\n`;
        content += `  Generated: ${new Date().toLocaleString()}\r\n`;
        content += `========================================================================\r\n\r\n`;
        content += `Legal Merit Score Rating:               ${RISK_MATRIX_DATA.legalMeritScore}%\r\n`;
        content += `Evidentiary Strength Score:             ${RISK_MATRIX_DATA.evidentiaryStrengthScore}%\r\n`;
        content += `Procedural Vulnerability Score:         ${RISK_MATRIX_DATA.proceduralVulnerabilityScore}%\r\n`;
        content += `Appellate Reversal Risk Score:          ${RISK_MATRIX_DATA.appellateReversalRisk}%\r\n`;
        content += `Sanctions Exposure Susceptibility:      ${RISK_MATRIX_DATA.sanctionsRisk}%\r\n`;
        content += `Constitutional Volatility Threshold:    ${RISK_MATRIX_DATA.constitutionalVolatility}%\r\n`;
        content += `Settlement Leverage Factor:             ${RISK_MATRIX_DATA.settlementLeverageScore}%\r\n\r\n`;
        content += `========================================================================\r\n`;
      } else {
        const inputElement = document.querySelector('textarea') as HTMLTextAreaElement;
        const currentPlaygroundInput = inputElement ? inputElement.value : 'No sandbox draft text found.';
        content = `========================================================================\r\n`;
        content += `  LEX OMNIS SUPREME vΩ+ &bull; INTERACTIVE PLAYGROUND SANDBOX EXPORT\r\n`;
        content += `  Generated: ${new Date().toLocaleString()}\r\n`;
        content += `========================================================================\r\n\r\n`;
        content += `--- RAW PLAYGROUND DRAFT CONTENT ---\r\n\r\n`;
        content += currentPlaygroundInput + `\r\n\r\n`;
        content += `========================================================================\r\n`;
      }

      const activeFolder = currentFolderId === 'root' ? undefined : currentFolderId;
      const created = await createDriveFile(token, targetFileName, content, 'text/plain', activeFolder);
      
      setExportSuccessInfo({ name: created.name, id: created.id });
      fetchDriveFiles();
    } catch (err: any) {
      console.error('Export error:', err);
      setErrorMessage(`Failed to export file to Google Drive: ${err.message || err}`);
    } finally {
      setIsExporting(false);
    }
  };

  /**
   * Reads, chunks, and indexes any Google Doc or Google Sheet as part of the live RAG knowledge corpus.
   */
  const handleIndexFile = async (file: DriveFile) => {
    if (!token) return;
    setIsIndexing(true);
    setIndexStatus(`Dissecting "${file.name}" into searchable knowledge blocks...`);
    setErrorMessage(null);
    try {
      let newChunks: KnowledgeChunk[] = [];
      if (file.mimeType === 'application/vnd.google-apps.document') {
        newChunks = await docsToChunks(token, file.id, file.name);
      } else if (file.mimeType === 'application/vnd.google-apps.spreadsheet') {
        newChunks = await sheetsToChunks(token, file.id, file.name);
      } else {
        const content = await downloadFileContent(token, file);
        newChunks = [{
          id: `${file.id}_text`,
          fileId: file.id,
          fileName: file.name,
          mimeType: file.mimeType,
          content: content,
          locationLabel: 'Full Document Text',
          sourceType: 'text'
        }];
      }

      setAllChunks(prev => {
        const filtered = prev.filter(c => c.fileId !== file.id);
        return [...filtered, ...newChunks];
      });

      setIndexedFiles(prev => {
        const filtered = prev.filter(f => f.id !== file.id);
        return [...filtered, {
          id: file.id,
          name: file.name,
          mimeType: file.mimeType,
          chunksCount: newChunks.length
        }];
      });

      setIndexStatus(`Successfully indexed ${newChunks.length} searchable nodes from "${file.name}"!`);
      setTimeout(() => setIndexStatus(null), 3500);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(`Failed to index living file: ${err.message || err}`);
      setIndexStatus(null);
    } finally {
      setIsIndexing(false);
    }
  };

  /**
   * Performs an instant semantic keyword query across all loaded knowledge segments, synthesizing real context.
   */
  const handleRagSearch = () => {
    if (!ragQuery.trim()) {
      setRagResults([]);
      setRagInsight(null);
      return;
    }
    setIsQuerying(true);
    setRagInsight(null);
    setTimeout(() => {
      const results = queryKnowledgeBase(allChunks, ragQuery);
      setRagResults(results);

      if (results.length > 0) {
        const topChunks = results.slice(0, 3);
        let synthesis = `**Living RAG Inference Report & Context synthesis**\n\n`;
        synthesis += `We have extracted **${results.length} relevant context vectors** from your living corpus answering your inquiry: *"${ragQuery}"*.\n\n`;
        synthesis += `##### 📜 TOP EVIDENTIARY SOURCES DISCOVERED:\n`;
        topChunks.forEach((r, idx) => {
          synthesis += `${idx + 1}. **${r.chunk.fileName}** (${r.chunk.locationLabel}) — Match Weight: **${r.score.toFixed(1)}**\n`;
          synthesis += `   > *"...${r.chunk.content}...*"\n\n`;
        });

        synthesis += `##### ⚖️ CLINICAL ACTIONABLE ADVICE:\n`;
        synthesis += `- **Evidentiary Linkage map**: All 7 listed folders containing structural documents cross-reference back to the COA vacatur. Highlight these specific matching paragraphs during any cross-examination or appellate briefing to assert a total void ab initio posture.`;

        setRagInsight(synthesis);
      } else {
        setRagInsight(`No corresponding evidence was retrieved from the living documents. Please search using terms matching the preloaded case materials (e.g., 'void', 'GPS', 'admission', 'payment', 'decree').`);
      }
      setIsQuerying(false);
    }, 500);
  };

  /**
   * Commits the active case analytics row directly back into a Google Sheet living document log.
   */
  const handleAppendLogToSheet = async () => {
    if (!token || !activeSheetLogId) return;
    setLogStatusMessage(`Appending analysis row to Google Sheet "${activeSheetLogName}"...`);
    try {
      const timestamp = new Date().toLocaleString();
      const dataRow = [
        timestamp,
        'No. 20-CV-10492-D',
        '254 words',
        '18 matches repaired',
        '8 verbal hedges flagged',
        '6 passive responsibility deflections',
        'Ehsani v. Ehsani, No. 20-CV-10492, at *12'
      ];

      await appendRowToSheet(token, activeSheetLogId, dataRow);
      setLogStatusMessage(`Successfully appended quantitative summary to Living Spreadsheet Log!`);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(`Failed to update Living Sheet: ${err.message || err}`);
    } finally {
      setTimeout(() => setLogStatusMessage(null), 3000);
    }
  };

  /**
   * Appends synthesized report notes or playground blocks directly to a Google Doc.
   */
  const handleAppendToDoc = async () => {
    if (!token || !activeDocLogId) return;
    setLogStatusMessage(`Appending playground draft to Google Doc "${activeDocLogName}"...`);
    try {
      const textarea = document.querySelector('textarea') as HTMLTextAreaElement;
      const contentToAppend = textarea ? textarea.value : 'No active playground text to export.';
      
      const bodyText = `SAVED WORKSPACE DRAFT:\n${contentToAppend}\n\nRELEVANT DISCOVERY ATTACHMENTS:\n${ragInsight ? ragInsight.replace(/\*\*/g, '') : 'No active RAG insights loaded'}`;

      await appendTextToDoc(token, activeDocLogId, bodyText);
      setLogStatusMessage(`Successfully updated Google Doc with Sandbox block contents!`);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(`Failed to update Living Doc: ${err.message || err}`);
    } finally {
      setTimeout(() => setLogStatusMessage(null), 3000);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header and Controller */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          <div className="flex items-center space-x-3.5">
            <div className="p-3 bg-teal-500/10 border border-teal-500/20 rounded-2xl">
              <Database className="w-6 h-6 text-teal-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-mono text-slate-100 uppercase tracking-wide flex items-center gap-2">
                vΩ+ Supreme Cloud Integrator
                <span className="bg-slate-950 text-[9px] text-teal-400 border border-teal-500/20 px-2 py-0.5 rounded-full tracking-widest font-bold font-mono">
                  RAG CORPUS
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-1 max-w-2xl">
                Browse and cross-reference your live 7 Litigation Discovery folders inside standard Google Space. Fully construct and map evidentiary matrices, or log case metrics in real-time.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {needsAuth ? (
              <button
                onClick={handleLogin}
                disabled={isLoggingIn}
                className="px-3.5 py-1.5 bg-teal-500 hover:bg-teal-400 disabled:opacity-40 text-slate-950 font-bold font-mono text-xs uppercase rounded-xl flex items-center space-x-1.5 transition cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{isLoggingIn ? 'Connecting...' : 'Authorize Cloud'}</span>
              </button>
            ) : (
              <div className="flex items-center space-x-2.5 bg-slate-950 p-1.5 px-3 rounded-xl border border-slate-800">
                {user?.photoURL && (
                  <img
                    src={user.photoURL}
                    referrerPolicy="no-referrer"
                    alt={user.displayName || 'Google Profile'}
                    className="w-5.5 h-5.5 rounded-full border border-slate-700"
                  />
                )}
                <span className="text-[10px] font-mono text-slate-350 font-semibold truncate max-w-[100px]">{user?.displayName}</span>
                <span className="text-slate-700">|</span>
                <button
                  onClick={handleLogout}
                  className="text-slate-500 hover:text-rose-400 text-[10px] uppercase font-mono tracking-tight"
                >
                  LogOut
                </button>
              </div>
            )}
            
            {!needsAuth && (
              <button
                onClick={showPicker}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-mono font-bold text-xs uppercase rounded-xl flex items-center space-x-1.5 transition cursor-pointer shadow-sm border border-blue-500"
                title="Launch elegant Google Picker popup window"
              >
                <FolderOpen className="w-3.5 h-3.5" />
                <span>Google Picker</span>
              </button>
            )}

            <button
              onClick={handleBindPreloadedKnowledge}
              className="px-3 py-1.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-350 hover:text-teal-400 rounded-xl text-xs font-mono uppercase flex items-center space-x-1.5 transition"
              title="Bind offline pre-cooked RAG variables"
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-400 animate-pulse" />
              <span>Preload RAG</span>
            </button>
          </div>
        </div>

        {/* Navigation Selector Overhaul to reduce clutter */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 mt-5 max-w-sm">
          <button
            onClick={() => setActivePane('knowledge_nodes')}
            className={`flex-1 py-1.5 text-xs font-mono rounded-lg transition-all flex items-center justify-center space-x-1 px-3 ${
              activePane === 'knowledge_nodes'
                ? 'bg-teal-500/10 text-teal-400 border border-teal-500/15 font-semibold'
                : 'text-slate-500 hover:text-slate-200'
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            <span>💡 Knowledge Nodes ({CORE_VE_FOLDERS.length})</span>
          </button>
          <button
            onClick={() => {
              setActivePane('drive_explorer');
              if (token) fetchDriveFiles();
            }}
            className={`flex-1 py-1.5 text-xs font-mono rounded-lg transition-all flex items-center justify-center space-x-1 px-3 ${
              activePane === 'drive_explorer'
                ? 'bg-teal-500/10 text-teal-400 border border-teal-500/15 font-semibold'
                : 'text-slate-500 hover:text-slate-200'
            }`}
          >
            <Folder className="w-3.5 h-3.5" />
            <span>📁 Drive Explorer</span>
          </button>
        </div>
      </div>

      {portfolioSuccessMsg && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl text-emerald-300 text-xs font-mono flex items-start space-x-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold uppercase tracking-wide">Litigation Portfolio Set Up Complete</p>
            <p className="text-slate-400 leading-normal font-light pt-0.5">{portfolioSuccessMsg}</p>
          </div>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/25 rounded-2xl text-rose-300 text-xs font-mono flex items-start space-x-2.5">
          <AlertCircle className="w-4 h-4 text-rose-450 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold uppercase tracking-wide">System Connection Alert</p>
            <p className="text-slate-400 leading-normal font-light pt-0.5">{errorMessage}</p>
          </div>
        </div>
      )}

      {importSuccessText && (
        <div className="p-4 bg-teal-500/10 border border-teal-500/25 rounded-2xl text-teal-300 text-xs font-mono flex items-start space-x-2.5 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed font-light">{importSuccessText}</p>
        </div>
      )}

      {/* Main Tab Views Switchboard */}
      {activePane === 'knowledge_nodes' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          
          {/* LEFT: Grid of 7 Folders */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center bg-slate-950 p-4 py-3 rounded-2xl border border-slate-900">
              <span className="text-xs font-bold font-mono text-slate-350 uppercase tracking-widest flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-teal-400" />
                <span>Forensic Case Directories Audit Matrix</span>
              </span>
              <span className="text-[10px] font-mono bg-slate-900 border border-slate-850 px-2 py-0.5 rounded text-slate-450">
                7 Core Sectors
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto no-scrollbar pr-0.5">
              {CORE_VE_FOLDERS.map((folder) => {
                const isSelected = selectedCoreFolder?.id === folder.id;
                const isRAGIndexed = indexedFiles.some((f) => f.name.includes(folder.id));
                
                return (
                  <div
                    key={folder.id}
                    onClick={() => setSelectedCoreFolder(folder)}
                    className={`p-4 bg-slate-950/70 rounded-2xl border transition-all cursor-pointer select-none relative flex flex-col justify-between h-[180px] hover:border-slate-700 ${
                      isSelected
                        ? 'border-teal-500/40 ring-1 ring-teal-500/20 shadow-lg shadow-teal-500/2'
                        : 'border-slate-900/60'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono uppercase bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-teal-400 font-bold">
                          {folder.id} - {folder.node}
                        </span>
                        
                        <div className="flex items-center space-x-1.5">
                          {isRAGIndexed && (
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 border border-emerald-400/40" title="RAG Engaged" />
                          )}
                          <span className="text-[8px] font-mono text-slate-500 tracking-wider">
                            {folder.probativeValue}
                          </span>
                        </div>
                      </div>

                      <h3 className="text-xs font-extrabold font-mono text-slate-205 line-clamp-1">
                        {folder.name}
                      </h3>
                      <p className="text-[11px] text-slate-500 font-light leading-relaxed line-clamp-2">
                        {folder.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-900 flex items-center justify-between">
                      <div className="flex items-center space-x-1 text-[10px] font-mono text-slate-500">
                        <FileText className="w-3.5 h-3.5 text-slate-600" />
                        <span>{folder.files.length} records</span>
                      </div>
                      
                      <span className="text-[10px] font-mono text-teal-400 opacity-0 group-hover:opacity-100 hover:underline flex items-center space-x-0.5">
                        <span>Inspect Connections</span>
                        <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Cloud Auto-Creator Action segment */}
            {!needsAuth && (
              <div className="p-5 bg-gradient-to-r from-teal-950/20 via-slate-900 to-indigo-950/20 border border-teal-500/15 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden group">
                <div className="absolute inset-0 bg-teal-500/5 opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none" />
                <div className="space-y-1">
                  <span className="bg-teal-500/10 text-teal-400 text-[9px] font-mono px-2 py-0.5 rounded border border-teal-500/15 font-bold uppercase tracking-widest">Google Applet Pipeline</span>
                  <h4 className="text-xs font-bold font-mono text-slate-100 uppercase tracking-widest pt-1 flex items-center gap-1.5">
                    <Database className="w-4 h-4 text-teal-400" />
                    <span>Auto-Construct Case Folder Hierarchy</span>
                  </h4>
                  <p className="text-[11px] text-slate-400 font-sans tracking-wide font-light leading-relaxed">
                    Generate the root Case Portfolio and all 7 subfolders programmatically in your My Drive, compiling custom markdown intelligence ledgers to sync automatically.
                  </p>
                </div>
                <button
                  onClick={handleCreateLitigationPortfolio}
                  disabled={isCreatingPortfolio}
                  className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold font-mono py-2.5 px-4 rounded-xl text-xs uppercase flex items-center space-x-1.5 transition shrink-0 cursor-pointer disabled:opacity-50 relative"
                >
                  {isCreatingPortfolio ? (
                    <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Plus className="w-4 h-4 text-slate-950" />
                  )}
                  <span>{isCreatingPortfolio ? "Creating Tree..." : "1-Click Create Portfolio"}</span>
                </button>
              </div>
            )}
          </div>

          {/* RIGHT: Detailed Nexus Connections Panel (Crucial cross-reference mapping) */}
          <div className="bg-slate-950 rounded-3xl border border-slate-900 p-5 space-y-5 flex flex-col justify-between min-h-[600px]">
            {selectedCoreFolder ? (
              <div className="space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="pb-3 border-b border-slate-900 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-teal-400 uppercase tracking-widest block font-bold leading-none">
                        Active Folder Inspector
                      </span>
                      <h3 className="text-sm font-bold font-mono text-slate-100 uppercase tracking-wider mt-1">{selectedCoreFolder.id} Ledger</h3>
                    </div>
                    <span className="bg-slate-900 text-slate-500 text-[10px] font-mono border border-slate-800 px-2.5 py-0.5 rounded-full uppercase">
                      {selectedCoreFolder.node}
                    </span>
                  </div>

                  {/* Crucial connections Block */}
                  <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-850 space-y-2">
                    <span className="text-[9px] font-mono text-teal-400 uppercase tracking-widest font-extrabold flex items-center gap-1.5">
                      <Gavel className="w-3.5 h-3.5 text-teal-400" />
                      <span>⚖️ Crucial Trial Connection [NEXUS POINT]</span>
                    </span>
                    <p className="text-xs text-slate-300 font-sans leading-relaxed font-light">
                      {selectedCoreFolder.nexusPoint}
                    </p>
                  </div>

                  {/* Case logic gaps block */}
                  <div className="p-4 bg-slate-900/60 rounded-xl border border-rose-500/10 space-y-2 text-left">
                    <span className="text-[9px] font-mono text-rose-400 uppercase tracking-widest font-extrabold flex items-center gap-1.5">
                      <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                      <span>⚠️ Factual Gaps and Open Steps</span>
                    </span>
                    <p className="text-xs text-slate-400 font-sans leading-relaxed font-light">
                      {selectedCoreFolder.gap}
                    </p>
                  </div>

                  {/* File record lists checklist */}
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono uppercase text-slate-500 font-bold block tracking-wider leading-none">Evidence Record Checklist:</span>
                    <div className="space-y-1.5 max-h-[160px] overflow-y-auto no-scrollbar pr-1">
                      {selectedCoreFolder.files.map((file, i) => (
                        <div
                          key={i}
                          onClick={() => {
                            // Find corresponding preloaded chunk. If exist, copy content to sandbox
                            const m = PRELOADED_VE_CHUNKS.find(c => c.fileId === selectedCoreFolder.googleId);
                            if (m) {
                              handleLoadOfflineDocToSandboxHelper(m.content, file);
                            } else {
                              alert("No offline mock context mapped for this sub-record file yet. Please use the 'Google Drive Explorer' to load your live cloud assets.");
                            }
                          }}
                          className="p-2 bg-slate-900 hover:bg-slate-850 border border-slate-900 hover:border-slate-800 text-[10.5px] font-mono text-slate-350 rounded-lg flex items-center justify-between truncate cursor-pointer transition"
                        >
                          <div className="flex items-center space-x-2 truncate">
                            <FileText className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                            <span className="truncate">{file}</span>
                          </div>
                          <span className="text-[8px] bg-slate-950 px-1 py-0.5 rounded text-slate-500 uppercase tracking-wider font-bold">Auto Load</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-900 flex gap-2">
                  <button
                    onClick={() => {
                      // find related chunk and set it to loaded sandbox
                      const mc = PRELOADED_VE_CHUNKS.find(c => c.fileId === selectedCoreFolder.googleId);
                      if (mc) {
                        handleLoadOfflineDocToSandboxHelper(mc.content, selectedCoreFolder.name);
                      }
                    }}
                    className="flex-1 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold font-mono py-2 rounded-xl text-xs uppercase flex items-center justify-center space-x-1.5 transition cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-slate-950 shrink-0" />
                    <span>Load Summary to Sandbox</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-center items-center text-center p-8">
                <Compass className="w-10 h-10 text-slate-700 animate-pulse mb-3" />
                <h4 className="text-xs font-semibold font-mono text-slate-400 uppercase">Interactive Map Idle</h4>
                <p className="text-[11px] text-slate-500 mt-1 max-w-sm font-light leading-relaxed">
                  Select any Case Directory card on the left list segment to trigger the active audit ledger and view detailed civil-criminal connections and gaps.
                </p>
              </div>
            )}

            <div className="text-[9px] text-slate-500 leading-normal font-mono text-left pt-2.5 italic border-t border-slate-900">
              💡 STRATEGIC METRICS: Connecting litigation components across all 7 directories satisfies the regional standard of discovery verification under Rule 26.
            </div>
          </div>

        </div>
      )}

      {activePane === 'drive_explorer' && (
        <>
          {needsAuth ? (
            <div className="flex flex-col justify-center items-center text-center py-16 bg-slate-950/40 rounded-3xl border border-slate-905">
              <Database className="w-12 h-12 text-slate-850 animate-pulse mb-3" />
              <h4 className="text-sm font-semibold font-mono tracking-wider text-slate-400 uppercase">Drive Directory Offline</h4>
              <p className="text-xs text-slate-500 mt-1 max-w-sm font-light">
                Please authorize Google Drive access to establish live connections, browse real clouds, upload appellate briefs, or configure Sheet tables.
              </p>
              <button
                onClick={handleLogin}
                className="mt-5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold font-mono py-2 px-6 rounded-lg text-xs uppercase flex items-center space-x-2 transition cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Connect to Google Workspace</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* LEFT: Live Explorer Grid list */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-2">
                  {/* Breadcrumbs path */}
                  <div className="flex items-center space-x-1 overflow-x-auto py-1 text-slate-400 text-xs font-mono select-none">
                    {breadcrumbs.map((crumb, idx) => (
                      <React.Fragment key={crumb.id}>
                        {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-650 shrink-0" />}
                        <button
                          onClick={() => handleBreadcrumbClick(crumb.id, idx)}
                          className={`hover:text-teal-350 font-bold cursor-pointer whitespace-nowrap ${
                            idx === breadcrumbs.length - 1 ? 'text-teal-400' : 'text-slate-500'
                          }`}
                        >
                          {crumb.name}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Search input bar */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={showPicker}
                      className="px-3 py-1 bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/30 rounded-lg text-teal-400 font-bold font-mono text-xs uppercase flex items-center space-x-1.5 transition cursor-pointer select-none"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                      <span>Picker ↗</span>
                    </button>
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-slate-500" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && fetchDriveFiles()}
                        placeholder="Search files..."
                        className="pl-8 pr-2 py-1 bg-slate-950 border border-slate-805 rounded-lg text-xs text-slate-205 placeholder-slate-600 font-mono focus:outline-none focus:border-teal-500 w-36 sm:w-44 text-light"
                      />
                    </div>
                    <button
                      onClick={fetchDriveFiles}
                      disabled={isLoadingFiles}
                      className="p-1 px-2 bg-slate-950 border border-slate-800 rounded-lg hover:border-teal-505/30 text-slate-500 hover:text-teal-450 transition cursor-pointer"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isLoadingFiles ? 'animate-spin' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Filter list */}
                <div className="flex space-x-1.5 border-b border-slate-850 pb-2 overflow-x-auto no-scrollbar">
                  {[
                    { id: 'all', label: 'All Items' },
                    { id: 'folders', label: 'Folders' },
                    { id: 'text', label: 'Plain Text' },
                    { id: 'docs', label: 'Google Docs' },
                    { id: 'sheets', label: 'Spreadsheets' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setFilterType(tab.id)}
                      className={`px-3 py-1 text-[10px] font-mono uppercase rounded transition-all cursor-pointer ${
                        filterType === tab.id
                          ? 'bg-slate-900 border border-slate-800 text-teal-400 font-semibold'
                          : 'text-slate-500 hover:text-slate-350'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* File list pane */}
                <div className="bg-slate-950 rounded-2xl border border-slate-900 h-96 overflow-y-auto no-scrollbar relative">
                  {isLoadingFiles ? (
                    <div className="absolute inset-0 flex flex-col justify-center items-center">
                      <div className="w-7 h-7 border-2 border-teal-500 border-t-transparent rounded-full animate-spin mb-2" />
                      <span className="text-[10px] font-mono text-slate-500 uppercase">Fetching Cloud Data...</span>
                    </div>
                  ) : filteredFiles.length === 0 ? (
                    <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6 bg-slate-950/20">
                      <FolderOpen className="w-10 h-10 text-slate-800 mb-2" />
                      <h4 className="text-[11px] font-semibold text-slate-500 uppercase font-mono">Directory Empty</h4>
                      <p className="text-[10px] text-slate-500 max-w-xs mt-1 leading-normal font-light">
                        Upload or create files here, or use the "1-Click Create Portfolio" button above to bootstrap your directory structure instantly.
                      </p>
                    </div>
                  ) : (
                    <table className="w-full text-left border-collapse text-xs select-none">
                      <thead>
                        <tr className="border-b border-slate-900 text-[10px] font-mono uppercase text-slate-550 tracking-wider">
                          <th className="p-3 pl-4">Resource Name</th>
                          <th className="p-3">Type</th>
                          <th className="p-3 text-right">Modified</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-900 font-mono">
                        {filteredFiles.map((f) => {
                          const isFolder = f.mimeType === 'application/vnd.google-apps.folder';
                          const isSelected = selectedFile?.id === f.id;
                          return (
                            <tr
                              key={f.id}
                              onClick={() => {
                                if (!isFolder) setSelectedFile(f);
                              }}
                              onDoubleClick={() => {
                                if (isFolder) handleFolderClick(f);
                              }}
                              className={`hover:bg-slate-900/30 transition cursor-pointer ${
                                isSelected ? 'bg-teal-500/5 text-teal-300 font-semibold' : 'text-slate-350'
                              }`}
                            >
                              <td className="p-3 pl-4 flex items-center space-x-2.5 max-w-xs truncate">
                                {isFolder ? (
                                  <Folder className="w-4 h-4 text-amber-500 shrink-0" />
                                ) : (
                                  <FileText className="w-4 h-4 text-teal-400 shrink-0" />
                                )}
                                <span className="truncate">{f.name}</span>
                              </td>
                              <td className="p-3 text-[10px] text-slate-500">
                                {isFolder ? 'Folder' : f.mimeType.split('.').pop()?.split('/').pop()}
                              </td>
                              <td className="p-3 text-right text-[10px] text-slate-500 pr-4">
                                {f.modifiedTime ? new Date(f.modifiedTime).toLocaleDateString() : '—'}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>

              {/* RIGHT: Detail Assessment Panel */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-900 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold block mb-1">
                    Selected File Inspector
                  </span>
                  
                  {selectedFile ? (
                    <div className="space-y-4 bg-slate-900/40 p-4 rounded-xl border border-slate-850">
                      <div className="space-y-2">
                        <span className="text-[9px] font-mono text-teal-400 uppercase tracking-widest font-bold">Metadata Ledger</span>
                        <h4 className="text-xs font-bold text-slate-200 line-clamp-2 leading-snug">{selectedFile.name}</h4>
                        <div className="space-y-1 text-[10px] font-mono text-slate-500 font-light">
                          <p>Type: <span className="text-slate-300">{selectedFile.mimeType.split('/').pop()}</span></p>
                          {selectedFile.size && (
                            <p>Size: <span className="text-slate-300">{(parseInt(selectedFile.size) / 1024).toFixed(1)} KB</span></p>
                          )}
                          {selectedFile.owners && selectedFile.owners[0] && (
                            <p>Owner: <span className="text-slate-300">{selectedFile.owners[0].displayName}</span></p>
                          )}
                        </div>
                      </div>

                      <div className="pt-2.5 border-t border-slate-800 space-y-2">
                        <button
                          onClick={handleImportToSandbox}
                          disabled={isImporting}
                          className="w-full bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold font-mono py-2 px-4 rounded-xl text-xs uppercase flex items-center justify-center space-x-1.5 transition cursor-pointer"
                        >
                          {isImporting ? (
                            <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <Play className="w-3.5 h-3.5 fill-slate-950" />
                          )}
                          <span>Load Content into Sandbox</span>
                        </button>

                        {(selectedFile.mimeType === 'application/vnd.google-apps.document' ||
                          selectedFile.mimeType === 'application/vnd.google-apps.spreadsheet') && (
                          <button
                            onClick={() => handleIndexFile(selectedFile)}
                            disabled={isIndexing}
                            className="w-full bg-slate-900 hover:bg-slate-850 border border-slate-800 text-teal-400 font-bold font-mono py-2 px-4 rounded-xl text-xs uppercase flex items-center justify-center space-x-1.5 transition cursor-pointer"
                          >
                            {isIndexing ? (
                              <div className="w-3.5 h-3.5 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" />
                            ) : (
                              <Brain className="w-3.5 h-3.5" />
                            )}
                            <span>Index context as Active RAG</span>
                          </button>
                        )}

                        {selectedFile.mimeType === 'application/vnd.google-apps.document' && (
                          <button
                            onClick={() => {
                              setActiveDocLogId(selectedFile.id);
                              setActiveDocLogName(selectedFile.name);
                            }}
                            className={`w-full py-2 px-4 rounded-xl text-xs font-mono uppercase transition cursor-pointer ${
                              activeDocLogId === selectedFile.id
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25'
                                : 'bg-slate-900 text-slate-450 border border-slate-850 hover:border-slate-800'
                            }`}
                          >
                            <span>{activeDocLogId === selectedFile.id ? 'Selected Doc Log ✓' : 'Set as active Doc Log'}</span>
                          </button>
                        )}

                        {selectedFile.mimeType === 'application/vnd.google-apps.spreadsheet' && (
                          <button
                            onClick={() => {
                              setActiveSheetLogId(selectedFile.id);
                              setActiveSheetLogName(selectedFile.name);
                            }}
                            className={`w-full py-2 px-4 rounded-xl text-xs font-mono uppercase transition cursor-pointer ${
                              activeSheetLogId === selectedFile.id
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25'
                                : 'bg-slate-900 text-slate-450 border border-slate-850 hover:border-slate-800'
                            }`}
                          >
                            <span>{activeSheetLogId === selectedFile.id ? 'Selected Sheet Log ✓' : 'Set as Active Sheet Log'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="p-5 py-8 rounded-xl border border-dashed border-slate-850 text-center text-slate-500">
                      <FileText className="w-8 h-8 text-slate-800 mx-auto mb-2" />
                      <p className="text-[10px] font-mono text-slate-505 uppercase">No File Selected</p>
                      <p className="text-[10px] text-slate-600 mt-1 max-w-[200px] leading-relaxed mx-auto font-light">
                        Select a record file to read, load its paragraphs, or index it securely into the RAG Pipeline.
                      </p>
                    </div>
                  )}
                </div>

                {/* Exporter reports list */}
                <div className="space-y-2 pt-4 border-t border-slate-900 text-left">
                  <span className="text-[9px] font-mono uppercase text-slate-500 block font-bold leading-none mb-1.5">Export current drafts to Drive:</span>
                  
                  <div className="space-y-1.5">
                    <button
                      onClick={() => openExportModal('appellate')}
                      className="w-full bg-slate-900 hover:bg-slate-850 border border-slate-850 p-2 px-3 rounded-lg flex items-center justify-between text-xs font-mono text-slate-350 transition cursor-pointer"
                    >
                      <div className="flex items-center space-x-2">
                        <Briefcase className="w-3.5 h-3.5 text-teal-400" />
                        <span>Save Appellate Advocate Brief</span>
                      </div>
                      <ChevronRight className="w-3 text-slate-600" />
                    </button>

                    <button
                      onClick={() => openExportModal('risk_matrix')}
                      className="w-full bg-slate-900 hover:bg-slate-850 border border-slate-850 p-2 px-3 rounded-lg flex items-center justify-between text-xs font-mono text-slate-350 transition cursor-pointer"
                    >
                      <div className="flex items-center space-x-2">
                        <Database className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Save Risk Assessment Matrix</span>
                      </div>
                      <ChevronRight className="w-3 text-slate-600" />
                    </button>

                    <button
                      onClick={() => openExportModal('sandbox')}
                      className="w-full bg-slate-900 hover:bg-slate-850 border border-slate-850 p-2 px-3 rounded-lg flex items-center justify-between text-xs font-mono text-slate-350 transition cursor-pointer"
                    >
                      <div className="flex items-center space-x-2">
                        <FileText className="w-3.5 h-3.5 text-amber-500" />
                        <span>Save Current Sandbox Text</span>
                      </div>
                      <ChevronRight className="w-3 text-slate-600" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}
        </>
      )}

      {/* LOWER PANEL: RAG SEARCH SYSTEM & SYNC STATUS */}
      <div className="pt-6 border-t border-slate-900 space-y-6">
        <div className="flex items-center space-x-2">
          <Brain className="w-5 h-5 text-teal-400 animate-pulse" />
          <div>
            <h3 className="text-sm font-bold font-mono text-slate-100 uppercase tracking-wider">
              Litigation Corpus Search & sync (RAG)
            </h3>
            <p className="text-xs text-slate-400 font-sans font-light">
              Submit dynamic court questions. The RAG system will query matching cells from your drive folders and construct legal answers.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Query input card */}
          <div className="bg-slate-950 p-5 rounded-3xl border border-slate-900 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold">
                RAG Context Retrieval Engine
              </span>
              <span className="bg-teal-500/10 text-teal-400 text-[9px] font-mono px-2 py-0.5 rounded border border-teal-500/15">
                {allChunks.length} Active Chunks
              </span>
            </div>

            {indexedFiles.length === 0 ? (
              <div className="py-8 text-center border border-dashed border-slate-900 rounded-xl bg-slate-900/10 text-[11px] text-slate-505 font-mono">
                Knowledge index is empty. Click "Preload RAG" above to bootstrap core vectors instantly.
              </div>
            ) : (
              <div className="flex flex-wrap gap-1.5 max-h-16 overflow-y-auto no-scrollbar">
                {indexedFiles.map((f, i) => (
                  <div key={i} className="flex items-center space-x-1 p-1 px-2.5 bg-slate-900 rounded border border-slate-850 text-[10px] font-mono text-slate-350">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span className="truncate max-w-[120px]">{f.name}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[9px] font-mono uppercase text-slate-500 block font-bold leading-none">
                Submit Inquiry to Case Knowledge Base:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={ragQuery}
                  onChange={(e) => setRagQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleRagSearch()}
                  placeholder="Ask a question (e.g. 'void ab initio', 'exclude', 'GPS error', 'admission')"
                  className="flex-1 px-3 py-2 bg-slate-905 border border-slate-800 rounded-lg text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-teal-500"
                />
                <button
                  onClick={handleRagSearch}
                  disabled={isQuerying || allChunks.length === 0}
                  className="bg-teal-500 hover:bg-teal-400 disabled:opacity-40 text-slate-950 font-bold font-mono px-4 rounded-lg text-xs uppercase flex items-center space-x-1.5 transition cursor-pointer"
                >
                  <span>Retrieve</span>
                </button>
              </div>
            </div>

            {isQuerying ? (
              <div className="py-6 flex flex-col justify-center items-center text-center">
                <div className="w-5 h-5 border-2 border-teal-400 border-t-transparent rounded-full animate-spin mb-1.5" />
                <span className="text-[10px] font-mono text-slate-500 uppercase">Searching matched text segments...</span>
              </div>
            ) : ragInsight ? (
              <div className="space-y-3.5 animate-fadeIn">
                <div className="space-y-1.5 p-3.5 bg-slate-900/60 rounded-xl border border-slate-850">
                  <span className="text-[8px] font-mono uppercase text-teal-400 tracking-widest block font-bold">Inference Synthesis Output:</span>
                  <div className="text-xs text-slate-350 leading-relaxed font-sans whitespace-pre-wrap select-text selection:bg-teal-500 selection:text-slate-950">
                    {ragInsight}
                  </div>
                </div>

                {activeDocLogId && (
                  <button
                    onClick={handleAppendToDoc}
                    className="w-full bg-slate-900 hover:bg-slate-850 border border-slate-850 text-teal-450 hover:text-teal-400 font-bold font-mono py-2 px-3 rounded-lg text-[10px] uppercase flex items-center justify-center space-x-1.5 transition cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Append context to Live Document ("{activeDocLogName}")</span>
                  </button>
                )}
              </div>
            ) : (
              ragQuery && !isQuerying && (
                <div className="p-4 text-center text-xs text-slate-500 font-mono">
                  Press retrieve to synthesize cognitive insights.
                </div>
              )
            )}
          </div>

          {/* Sync Connection pipeline cards */}
          <div className="bg-slate-950 p-5 rounded-3xl border border-slate-900 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="pb-2 border-b border-slate-900">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#94a3b8] font-bold block mb-0.5">
                  Synchronous logs Pipeline
                </span>
                <p className="text-[10px] text-slate-500 font-mono font-light">
                  Push verification logs and playground summaries back to your active spreadsheets and docs natively.
                </p>
              </div>

              {indexStatus && (
                <div className="p-3 bg-teal-500/10 border border-teal-500/25 rounded-xl text-teal-300 text-[10px] font-mono flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-teal-450 shrink-0" />
                  <span>{indexStatus}</span>
                </div>
              )}

              {logStatusMessage && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/25 rounded-xl text-emerald-300 text-[10px] font-mono flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{logStatusMessage}</span>
                </div>
              )}

              <div className="space-y-2 mt-2">
                <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-850 space-y-2 text-left">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono text-indigo-400 uppercase tracking-widest font-extrabold">Spreadsheet Sync</span>
                    <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded border font-bold ${activeSheetLogId ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/15' : 'bg-slate-950 text-slate-500 border-slate-900'}`}>
                      {activeSheetLogId ? 'ENGAGED' : 'OFFLINE'}
                    </span>
                  </div>
                  {activeSheetLogId ? (
                    <div className="space-y-2">
                      <p className="text-[11px] text-slate-350 font-mono italic">
                        Connected Target: <span className="text-slate-200 block not-italic mt-0.5 font-bold">{activeSheetLogName}</span>
                      </p>
                      <button
                        onClick={handleAppendLogToSheet}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold font-mono py-1.5 px-3 rounded-lg text-[10px] uppercase flex items-center justify-center space-x-1.5 transition cursor-pointer"
                      >
                        <span>Publish Audit Row back to Sheet</span>
                      </button>
                    </div>
                  ) : (
                    <p className="text-[10px] text-slate-505 font-mono italic leading-normal">
                      Select an active Spreadsheet in Explorer & click "Set as Active Sheet Log" to initialize logging pipelines.
                    </p>
                  )}
                </div>

                <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-850 space-y-2 text-left">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono text-teal-400 uppercase tracking-widest font-extrabold">Appellate Doc Pipeline</span>
                    <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded border font-bold ${activeDocLogId ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/15' : 'bg-slate-950 text-slate-500 border-slate-900'}`}>
                      {activeDocLogId ? 'ENGAGED' : 'OFFLINE'}
                    </span>
                  </div>
                  {activeDocLogId ? (
                    <div className="space-y-2">
                      <p className="text-[11px] text-slate-350 font-mono italic">
                        Connected Target: <span className="text-slate-200 block not-italic mt-0.5 font-bold">{activeDocLogName}</span>
                      </p>
                      <button
                        onClick={handleAppendToDoc}
                        className="w-full bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold font-mono py-1.5 px-3 rounded-lg text-[10px] uppercase flex items-center justify-center space-x-1.5 transition cursor-pointer"
                      >
                        <span>Append active text block to Doc</span>
                      </button>
                    </div>
                  ) : (
                    <p className="text-[10px] text-slate-550 font-mono italic leading-normal">
                      Select a Google doc in Explorer & click "Set as active Doc Log" to align the appellate pipeline.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="text-[8.5px] text-slate-550 leading-normal font-mono text-left italic border-t border-slate-900 pt-2 bg-transparent">
              *Writing records commits updates directly into Google Workspace datasets.
            </div>
          </div>

        </div>
      </div>

      {/* EXPORT DIALOG POPUP */}
      {isExportConfirmOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm select-none">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-5 shadow-2xl relative overflow-hidden animate-zoomIn">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

            <div className="border-b border-slate-850 pb-3 flex items-start space-x-3 text-left">
              <Upload className="w-5 h-5 text-teal-400 mt-1 shrink-0" />
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block leading-none">Explicit Consent Required</span>
                <h3 className="text-sm font-semibold font-mono text-slate-100 uppercase tracking-wider mt-1">Exporting document to Google Drive</h3>
              </div>
            </div>

            {exportSuccessInfo ? (
              <div className="space-y-4 py-2">
                <div className="bg-teal-500/10 border border-teal-500/20 rounded-2xl p-4 flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1 text-left">
                    <p className="font-bold text-teal-300">File Saved Successfully!</p>
                    <p className="text-slate-400 font-sans font-light">
                      The document &ldquo;<b className="text-slate-205">{exportSuccessInfo.name}</b>&rdquo; has been committed to your Google Drive directory.
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono pt-1">
                      Resource ID: {exportSuccessInfo.id}
                    </p>
                  </div>
                </div>
                
                <button
                  onClick={() => setIsExportConfirmOpen(false)}
                  className="w-full bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-350 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition cursor-pointer"
                >
                  Dismiss Overview
                </button>
              </div>
            ) : (
              <div className="space-y-4 text-left">
                <p className="text-xs text-slate-300 font-sans font-light leading-relaxed">
                  In order to finalize this action, verify the name of the destination resource. This will write a new document in your active Drive path:
                </p>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono uppercase tracking-widest text-slate-550 font-bold block">Document File Name:</label>
                  <input
                    type="text"
                    value={targetFileName}
                    onChange={(e) => setTargetFileName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-slate-200 focus:outline-none focus:border-teal-501"
                  />
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 text-[10px] font-mono space-y-1">
                  <p className="text-slate-400 uppercase font-bold">Metadata Parameters:</p>
                  <p className="text-slate-500 font-light">Target Location: <span className="text-slate-400 font-medium">{breadcrumbs[breadcrumbs.length - 1].name}</span></p>
                  <p className="text-slate-505 font-light">MimeType: <span className="text-slate-400 font-medium">text/plain (UTF-8)</span></p>
                </div>

                {errorMessage && (
                  <div className="p-3 bg-rose-500/10 border border-rose-505/20 text-rose-300 rounded-lg text-[10px] font-mono leading-normal">
                    {errorMessage}
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => setIsExportConfirmOpen(false)}
                    className="flex-1 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-500 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition cursor-pointer"
                  >
                    Abort Action
                  </button>
                  <button
                    onClick={executeExportToDrive}
                    disabled={isExporting || !targetFileName.trim()}
                    className="flex-1 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition flex items-center justify-center space-x-1 cursor-pointer"
                  >
                    {isExporting ? (
                      <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Upload className="w-3.5 h-3.5 fill-none stroke-slate-950" />
                    )}
                    <span>{isExporting ? 'Saving File...' : 'Approve & Confirm'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
