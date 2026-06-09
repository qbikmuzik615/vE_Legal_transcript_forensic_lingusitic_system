import React from 'react';
import { ForensicMetric } from '../types';
import { SPEAKER_PROFILES, LINGUISTIC_MARKERS_CATALOGUE } from '../analysis/forensicAnalysis';
import { BarChart, Gauge, Compass, AlertCircle, Quote } from 'lucide-react';

interface Stage2LinguisticsProps {
  metrics: ForensicMetric[];
}

export const Stage2Linguistics: React.FC<Stage2LinguisticsProps> = ({ metrics }) => {
  // SVG Calculations for Word Share Chart
  const totalWords = metrics.reduce((acc, current) => acc + current.wordCount, 0);
  
  // Custom SVG Bar Chart sizing
  const chartHeight = 160;
  const chartWidth = 500;
  let accumulatedWidth = 0;

  // SGR colors for speakers
  const colors = [
    'stroke-teal-500 fill-teal-500/10',
    'stroke-indigo-500 fill-indigo-500/10',
    'stroke-amber-500 fill-amber-500/10',
    'stroke-purple-500 fill-purple-500/10'
  ];

  const borderColors = [
    'border-teal-500/30 text-teal-400 bg-teal-500/5',
    'border-indigo-500/30 text-indigo-400 bg-indigo-500/5',
    'border-amber-500/30 text-amber-400 bg-amber-500/5',
    'border-purple-500/30 text-purple-400 bg-purple-500/5'
  ];

  return (
    <div className="space-y-8">
      {/* 2.1 Multi-Dimensional Linguistic Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Word Counts Dominance Custom SVG Chart */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm uppercase font-mono font-bold tracking-wider text-slate-100 flex items-center space-x-2">
              <BarChart className="w-4 h-4 text-teal-400" />
              <span>Statement Dominance (Word Share Ratio)</span>
            </h3>
            <span className="text-[10px] font-mono text-slate-500">Total Words: {totalWords}</span>
          </div>

          {/* SVG Pie Representation */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 py-2">
            <svg height={140} width={140} className="transform -rotate-90">
              {metrics.map((item, idx) => {
                const ratio = item.wordCount / totalWords;
                const percentage = ratio * 100;
                // Calculate stroke dasharray
                const strokeDasharray = `${percentage} ${100 - percentage}`;
                // Calculate stroke offset accumulated
                let previousPercentagesTotal = 0;
                for (let i = 0; i < idx; i++) {
                  previousPercentagesTotal += (metrics[i].wordCount / totalWords) * 100;
                }
                const strokeOffset = 100 - previousPercentagesTotal;
                
                const hoverColors = [
                  'text-teal-400',
                  'text-indigo-400',
                  'text-amber-400',
                  'text-purple-400'
                ];

                return (
                  <circle
                    key={idx}
                    r="15.915"
                    cx="21"
                    cy="21"
                    fill="transparent"
                    stroke={idx === 0 ? '#14b8a6' : idx === 1 ? '#6366f1' : idx === 2 ? '#f59e0b' : '#a855f7'}
                    strokeWidth="4"
                    strokeDasharray={strokeDasharray}
                    strokeDashoffset={strokeOffset}
                    className="origin-center transition-all duration-300 hover:stroke-[5px]"
                    transform="scale(3.33)"
                    style={{ transformOrigin: '21px 21px' }}
                  />
                );
              })}
              {/* Central Hole for Donut-Feel */}
              <circle r="40" cx="70" cy="70" fill="#0f172a" />
              <text x="70" y="75" textAnchor="middle" className="fill-slate-300 font-mono text-[10px] font-bold uppercase tracking-wider">
                Verbal Node
              </text>
            </svg>

            {/* Legend layout */}
            <div className="flex-1 space-y-2.5 w-full">
              {metrics.map((item, idx) => {
                const wordShare = ((item.wordCount / totalWords) * 100).toFixed(1);
                return (
                  <div key={idx} className="flex justify-between items-center text-xs font-mono p-1 px-2 rounded hover:bg-slate-950 transition">
                    <div className="flex items-center space-x-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${idx === 0 ? 'bg-teal-500' : idx === 1 ? 'bg-indigo-500' : idx === 2 ? 'bg-amber-500' : 'bg-purple-500'}`} />
                      <span className="text-slate-300 font-medium limit-char-15 truncate">{item.speakerName}</span>
                    </div>
                    <span className="text-slate-400 font-bold">{wordShare}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Conversational Trajectory line graph */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm uppercase font-mono font-bold tracking-wider text-slate-100 flex items-center space-x-2">
              <Compass className="w-4 h-4 text-indigo-400" />
              <span>Hearsay & Veracity Volatility timeline</span>
            </h3>
            <span className="text-[10px] font-mono text-rose-500 animate-pulse">&bull; Active anomaly detected</span>
          </div>

          {/* SVG Custom Line Chart */}
          <div className="relative pt-2">
            <svg viewBox="0 0 100 45" className="w-full">
              {/* Zero/Baseline indicator */}
              <line x1="0" y1="35" x2="100" y2="35" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="1 1" />
              {/* Anomaly ceiling indicate */}
              <line x1="0" y1="10" x2="100" y2="10" stroke="#f43f5e" strokeWidth="0.3" strokeDasharray="1 1" />
              <text x="2" y="8" className="fill-rose-500/80 font-mono text-[2.5px] uppercase tracking-wider">Tension Critical Cap</text>

              {/* Trajectory path */}
              <path
                d="M 5,30 Q 15,12 25,28 T 45,8 T 65,34 T 85,15 T 95,20"
                fill="none"
                stroke="url(#tensionGradient)"
                strokeWidth="1.2"
                strokeLinecap="round"
                className="drop-shadow-[0_2px_4px_rgba(20,184,166,0.2)]"
              />

              {/* Data Node Indicators */}
              <g className="cursor-pointer">
                {/* Repossession / Money lies Node */}
                <circle cx="15" cy="15" r="1.5" className="fill-rose-500 stroke-slate-950 stroke-[0.3]" />
                {/* Vaccine Objection redirection Node */}
                <circle cx="45" cy="8" r="1.5" className="fill-amber-400 stroke-slate-950 stroke-[0.3]" />
                {/* CMA Expulsion Node */}
                <circle cx="65" cy="34" r="1.5" className="fill-teal-500 stroke-slate-950 stroke-[0.3]" />
                {/* unsworn attorney testifying Node */}
                <circle cx="85" cy="15" r="1.5" className="fill-rose-500 stroke-slate-950 stroke-[0.3]" />
              </g>

              {/* Gradient definitions */}
              <defs>
                <linearGradient id="tensionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#14b8a6" />
                  <stop offset="50%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#f43f5e" />
                </linearGradient>
              </defs>
            </svg>

            {/* Timelines label legend */}
            <div className="grid grid-cols-4 gap-1 text-[9px] font-mono text-slate-500 mt-2 text-center">
              <div>
                <p className="font-semibold text-slate-400">[00:27-1:45]</p>
                <p className="scale-90 origin-top">Debt schedules</p>
              </div>
              <div>
                <p className="font-semibold text-slate-400">[01:50-2:34]</p>
                <p className="scale-90 origin-top">Unemployment & COVID</p>
              </div>
              <div>
                <p className="font-semibold text-slate-400">[03:22-4:06]</p>
                <p className="scale-90 origin-top">NA & CMA groups</p>
              </div>
              <div>
                <p className="font-semibold text-slate-400">[04:36-End]</p>
                <p className="scale-90 origin-top">Unsworn Testimony</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2.2 Numerical Metrics Matrix Table */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
        <div className="p-4 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
          <span className="text-xs uppercase font-mono font-bold tracking-wider text-slate-100 flex items-center space-x-2">
            <Gauge className="w-4 h-4 text-emerald-400" />
            <span>Forensic Utterance & Probativity Scorecard</span>
          </span>
          <span className="bg-slate-950 text-slate-400 text-[10px] font-mono p-1 rounded">Metrics Verified §§</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className="bg-slate-950 text-slate-500 border-b border-slate-800 uppercase text-[10px]">
                <th className="p-4 py-3">Speaker & Role</th>
                <th className="p-4 py-3 text-right">Word Count</th>
                <th className="p-4 py-3 text-right">Interruptions</th>
                <th className="p-4 py-3 text-right">Interrupted By</th>
                <th className="p-4 py-3 text-right">Questions Asked</th>
                <th className="p-4 py-3 text-right">Qs Received</th>
                <th className="p-4 py-3 text-right text-amber-400">Hedging Density</th>
                <th className="p-4 py-3 text-right text-teal-400">Certainty Index</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {metrics.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-900/40 transition">
                  <td className="p-4">
                    <p className="font-bold text-slate-200">{item.speakerName}</p>
                    <p className="text-[10px] text-slate-500 scale-95 origin-left font-light">{item.role}</p>
                  </td>
                  <td className="p-4 text-right">
                    <span className="font-bold">{item.wordCount}</span>
                    <span className="text-slate-500 text-[10px] ml-1">({item.speechPercentage}%)</span>
                  </td>
                  <td className="p-4 text-right">{item.interruptionsMade}</td>
                  <td className="p-4 text-right">{item.interruptedBy}</td>
                  <td className="p-4 text-right text-sky-400/80">{item.questionsAsked}</td>
                  <td className="p-4 text-right text-purple-400/80">{item.questionsReceived}</td>
                  <td className="p-4 text-right font-medium text-amber-400/90">{item.hedgingCount}</td>
                  <td className="p-4 text-right font-medium text-teal-400/90">{item.certaintyCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2.3 Detailed Linguistic Pattern Catalogue */}
      <div className="space-y-4">
        <h3 className="text-xs uppercase font-mono font-bold tracking-wider text-slate-400 flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 text-amber-500" />
          <span>Forensic Linguistic Marker Logs</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LINGUISTIC_MARKERS_CATALOGUE.map((marker, idx) => {
            const isCritical = marker.type === 'UNSWORN_ADVOCATE_TESTIMONY' || marker.type === 'EVASIVE_CHOICE';
            return (
              <div
                key={idx}
                className="bg-slate-900 p-4 rounded-xl border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-slate-500">{marker.timestamp} &bull; {marker.speaker}</span>
                    <span
                      className={`text-[9px] font-mono leading-none px-1.5 py-0.5 rounded font-bold uppercase tracking-wider ${
                        isCritical
                          ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                          : 'bg-amber-400/10 text-amber-400 border border-amber-400/20'
                      }`}
                    >
                      {marker.type}
                    </span>
                  </div>
                  <div className="text-slate-100 flex items-start space-x-2 pt-1">
                    <Quote className="w-3.5 h-3.5 text-slate-600 shrink-0 mt-0.5" />
                    <p className="text-xs italic text-slate-300 font-mono inline leading-relaxed">
                      "{marker.textCut}"
                    </p>
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-800/80">
                  <p className="text-xs text-slate-400 leading-normal">
                    <span className="font-semibold text-slate-300 font-mono block text-[10px] uppercase mb-0.5">Forensic Analysis:</span>
                    {marker.explanation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
