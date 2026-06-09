import React from 'react';
import { Gavel, Scale, Terminal, Database, FileText, Sparkles } from 'lucide-react';

interface HeaderProps {
  litigationPhase: string;
  forumCourt: string;
  caseName: string;
  docketNumber: string;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  litigationPhase,
  forumCourt,
  caseName,
  docketNumber,
  activeTab,
  setActiveTab,
}) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Database },
    { id: 'stage1', label: '1. Formatting', icon: FileText },
    { id: 'stage2', label: '2. Linguistics', icon: Terminal },
    { id: 'stage3', label: '3. Compliance (IRAC)', icon: Scale },
    { id: 'stage4', label: '4. Issue Registry', icon: Gavel },
    { id: 'stage5', label: '5. Appellate Brief', icon: FileText },
    { id: 'stage6', label: '6. Self-Audit', icon: Scale },
    { id: 'stage7', label: '7. Gemini Chat', icon: Sparkles },
    { id: 'drive', label: '8. Google Drive', icon: Database },
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center py-4 space-y-4 md:space-y-0">
          <div>
            <div className="flex items-center space-x-2">
              <span className="bg-teal-500/10 text-teal-400 text-xs font-mono px-2 py-0.5 rounded border border-teal-500/20 uppercase tracking-widest">
                vΩ+ Supreme Execution
              </span>
              <span className="bg-slate-800 text-slate-400 text-[10px] font-mono px-1.5 py-0.5 rounded uppercase tracking-wider">
                CLOS-Ω Kernel v2.0
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-semibold font-display tracking-tight text-slate-100 mt-1">
              {caseName}
            </h1>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Docket No: <span className="text-teal-400 font-medium">{docketNumber}</span> &bull; {forumCourt}
            </p>
          </div>

          <div className="flex flex-col md:flex-end text-left md:text-right space-y-1 bg-slate-950 p-3 rounded-lg border border-slate-800/80 w-full md:w-auto">
            <div className="flex items-center justify-between md:justify-end space-x-2">
              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Litigation Phase:</span>
              <span className="text-xs text-amber-400 font-mono uppercase font-semibold tracking-wide">
                {litigationPhase}
              </span>
            </div>
            <div className="flex items-center justify-between md:justify-end space-x-2">
              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Cognitive Grade:</span>
              <span className="text-xs text-teal-400 font-mono font-medium tracking-wide">
                SUPREME COURT SURVIVABLE
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto no-scrollbar space-x-1 pb-1 scroll-smooth">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 border-b-2 text-xs font-mono tracking-wider transition-all duration-150 uppercase whitespace-nowrap ${
                  isActive
                    ? 'border-teal-500 text-teal-400 bg-teal-500/5 font-semibold'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-teal-400' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
