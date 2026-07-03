import React from 'react';
import { ChevronLeft, Menu, Type, Maximize2 } from 'lucide-react';

interface HeaderProps {
  litigationPhase: string;
  forumCourt: string;
  caseName: string;
  docketNumber: string;
  isSidebarExpanded: boolean;
  onToggleSidebar: () => void;
  fontSize: 'text-xs' | 'text-sm' | 'text-base' | 'text-lg';
  setFontSize: (size: 'text-xs' | 'text-sm' | 'text-base' | 'text-lg') => void;
  fontFamily: 'font-sans' | 'font-serif' | 'font-mono';
  setFontFamily: (family: 'font-sans' | 'font-serif' | 'font-mono') => void;
}

export const Header: React.FC<HeaderProps> = ({
  litigationPhase,
  forumCourt,
  caseName,
  docketNumber,
  isSidebarExpanded,
  onToggleSidebar,
  fontSize,
  setFontSize,
  fontFamily,
  setFontFamily,
}) => {
  return (
    <header className="bg-zinc-950 border-b border-zinc-900 sticky top-0 z-45 w-full px-4 sm:px-6 py-4">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        {/* Title and Sidebar Toggle Button */}
        <div className="flex items-center space-x-3.5 flex-1 min-w-0">
          <button
            onClick={onToggleSidebar}
            id="toggle-sidebar-button"
            className="p-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 rounded-xl transition duration-150 cursor-pointer flex items-center justify-center shrink-0"
            title={isSidebarExpanded ? "Collapse Sidebar" : "Expand Sidebar"}
          >
            {isSidebarExpanded ? (
              <ChevronLeft className="w-5 h-5 text-zinc-400" />
            ) : (
              <Menu className="w-5 h-5 text-zinc-400" />
            )}
          </button>
          
          <div className="min-w-0">
            <div className="flex items-center space-x-2 flex-wrap gap-y-1">
              <span className="bg-zinc-900 text-zinc-300 text-[10px] font-mono px-2 py-0.5 rounded border border-zinc-805 uppercase tracking-wider font-semibold">
                Litigation Document Workspace
              </span>
            </div>
            <h1 className="text-base font-bold text-zinc-100 mt-1 truncate max-w-2xl font-sans" title={caseName}>
              {caseName}
            </h1>
            <p className="text-[11px] text-zinc-450 font-mono mt-0.5">
              Docket No: <span className="text-blue-400 font-semibold">{docketNumber}</span> &bull; {forumCourt}
            </p>
          </div>
        </div>

        {/* Global Typography Controls & Status badging panel */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto shrink-0 justify-end">
          {/* Typography configuration selectors */}
          <div className="flex items-center space-x-2 bg-zinc-900/80 p-1 rounded-xl border border-zinc-800">
            <div className="p-1.5 text-zinc-500 hover:text-zinc-300" title="Change typography settings">
              <Type className="w-4 h-4" />
            </div>
            
            {/* Font Type Select */}
            <select
              value={fontFamily}
              onChange={(e) => setFontFamily(e.target.value as any)}
              className="bg-zinc-950 text-zinc-300 border-none rounded-lg text-xs font-mono px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer text-center"
              title="Font Family Settings"
            >
              <option value="font-sans">Inter (Sans)</option>
              <option value="font-serif">Editorial (Serif)</option>
              <option value="font-mono">JetBrains (Mono)</option>
            </select>

            <span className="h-4 w-px bg-zinc-800" />

            {/* Font Size Select */}
            <select
              value={fontSize}
              onChange={(e) => setFontSize(e.target.value as any)}
              className="bg-zinc-950 text-zinc-300 border-none rounded-lg text-xs font-mono px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer text-center"
              title="Font Size Settings"
            >
              <option value="text-xs">Small (XS)</option>
              <option value="text-sm">Medium (SM)</option>
              <option value="text-base">Large (LG)</option>
              <option value="text-lg">X-Large (XL)</option>
            </select>
          </div>

          {/* Quick status badge */}
          <div className="flex items-center bg-zinc-90 w-full sm:w-auto shadow-sm p-2 px-3 rounded-xl border border-zinc-800/80 justify-between sm:justify-end gap-3.5 text-right shrink-0">
            <div className="flex items-center space-x-1">
              <span className="text-[9px] text-zinc-500 font-mono uppercase tracking-wider">Phase:</span>
              <span className="text-xs text-blue-400 font-mono font-semibold truncate max-w-[130px]" title={litigationPhase}>
                {litigationPhase}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
