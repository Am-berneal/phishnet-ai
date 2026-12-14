'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DesktopShell from '@/components/DesktopShell';
import AnimatedNumber from '@/components/AnimatedNumber';
import { auditLog as seed } from '@/lib/data';

const toneChip: Record<string, string> = {
  primary: 'bg-surface-container text-primary',
  dangerous: 'bg-dangerous-container text-on-dangerous-container',
  suspicious: 'bg-suspicious-container text-on-suspicious-container',
};
const toneIconColor: Record<string, string> = {
  primary: '',
  dangerous: 'text-dangerous',
  suspicious: 'text-suspicious',
};

export default function ActivityLog() {
  const [rows, setRows] = useState(seed.map((r) => ({ ...r, reverted: false })));
  const activeCount = rows.filter((r) => !r.reverted).length;
  const revertedCount = rows.filter((r) => r.reverted).length;

  return (
    <DesktopShell title="Activity Log" description="Reversible audit trail of automated remediations authorized by multi-agent consensus"
      right={
        <div className="flex items-center gap-md">
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">Auto-action threshold: ≥ 92%</span>
          <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-surface-container text-primary">
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">undo</span>
            <span className="font-label text-label-sm">All actions reversible</span>
          </span>
        </div>
      }
    >
      <section aria-label="Automated remediation summary" className="grid grid-cols-3 divide-x divide-outline-variant rounded-md border border-outline-variant bg-surface-container-lowest -mt-sm">
        <div className="px-lg py-md flex items-center justify-between gap-md">
          <span className="font-label text-label-sm text-on-surface-variant">Automated Actions (7d)</span>
          <span className="font-headline text-headline-sm text-on-surface tabular-nums"><AnimatedNumber value={11} /></span>
        </div>
        <div className="px-lg py-md flex items-center justify-between gap-md">
          <span className="font-label text-label-sm text-on-surface-variant">Active Remediations</span>
          <span className="font-headline text-headline-sm text-primary tabular-nums">{activeCount}</span>
        </div>
        <div className="px-lg py-md flex items-center justify-between gap-md">
          <span className="font-label text-label-sm text-on-surface-variant">Reverted via Undo</span>
          <span className="font-headline text-headline-sm text-on-surface tabular-nums">{revertedCount}</span>
        </div>
      </section>

      <section aria-labelledby="audit-trail-heading" className="rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden">
        <div className="px-lg py-md bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-md">
          <h2 id="audit-trail-heading" className="font-headline text-title-md text-on-surface">Automated Action Audit Trail</h2>
          <span className="font-body text-body-sm text-on-surface-variant">Every automated action retains full state history for instant reversal</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface text-on-surface-variant">
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Timestamp</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Action Taken</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Triggering Email</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Verdict Confidence</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider text-right">Reversibility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {rows.map((r, i) => (
                <motion.tr
                  key={r.subject}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className={r.reverted ? 'bg-surface-container-low' : 'hover:bg-surface-container-low transition-colors duration-state-change'}
                >
                  <td className="px-lg py-md font-mono text-mono-sm text-on-surface-variant tabular-nums whitespace-nowrap">{r.time}</td>
                  <td className="px-lg py-md">
                    <span className={`inline-flex items-center gap-xs px-sm py-xs rounded font-label text-label-sm ${toneChip[r.tone]} ${r.reverted ? 'line-through opacity-60' : ''}`}>
                      <span className={`material-symbols-outlined text-[14px] ${toneIconColor[r.tone]}`} aria-hidden="true">{r.icon}</span>
                      {r.action}
                    </span>
                  </td>
                  <td className="px-lg py-md">
                    <div className="flex flex-col">
                      <span className={`font-title text-title-sm ${r.reverted ? 'text-on-surface-variant' : 'text-on-surface'}`}>{r.subject}</span>
                      <span className="font-mono text-mono-sm text-on-surface-variant">{r.sender}</span>
                    </div>
                  </td>
                  <td className="px-lg py-md">
                    <div className="flex items-center gap-sm">
                      <span className="font-mono text-mono-sm text-dangerous tabular-nums">{r.confidence}%</span>
                      <span className="font-body text-body-sm text-on-surface-variant">· {r.agreed}</span>
                    </div>
                  </td>
                  <td className="px-lg py-md text-right">
                    <AnimatePresence mode="wait">
                      {r.reverted ? (
                        <motion.span
                          key="reverted"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="inline-flex items-center gap-xs font-mono text-mono-sm text-safe"
                        >
                          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">check_circle</span>
                          Reverted just now
                        </motion.span>
                      ) : (
                        <motion.button
                          key="undo"
                          whileTap={{ scale: 0.95 }}
                          type="button"
                          onClick={() =>
                            setRows((prev) => prev.map((row, idx) => (idx === i ? { ...row, reverted: true } : row)))
                          }
                          className="inline-flex items-center gap-xs px-md py-xs rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low transition-colors duration-state-change"
                        >
                          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">undo</span>
                          <span className="font-label text-label-sm">Undo</span>
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </DesktopShell>
  );
}
