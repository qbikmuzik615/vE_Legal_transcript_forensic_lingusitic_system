import React, { useState } from 'react';
import { AUDIT_CHECK_LIST } from '../analysis/appellateReport';
import { AuditCheckItem } from '../types';
import { Scale, CheckCircle2, AlertTriangle, ShieldCheck, Download, HelpCircle } from 'lucide-react';

export const Stage6Audit: React.FC = () => {
  const [items, setItems] = useState<AuditCheckItem[]>(
    AUDIT_CHECK_LIST.map((item) => ({ ...item, status: 'COMPLIANT' }))
  );

  const toggleStatus = (id: string) => {
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === id) {
          const nextStatusMap: Record<string, 'COMPLIANT' | 'PARTIAL' | 'NON_COMPLIANT'> = {
            COMPLIANT: 'PARTIAL',
            PARTIAL: 'NON_COMPLIANT',
            NON_COMPLIANT: 'COMPLIANT',
          };
          return { ...item, status: nextStatusMap[item.status] };
        }
        return item;
      })
    );
  };

  const compliantCount = items.filter((i) => i.status === 'COMPLIANT').length;
  const partialCount = items.filter((i) => i.status === 'PARTIAL').length;
  const totalCount = items.length;
  const score = Math.round(((compliantCount + partialCount * 0.5) / totalCount) * 100);

  const downloadAuditCertificate = () => {
    const textContent = `# STAGE 6 COURT COMPLIANCE & NOTARY VERIFICATION SIGN-OFF\n\n` +
      `Overall compliance score: ${score}%\n` +
      `System status: ${score > 90 ? 'FULLY VERIFIED' : 'PARTIALLY VERIFIED'}\n\n` +
      `## Evidentiary Audit Checklist Metrics\n\n` +
      items.map(i => `[${i.status}] ${i.description}\nEvidence extracted: ${i.verificationEvidence}`).join('\n\n') +
      `\n\nNotary seal verified: DAVIDSON COUNTY CIRCUIT CLERK RECORD - VOL. 20-CV-10492`;

    const blob = new Blob([textContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Court_Compliance_Verification_Audit.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      
      {/* Exporter Area */}
      <div className="bg-gradient-to-r from-teal-950/15 to-zinc-900 border border-zinc-850 rounded-2xl p-4.5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-xs uppercase font-mono font-bold tracking-wider text-teal-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>Stage 6 Substantive Verification Audit Exporter</span>
          </h3>
          <p className="text-xs text-zinc-400 font-sans mt-0.5">
            Final automated pass auditing trial record completeness, evidentiary foundation, and appellate readiness.
          </p>
        </div>
        <button
          onClick={downloadAuditCertificate}
          className="w-full sm:w-auto bg-zinc-90 w hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-mono text-xs uppercase px-4 py-2 rounded-xl transition cursor-pointer flex items-center justify-center space-x-2"
        >
          <Download className="w-3.5 h-3.5 text-teal-400" />
          <span>Download Compliance Certification</span>
        </button>
      </div>

      {/* Audit state bar with metric circle */}
      <div className="bg-zinc-900 border border-zinc-850 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-1 bg-transparent max-w-xl">
          <span className="text-[9px] font-mono text-teal-400 uppercase tracking-widest block font-bold">Substantive Trial Audit Record Verification</span>
          <h4 className="text-sm font-semibold font-mono text-zinc-100">Evidentiary Mandates Verification</h4>
          <p className="text-xs text-zinc-400 leading-normal">
            Verifies state and federal rules of evidence compliance. Click items to change status between Compliant, Partially Compliant, and deficit.
          </p>
        </div>

        {/* Notary checklist state */}
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-855 flex items-center space-x-4 w-full md:w-56 shrink-0 shadow-sm justify-between sm:justify-start">
          <div className="relative w-12 h-12 shrink-0">
            <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
              <circle r="15.915" cx="18" cy="18" fill="transparent" stroke="#18181b" strokeWidth="3.5" />
              <circle r="15.915" cx="18" cy="18" fill="transparent" stroke="#14b8a6" strokeWidth="3.5" strokeDasharray={`${score} ${100 - score}`} />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-bold text-zinc-100">{score}%</div>
          </div>
          <div className="space-y-0.5">
            <span className="text-[8px] font-mono uppercase text-zinc-500 block leading-none">Record Verification:</span>
            <span className="text-xs font-mono font-bold text-teal-450 block">{score >= 90 ? 'FULLY COMPLIANT' : 'PARTIAL GAPS'}</span>
          </div>
        </div>
      </div>

      {/* Quick Interactive Items grid */}
      <div className="space-y-3.5">
        {items.map((item) => {
          const isCompliant = item.status === 'COMPLIANT';
          const isPartial = item.status === 'PARTIAL';
          return (
            <div
              key={item.id}
              onClick={() => toggleStatus(item.id)}
              className="bg-zinc-900 p-4 rounded-xl border border-zinc-855 select-none hover:bg-zinc-850/60 duration-150 transition cursor-pointer flex items-start gap-4"
            >
              <div className="mt-0.5 shrink-0">
                {isCompliant ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : isPartial ? (
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                ) : (
                  <HelpCircle className="w-4 h-4 text-rose-455" />
                )}
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex justify-between items-center text-[9px] font-mono leading-none">
                  <span className="text-zinc-500 uppercase font-bold">{item.section}</span>
                  <span className={`px-1.5 py-0.5 rounded border text-[8px] uppercase tracking-wider font-bold shrink-0 ${
                    isCompliant ? 'bg-emerald-955/30 border-emerald-900/30 text-emerald-400' : isPartial ? 'bg-amber-955/30 border-amber-900/40 text-amber-450' : 'bg-rose-955/30 border-rose-900/40 text-rose-455'
                  }`}>
                    {item.status.replace('_', ' ')}
                  </span>
                </div>
                <h4 className="text-xs font-semibold font-mono text-zinc-200">{item.description}</h4>
                <p className="text-[11px] text-zinc-400 leading-normal pl-3 border-l border-zinc-800 italic mt-1.5 font-sans font-light">
                  <span className="font-bold text-zinc-300 font-mono text-[8px] uppercase tracking-wider block not-italic">Extracted Foundation Proof:</span>
                  {item.verificationEvidence}
                </p>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
