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
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const [inputVal, setInputVal] = useState<string>('');
  const [attachedDocs, setAttachedDocs] = useState<AttachedDoc[]>([]);
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize welcome message cleanly inside useEffect
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        content: `### Litigation Assistance Sandbox

Welcome to the litigation context query sandbox. You can consult Gemini directly regarding any court files, raw transcripts, or supplemental files.

**How to leverage this dashboard:**
1. **Analyze Supplemental Case Records:** Upload pleadings, discovery xlsx files, or PDFs in the side shelf.
2. **Assign Context Mandates:** Mark files to either **Assert Support** (formulate corroborative narratives) or **Assert Contradict** (flag logical omissions, verbal hedges, or evasiveness).
3. **Draft Legal Material:** Issue specific questions to create tailored cross-examination structures, impeachments, or trial memorandum drafts.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, []);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Handle local text file uploads and read them
  const handleFileUpload = (files: FileList | null) => {
    if (!files) return;

    Array.from(files).forEach((file) => {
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

  const handleQuickPrompt = (promptText: string) => {
    setInputVal(promptText);
  };

  const handleSend = async () => {
    if (!inputVal.trim() && attachedDocs.length === 0) return;

    const userMessageText = inputVal;
    setInputVal('');
    setApiError(null);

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
      const chatHistory = messages
        .filter((m) => m.id !== 'welcome')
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
        content: data.text || 'No response matches compiled structures.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      console.error('Chat error:', err);
      setApiError(err.message || 'Failed to exchange queries with Gemini AI backend. Ensure environment keys are set.');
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
    const cleanText = content.replace(/[#*`>]/g, '').trim();
    onLoadToSandbox(cleanText);
    setActiveTab('stage1');
  };

  const resetConversation = () => {
    if (window.confirm('Are you sure you want to clear current chat logs and start afresh?')) {
      setMessages([
        {
          id: 'welcome',
          role: 'model',
          content: `### Litigation Assistance Sandbox

Welcome to the litigation context query sandbox. You can consult Gemini directly regarding any court files, raw transcripts, or supplemental files.

**How to leverage this dashboard:**
1. **Analyze Supplemental Case Records:** Upload pleadings, discovery xlsx files, or PDFs in the side shelf.
2. **Assign Context Mandates:** Mark files to either **Assert Support** (formulate corroborative narratives) or **Assert Contradict** (flag logical omissions, verbal hedges, or evasiveness).
3. **Draft Legal Material:** Issue specific questions to create tailored cross-examination structures, impeachments, or trial memorandum drafts.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setApiError(null);
    }
  };

  return (
    <div id="gemini-chat-workbench" className="space-y-6">
      <div className="bg-zinc-900 border border-zinc-850 rounded-2xl p-5 relative overflow-hidden">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-teal-500/10 border border-teal-500/20 rounded-xl">
              <Brain className="w-5.5 h-5.5 text-teal-400" />
            </div>
            <div>
              <h2 className="text-xs font-bold font-mono text-zinc-100 uppercase tracking-wide flex items-center gap-2">
                Discovery Sandbox Context Chat
                <span className="bg-zinc-950 text-[9px] text-teal-400 border border-teal-500/20 px-2.5 py-0.5 rounded-full tracking-wider font-bold">
                  GEMINI 3.5
                </span>
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Formulate evidentiary assertions or systematically locate gaps using multi-document processing.
              </p>
            </div>
          </div>
          <button
            onClick={resetConversation}
            className="px-3 py-1.5 bg-zinc-950 hover:bg-zinc-800 border border-zinc-850 text-zinc-400 hover:text-zinc-200 rounded-xl text-[10px] font-mono uppercase flex items-center space-x-1.5 transition cursor-pointer select-none"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Clear Chat History</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-stretch">
        <div className="bg-zinc-900 rounded-2xl border border-zinc-850 p-4.5 space-y-5 flex flex-col h-[640px]">
          <div className="space-y-1">
            <h3 className="text-[10px] font-bold font-mono text-zinc-350 uppercase tracking-widest flex items-center justify-between">
              <span>Case Document Shelf</span>
              <span className="text-[9px] bg-zinc-950 px-2 py-0.5 rounded text-zinc-500">
                {attachedDocs.length} Active
              </span>
            </h3>
            <p className="text-xs text-zinc-400">
              Attach supplemental XLSX, CSV, or Text datasets to customize the chat query.
            </p>
          </div>

          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`cursor-pointer border border-dashed rounded-xl p-4 flex flex-col items-center justify-center text-center transition-all ${
              isDragOver
                ? 'border-teal-400 bg-teal-500/5'
                : 'border-zinc-800 bg-zinc-950/40 hover:bg-zinc-950 hover:border-zinc-700'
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
            <UploadCloud className="w-7 h-7 text-zinc-550 mb-1.5" />
            <span className="text-xs font-mono font-bold text-zinc-300">
              Upload Supplemental Files
            </span>
            <span className="text-[9px] font-mono text-zinc-500 mt-0.5 uppercase">
              Supports .txt, .csv, and custom log snapshots
            </span>
          </div>

          <div className="space-y-1.5 bg-zinc-950 p-2.5 rounded-xl border border-zinc-850">
            <h4 className="text-[9px] font-mono uppercase text-zinc-500 font-bold tracking-wider flex items-center justify-between">
              <span>Trial Exhibits</span>
              <span className="text-[8px] text-teal-400">1-CLICK ACTIVATE</span>
            </h4>
            <div className="flex flex-col gap-1">
              {CASE_EVIDENCE_DOCUMENTS.map((doc) => {
                const isAttached = attachedDocs.some((d) => d.id === doc.id);
                return (
                  <button
                    key={doc.id}
                    onClick={() => attachPreloadedDoc(doc)}
                    disabled={isAttached}
                    className={`text-left p-1.5 rounded-lg transition border text-[10px] font-mono flex items-center justify-between min-w-0 ${
                      isAttached
                        ? 'bg-zinc-900 border-zinc-900 text-zinc-650 cursor-not-allowed opacity-40'
                        : 'bg-teal-500/5 hover:bg-teal-500/10 border-teal-500/15 text-zinc-300 cursor-pointer'
                    }`}
                  >
                    <span className="truncate pr-1" title={doc.name}>{doc.name}</span>
                    {isAttached ? (
                      <span className="text-[8px] text-zinc-500">Active</span>
                    ) : (
                      <span className="text-teal-400 font-bold">+</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar space-y-2 min-h-0 pr-0.5">
            {attachedDocs.length === 0 ? (
              <div className="py-10 border border-dashed border-zinc-800 rounded-xl flex flex-col items-center justify-center text-center text-zinc-500 bg-zinc-950/20 h-full">
                <FileText className="w-8 h-8 text-zinc-700 mb-1.5" />
                <span className="text-xs font-mono">No attached document context lines.</span>
              </div>
            ) : (
              attachedDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="p-3 bg-zinc-950 rounded-xl border border-zinc-850 space-y-2 relative"
                >
                  <div className="flex items-center justify-between min-w-0">
                    <span className="text-xs font-mono text-zinc-300 truncate font-semibold block uppercase">{doc.name}</span>
                    <button onClick={() => deleteDoc(doc.id)} className="text-zinc-500 hover:text-rose-450 pr-1">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <button
                    onClick={() => toggleDocPurpose(doc.id)}
                    className={`w-full py-1 rounded text-[9px] font-mono uppercase font-bold tracking-tight transition ${
                      doc.purpose === 'support' ? 'bg-teal-500/10 text-teal-400' : 'bg-rose-500/10 text-rose-400'
                    }`}
                  >
                    {doc.purpose === 'support' ? '⚖️ Assert Supporting Facts' : '❌ Assert Opposing Contradict'}
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <div id="gemini-chat-container" className="xl:col-span-2 bg-zinc-900 rounded-2xl border border-zinc-850 p-4.5 flex flex-col h-[640px]">
          <div className="pb-2 text-xs font-mono border-b border-zinc-800 text-zinc-450 font-bold flex justify-between uppercase">
            <span>Query Resolution Sandbox Feed</span>
            <span>{isLoading ? 'Processing Pipeline' : 'Idle and Synced'}</span>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar py-3 space-y-3.5 min-h-0 select-text">
            {messages.map((m) => (
              <div key={m.id} className={`flex gap-2 max-w-[90%] ${m.role === 'model' ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}>
                <div className="space-y-1">
                  <div className={`p-3.5 rounded-xl text-xs selection:bg-teal-500 select-text ${m.role === 'model' ? 'bg-zinc-950 text-zinc-300 border border-zinc-855' : 'bg-teal-500/10 text-zinc-100 border border-teal-500/10'}`}>
                    <div className="space-y-2 whitespace-pre-wrap">
                      {m.content.split('\n').map((line, idx) => {
                        if (line.startsWith('### ')) {
                          return <h4 key={idx} className="text-xs font-bold font-mono text-zinc-100 uppercase tracking-wider mt-2">{line.replace('### ', '')}</h4>;
                        }
                        if (line.startsWith('## ')) {
                          return <h3 key={idx} className="text-xs font-bold font-mono text-zinc-200 uppercase tracking-widest mt-2 border-b border-zinc-850 pb-1">{line.replace('## ', '')}</h3>;
                        }
                        if (line.startsWith('* ') || line.startsWith('- ')) {
                          return (
                            <li key={idx} className="list-disc list-inside ml-2 text-zinc-400">
                              {line.substring(2)}
                            </li>
                          );
                        }
                        return <p key={idx}>{line}</p>;
                      })}
                    </div>
                  </div>
                  {m.role === 'model' && m.id !== 'welcome' && (
                    <div className="flex items-center space-x-2 pl-1 text-[10px] font-mono text-zinc-500">
                      <button onClick={() => copyToClipboard(m.id, m.content)} className="hover:text-zinc-200">
                        {copiedMessageId === m.id ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="p-3 bg-zinc-950 text-zinc-400 border border-zinc-855 rounded-xl text-xs font-mono animate-pulse inline-block">
                Querying language framework and supplementary files...
              </div>
            )}
          </div>

          <div className="pt-3.5 border-t border-zinc-800 shrink-0 space-y-2.5">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleSend()}
                placeholder="Type litigation inquiry, or select from prompts..."
                className="flex-1 px-3 py-2.5 bg-zinc-950 border border-zinc-855 rounded-xl text-xs font-mono text-zinc-200 placeholder-zinc-650 focus:outline-none focus:ring-1 focus:ring-teal-500"
                disabled={isLoading}
              />
              <button
                onClick={handleSend}
                disabled={isLoading}
                className="bg-teal-500 hover:bg-teal-400 text-zinc-950 font-bold font-mono text-xs px-4 py-2.5 rounded-xl uppercase shrink-0 transition cursor-pointer"
              >
                Transmit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
