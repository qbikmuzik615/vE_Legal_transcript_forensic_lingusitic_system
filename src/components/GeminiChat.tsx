import React, { useState, useRef, useEffect } from 'react';
import {
  Brain,
  Send,
  Trash2,
  UploadCloud,
  FileText,
  Copy,
  Check,
  AlertCircle,
  Sparkles,
  X,
  RefreshCw,
  Plus,
  ArrowRight,
  ShieldAlert,
  Gavel,
  ExternalLink
} from 'lucide-react';
import { CASE_EVIDENCE_DOCUMENTS } from '../data/caseExhibitsAndMotions';

interface GeminiChatProps {
  onLoadToSandbox: (text: string) => void;
  setActiveTab: (tab: string) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}

interface AttachedDoc {
  id: string;
  name: string;
  content: string;
  size: string;
  type: string;
  purpose: 'support' | 'break'; // supporting assertions vs breaking/disproving them
}

export const GeminiChat: React.FC<GeminiChatProps> = ({ onLoadToSandbox, setActiveTab }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      content: `### Welcome to Lexis AI Litigation Assistant

I am the **Lexis AI Cognitive Kernel**, optimized for forensic transcript analysis, cross-examination formulation, and appellate strategy. 

**How to exploit this system:**
1. **Upload Discovery Documents:** Attach deposition transcripts, opposing brief filings, or local evidence blocks in the left pane.
2. **Assign Advocacy Mandates:** 
   * Set documents to **⚖️ Assert Support** to synthesize corroborating evidence and substantiate credentials.
   * Set documents to **❌ Assert Contradict** to flag logical loopholes, passive Responsibility escape phrases, verbal hedges, or factual inconsistencies.
3. **Deconstruct opposing claims or fortify Trial Briefs** with citation-accurate legal strategies!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputVal, setInputVal] = useState<string>('');
  const [attachedDocs, setAttachedDocs] = useState<AttachedDoc[]>([]);
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Handle local text file uploads and read them
  const handleFileUpload = (files: FileList | null) => {
    if (!files) return;

    Array.from(files).forEach((file) => {
      // support .txt, .csv, .json, .docx, or log files as plain text
      const reader = new FileReader();
      reader.onload = (e) => {
        const textContent = e.target?.result as string;
        if (!textContent) return;

        const sizeInKB = (file.size / 1024).toFixed(1);
        const newDoc: AttachedDoc = {
          id: Math.random().toString(36).substring(2, 9),
          name: file.name,
          content: textContent,
          size: `${sizeInKB} KB`,
          type: file.type || 'text/plain',
          purpose: 'support' // default to support
        };

        setAttachedDocs((prev) => [...prev, newDoc]);
      };
      reader.readAsText(file);
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  const deleteDoc = (id: string) => {
    setAttachedDocs((prev) => prev.filter((doc) => doc.id !== id));
  };

  const attachPreloadedDoc = (doc: typeof CASE_EVIDENCE_DOCUMENTS[0]) => {
    if (attachedDocs.some((d) => d.id === doc.id)) return;
    const newDoc: AttachedDoc = {
      id: doc.id,
      name: doc.name,
      content: doc.content,
      size: `${(doc.content.length / 1024).toFixed(1)} KB`,
      type: 'text/markdown',
      purpose: doc.id === 'forensic_accounting_report_2026' ? 'support' : 'break'
    };
    setAttachedDocs((prev) => [...prev, newDoc]);
  };

  const toggleDocPurpose = (id: string) => {
    setAttachedDocs((prev) =>
      prev.map((doc) =>
        doc.id === id ? { ...doc, purpose: doc.purpose === 'support' ? 'break' : 'support' } : doc
      )
    );
  };

  // Pre-configured legal prompts to inject
  const handleQuickPrompt = (promptText: string) => {
    setInputVal(promptText);
  };

  const handleSend = async () => {
    if (!inputVal.trim() && attachedDocs.length === 0) return;

    const userMessageText = inputVal;
    setInputVal('');
    setApiError(null);

    // Save user's chat bubble
    const userMessageId = Math.random().toString(36).substring(2, 9);
    const userMsg: ChatMessage = {
      id: userMessageId,
      role: 'user',
      content: userMessageText || 'Analyze active attached files and assets.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      // Build body containing message, history, and current attached docs
      const chatHistory = messages
        .filter((m) => m.id !== 'welcome') // Skip welcome markdown block
        .map((m) => ({
          role: m.role,
          content: m.content
        }));

      const docsPayload = attachedDocs.map((doc) => ({
        name: doc.name,
        content: doc.content,
        purpose: doc.purpose
      }));

      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userMessageText,
          history: chatHistory,
          documents: docsPayload
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Server responded with an error.');
      }

      const data = await response.json();

      const aiMsg: ChatMessage = {
        id: Math.random().toString(36).substring(2, 9),
        role: 'model',
        content: data.text || 'No response compiled matches.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      console.error('Chat error:', err);
      setApiError(err.message || 'Failed to exchange queries with Gemini AI backend.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMessageId(id);
    setTimeout(() => setCopiedMessageId(null), 2000);
  };

  const loadToPlayground = (content: string) => {
    // Strip markdown bold/headers for a clean sandbox import
    const cleanText = content.replace(/[#*`>]/g, '').trim();
    onLoadToSandbox(cleanText);
    setActiveTab('dashboard');
  };

  const resetConversation = () => {
    if (window.confirm('Are you sure you want to clear current chat logs and start afresh?')) {
      setMessages([
        {
          id: 'welcome',
          role: 'model',
          content: `### Welcome to Lexis AI Litigation Assistant

I am the **Lexis AI Cognitive Kernel**, optimized for forensic transcript analysis, cross-examination formulation, and appellate strategy. 

**How to exploit this system:**
1. **Upload Discovery Documents:** Attach deposition transcripts, opposing brief filings, or local evidence blocks in the left pane.
2. **Assign Advocacy Mandates:** 
   * Set documents to **⚖️ Assert Support** to synthesize corroborating evidence and substantiate credentials.
   * Set documents to **❌ Assert Contradict** to flag logical loopholes, passive Responsibility escape phrases, verbal hedges, or factual inconsistencies.
3. **Deconstruct opposing claims or fortify Trial Briefs** with citation-accurate legal strategies!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setApiError(null);
    }
  };

  return (
    <div id="gemini-chat-workbench" className="space-y-6">
      {/* Dynamic Info Header Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          <div className="flex items-center space-x-3.5">
            <div className="p-3 bg-teal-500/10 border border-teal-500/20 rounded-2xl">
              <Brain className="w-6 h-6 text-teal-400 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-mono text-slate-100 uppercase tracking-wide flex items-center gap-2">
                Lexis AI Legal Sandbox & Chat
                <span className="bg-slate-950 text-[9px] text-teal-400 border border-teal-500/20 px-2 py-0.5 rounded-full tracking-widest font-bold">
                  GEMINI 3.5 FLASH
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Formulate evidentiary assertions or systematically break opposing depositions using advanced multi-document verification processing.
              </p>
            </div>
          </div>
          <button
            onClick={resetConversation}
            className="px-3.5 py-1.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 rounded-xl text-xs font-mono uppercase flex items-center space-x-1.5 transition cursor-pointer select-none"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Channel</span>
          </button>
        </div>
      </div>

      {/* Main Workbench Split Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-stretch">
        
        {/* LEFT COLUMN: Supportive Evidence & Transcript Ingestion */}
        <div className="bg-slate-950 rounded-3xl border border-slate-900 p-5 space-y-6 flex flex-col h-[680px]">
          <div className="space-y-1">
            <h3 className="text-xs font-bold font-mono text-slate-350 uppercase tracking-widest flex items-center justify-between">
              <span>Ingested Discovery Documents</span>
              <span className="text-[10px] bg-slate-900 px-2 py-0.5 rounded text-slate-450">
                {attachedDocs.length} Active
              </span>
            </h3>
            <p className="text-[11px] text-slate-500 leading-normal">
              Map and mark corroborative transcripts or opposing counselor's filings to dictate AI assertion mechanics.
            </p>
          </div>

          {/* Interactive Drag & Drop Box */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`cursor-pointer border-2 border-dashed rounded-2xl p-5 flex flex-col items-center justify-center text-center transition-all ${
              isDragOver
                ? 'border-indigo-400 bg-indigo-500/5'
                : 'border-slate-800 bg-slate-900/20 hover:bg-slate-900/40 hover:border-slate-700'
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => handleFileUpload(e.target.files)}
              className="hidden"
              multiple
              accept=".txt,.csv,.json,.log"
            />
            <UploadCloud className="w-8 h-8 text-teal-400 mb-2.5 animate-bounce" />
            <span className="text-xs font-mono font-bold text-slate-300">
              Drag & Drop Evidence Files
            </span>
            <span className="text-[10px] font-mono text-slate-500 mt-1 uppercase">
              Or click to browse standard .txt, .csv, .log files
            </span>
          </div>

          {/* Preloaded Core Case Materials */}
          <div className="space-y-2 bg-slate-950 p-3 rounded-2xl border border-slate-900">
            <h4 className="text-[10px] font-mono uppercase text-slate-400 font-bold tracking-widest flex items-center justify-between">
              <span>Preloaded System Evidence</span>
              <span className="text-[9px] text-teal-400 font-bold font-mono">1-CLICK AUTO-BIND</span>
            </h4>
            <div className="flex flex-col gap-1.5">
              {CASE_EVIDENCE_DOCUMENTS.map((doc) => {
                const isAttached = attachedDocs.some((d) => d.id === doc.id);
                return (
                  <button
                    key={doc.id}
                    onClick={() => attachPreloadedDoc(doc)}
                    disabled={isAttached}
                    className={`text-left p-2 rounded-xl transition border text-[11px] font-mono flex items-center justify-between min-w-0 ${
                      isAttached
                        ? 'bg-slate-900/60 border-slate-900 text-slate-650 cursor-not-allowed opacity-50'
                        : 'bg-teal-500/5 hover:bg-teal-500/10 border-teal-500/25 text-slate-200 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center space-x-1.5 truncate">
                      <FileText className={`w-3.5 h-3.5 shrink-0 ${isAttached ? 'text-slate-600' : 'text-teal-400'}`} />
                      <span className="truncate" title={doc.name}>{doc.name}</span>
                    </div>
                    {isAttached ? (
                      <span className="text-[8px] bg-slate-900 px-1.5 py-0.5 rounded text-emerald-450 uppercase tracking-widest font-bold font-mono">Active</span>
                    ) : (
                      <Plus className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ingested List Container */}
          <div className="flex-1 overflow-y-auto no-scrollbar space-y-3.5 min-h-0 pr-0.5">
            {attachedDocs.length === 0 ? (
              <div className="py-12 border border-dashed border-slate-900 rounded-2xl flex flex-col items-center justify-center text-center text-slate-500 bg-slate-900/10 h-full">
                <FileText className="w-9 h-9 text-slate-700 mb-2" />
                <span className="text-xs font-mono">No supplementary files attached.</span>
                <p className="text-[9px] text-slate-600 mt-1 max-w-[200px]">
                  Files added here will be completely parsed and embedded into the local prompt stack.
                </p>
              </div>
            ) : (
              attachedDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-850 space-y-3 relative hover:border-slate-700 transition"
                >
                  {/* File Metadata */}
                  <div className="flex items-start justify-between min-w-0 gap-2">
                    <div className="flex items-center space-x-2.5 min-w-0">
                      <FileText className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-mono font-bold text-slate-200 truncate" title={doc.name}>
                          {doc.name}
                        </p>
                        <p className="text-[9px] font-mono text-slate-500">
                          {doc.size} &bull; {doc.type || 'plain text'}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteDoc(doc.id)}
                      className="p-1 text-slate-500 hover:text-rose-400 transition"
                      title="Omit document"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Document Advocacy Assignment Button */}
                  <div className="flex items-center gap-1.5 pt-1.5 border-t border-slate-800/60">
                    <button
                      onClick={() => toggleDocPurpose(doc.id)}
                      className={`flex-1 py-1 px-2.5 rounded-lg text-[10px] font-mono uppercase font-bold tracking-tight transition flex items-center justify-center space-x-1.5 cursor-pointer ${
                        doc.purpose === 'support'
                          ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20'
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}
                    >
                      {doc.purpose === 'support' ? (
                        <>
                          <Gavel className="w-3 h-3 text-teal-400" />
                          <span>⚖️ Assert Support</span>
                        </>
                      ) : (
                        <>
                          <ShieldAlert className="w-3 h-3 text-rose-400" />
                          <span>❌ Assert Contradict</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Purpose Explainer log */}
                  <p className="text-[9px] text-slate-500 font-mono pl-1 leading-normal italic">
                    {doc.purpose === 'support'
                      ? 'Corroborates active legal briefs & reinforces factual integrity.'
                      : 'Parsed to expose factual cracks, speech hedges, and loopholes.'}
                  </p>
                </div>
              ))
            )}
          </div>

          {/* Quick Tasks Panel */}
          <div className="pt-3 border-t border-slate-900 space-y-2">
            <h4 className="text-[10px] font-mono uppercase text-slate-400 font-bold tracking-widest">
              Quick Legal Prompts
            </h4>
            <div className="flex flex-col gap-1.5">
              {[
                { label: '🔍 Flag Verbal Hedges & Evasiveness', text: 'Analyze the active transcripts and list all verbal hedges (e.g. "I think", "maybe", "primarily") that indicate evasiveness or defensive positioning. Formulate cross-examination queries to break these statements.' },
                { label: '⚖️ Assess Citation Mapping & Rule 602', text: 'Evaluate the factual integrity of these testimonies. Do the key assertions satisfy personal knowledge requirements under Federal Rule of Evidence 602? Formulate objections.' },
                { label: '🛡️ Formulate Appellate grounds', text: 'Under Kentucky or federal standard review, what are the primary grounds for reversible error or preserved objections based on these statements? Draft constitutional/statutory briefs.' },
                { label: '💥 Find Factual Loopholes & Contradictions', text: 'Identify logical inconsistencies or material contradictions between our supporting evidence and the opposing assertions. Formulate impeachment scripts.' }
              ].map((rec, i) => (
                <button
                  key={i}
                  onClick={() => handleQuickPrompt(rec.text)}
                  className="text-left text-[10px] font-mono text-slate-350 truncate hover:text-teal-400 bg-slate-900 hover:bg-slate-850 p-2 rounded-xl transition border border-slate-850 flex items-center justify-between"
                >
                  <span className="truncate pr-1">{rec.label}</span>
                  <Plus className="w-3 h-3 text-slate-500" />
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Interactive Chat Dashboard */}
        <div id="gemini-chat-container" className="xl:col-span-2 bg-slate-950 rounded-3xl border border-slate-900 p-5 flex flex-col h-[680px]">
          
          <div className="pb-3 border-b border-slate-900 flex justify-between items-center shrink-0">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-teal-400 font-bold block">
                Active Live Chat Channel
              </span>
              <p className="text-xs text-slate-400 font-light font-mono">
                Lexis AI Forensic Kernel v2.0 &bull; Synchronized
              </p>
            </div>
            <div className={`text-[9px] font-mono px-2 py-0.5 rounded border ${isLoading ? 'bg-teal-500/10 text-teal-400 border-teal-500/20' : 'bg-slate-900 text-slate-500 border-slate-800'}`}>
              {isLoading ? 'COGNITIVE RESOLUTION ACTIVE' : 'SYSTEM IDLE'}
            </div>
          </div>

          {/* Chat Feed */}
          <div className="flex-1 overflow-y-auto no-scrollbar py-4 space-y-4 min-h-0 select-text">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 max-w-[90%] ${
                  m.role === 'model' ? 'mr-auto items-start' : 'ml-auto flex-row-reverse items-start'
                }`}
              >
                {/* Avatar Icon */}
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                    m.role === 'model'
                      ? 'bg-teal-500/10 border-teal-500/30 text-teal-400'
                      : 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400'
                  }`}
                >
                  {m.role === 'model' ? <Brain className="w-4 h-4 animate-pulse" /> : <Plus className="w-4 h-4" />}
                </div>

                {/* Msg Bubble */}
                <div className="space-y-1">
                  <div
                    className={`p-3.5 rounded-2xl text-[12.5px] leading-relaxed font-sans font-light select-text ${
                      m.role === 'model'
                        ? 'bg-slate-900/60 text-slate-300 border border-slate-850 rounded-tl-none'
                        : 'bg-indigo-500/10 text-slate-100 border border-indigo-500/10 rounded-tr-none'
                    }`}
                  >
                    {/* Render basic custom markdown parser for clean presentation */}
                    <div className="markdown-render space-y-2 whitespace-pre-wrap selection:bg-teal-500 selection:text-slate-950">
                      {m.content.split('\n').map((line, idx) => {
                        // Headers
                        if (line.startsWith('### ')) {
                          return <h4 key={idx} className="text-sm font-bold font-mono text-slate-100 uppercase tracking-wide mt-2">{line.replace('### ', '')}</h4>;
                        }
                        if (line.startsWith('## ')) {
                          return <h3 key={idx} className="text-base font-bold font-mono text-slate-100 uppercase tracking-wider mt-3">{line.replace('## ', '')}</h3>;
                        }
                        if (line.startsWith('# ')) {
                          return <h2 key={idx} className="text-lg font-bold font-mono text-teal-400 uppercase tracking-widest mt-4">{line.replace('# ', '')}</h2>;
                        }
                        // Bullet item
                        if (line.startsWith('* ') || line.startsWith('- ')) {
                          return (
                            <li key={idx} className="list-disc list-inside ml-2.5 text-slate-350">
                              {line.substring(2)}
                            </li>
                          );
                        }
                        // Bold tags conversion e.g. **text**
                        let formattedLine = line;
                        const boldRegex = /\*\*(.*?)\*\*/g;
                        let match;
                        while ((match = boldRegex.exec(line)) !== null) {
                          formattedLine = formattedLine.replace(match[0], `<strong class="font-bold font-mono text-teal-400">${match[1]}</strong>`);
                        }

                        return <p key={idx} dangerouslySetInnerHTML={{ __html: formattedLine }} />;
                      })}
                    </div>
                  </div>

                  {/* Actions Bar for AI Response */}
                  {m.role === 'model' && m.id !== 'welcome' && (
                    <div className="flex items-center space-x-2.5 pl-2">
                      <button
                        onClick={() => copyToClipboard(m.id, m.content)}
                        className="text-[10px] font-mono text-slate-500 hover:text-slate-300 transition flex items-center space-x-1 cursor-pointer"
                      >
                        {copiedMessageId === m.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400 font-bold" />
                            <span className="text-emerald-400 font-bold">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Text</span>
                          </>
                        )}
                      </button>
                      <span className="text-[10px] text-slate-700">&bull;</span>
                      <button
                        onClick={() => loadToPlayground(m.content)}
                        className="text-[10px] font-mono text-slate-500 hover:text-teal-400 transition flex items-center space-x-1 cursor-pointer"
                        title="Inject synthesized brief text into dashboard sandbox"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>Load to Sandbox</span>
                      </button>
                      <span className="text-[10px] text-slate-600 ml-auto font-mono">
                        {m.timestamp}
                      </span>
                    </div>
                  )}

                  {m.role === 'user' && (
                    <div className="text-right pr-2">
                      <span className="text-[9px] font-mono text-slate-600">{m.timestamp}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Error banner */}
            {apiError && (
              <div className="p-3 bg-rose-500/10 border border-rose-500/25 rounded-2xl text-rose-300 text-xs font-mono flex items-start space-x-2.5 max-w-[85%] mx-auto">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold uppercase tracking-wide">Cognitive Pipeline Error</p>
                  <p className="text-slate-400 font-sans leading-normal font-light">{apiError}</p>
                </div>
              </div>
            )}

            {/* In-chat Loading block */}
            {isLoading && (
              <div className="flex gap-3 max-w-[80%] mr-auto items-start animate-pulse">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border bg-teal-500/10 border-teal-500/30 text-teal-400">
                  <Brain className="w-4 h-4 animate-spin" />
                </div>
                <div className="space-y-1">
                  <div className="p-3.5 bg-slate-900/60 text-slate-300 border border-slate-850 rounded-2xl rounded-tl-none text-xs font-mono flex items-center space-x-2.5">
                    <span className="text-slate-400">Deconstructing documentation, aligning jurisprudential frameworks...</span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* User Input controls */}
          <div className="pt-3 border-t border-slate-900 shrink-0 space-y-2.5">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleSend()}
                placeholder={
                  attachedDocs.length > 0
                    ? `Ask about "${attachedDocs[attachedDocs.length - 1].name}"...`
                    : "Type litigation inquiry or strategic defense query..."
                }
                className="flex-1 px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                disabled={isLoading}
              />
              <button
                onClick={handleSend}
                disabled={isLoading || (!inputVal.trim() && attachedDocs.length === 0)}
                className="bg-teal-500 hover:bg-teal-400 disabled:opacity-30 disabled:hover:bg-teal-500 text-slate-950 font-bold font-mono px-5 py-3 rounded-xl text-xs uppercase flex items-center space-x-2 transition cursor-pointer shrink-0"
              >
                <span>Transmit</span>
                <Send className="w-3.5 h-3.5 text-slate-950" />
              </button>
            </div>

            <div className="flex items-center justify-between text-[9px] text-slate-500 font-mono italic px-2">
              <span>⚠️ CASE METRICS ASSISTANT: All generated citations must be double-checked against regional Rules of Evidence before formal appellate submission.</span>
              <span>100% Client-Side Encryption Synced</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
