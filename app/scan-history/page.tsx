'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DesktopShell from '@/components/DesktopShell';
import Badge from '@/components/Badge';
import { FailedAgentPills } from '@/components/AgentIcons';
import { historyRows } from '@/lib/data';

export default function ScanHistory() {
  const [query, setQuery] = useState('');
  const [verdict, setVerdict] = useState('all');

  const rows = useMemo(() => {
    return historyRows.filter((r) => {
      const matchesQuery = !query || `${r.subject} ${r.sender}`.toLowerCase().includes(query.toLowerCase());
      const matchesVerdict = verdict === 'all' || r.verdict === verdict;
      return matchesQuery && matchesVerdict;
    });
  }, [query, verdict]);

  return (
    <DesktopShell title="Scan History" description="Complete audit log of scanned messages, agent failures, and remediation outcomes">
      <section aria-label="Filter scan history" className="rounded-md border border-outline-variant bg-surface-container-lowest p-md flex flex-wrap items-center justify-between gap-md -mt-sm">
        <div className="flex flex-wrap items-center gap-md flex-1 min-w-0">
          <div className="relative w-72">
            <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-md top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">search</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="search"
              placeholder="Search subject or sender..."
              className="w-full pl-9 pr-md py-sm rounded border border-outline-variant bg-surface text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-state-change"
            />
          </div>
          <div className="flex items-center gap-xs">
            <label className="font-label text-label-sm text-on-surface-variant">Verdict:</label>
            <select
              value={verdict}
              onChange={(e) => setVerdict(e.target.value)}
              className="rounded border border-outline-variant bg-surface px-md py-sm font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
            >
              <option value="all">All Verdicts</option>
              <option value="dangerous">Dangerous</option>
              <option value="suspicious">Suspicious</option>
              <option value="safe">Safe</option>
            </select>
          </div>
        </div>
      </section>

      <section aria-label="Scan history table" className="rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-low text-on-surface-variant">
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Verdict</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Subject</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Sender</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Domain Age</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Agents Failed</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Time</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              <AnimatePresence>
                {rows.map((r, i) => (
                  <motion.tr
                    key={r.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, delay: i * 0.02 }}
                    className="hover:bg-surface-container-low transition-colors duration-state-change"
                  >
                    <td className="px-lg py-md"><Badge verdict={r.verdict} /></td>
                    <td className="px-lg py-md font-title text-title-sm text-on-surface">{r.subject}</td>
                    <td className="px-lg py-md font-mono text-mono-sm text-on-surface-variant">{r.sender}</td>
                    <td className="px-lg py-md font-mono text-mono-sm tabular-nums text-on-surface-variant">{r.domainAge}</td>
                    <td className="px-lg py-md"><FailedAgentPills agents={r.agentsFailed} /></td>
                    <td className="px-lg py-md font-mono text-mono-sm tabular-nums text-on-surface-variant">{r.time}</td>
                    <td className="px-lg py-md font-body text-body-sm text-on-surface">{r.status}</td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          {rows.length === 0 && (
            <div className="px-lg py-2xl text-center font-body text-body-sm text-on-surface-variant">No scans match your filters.</div>
          )}
        </div>
        <div className="px-lg py-md bg-surface-container-low border-t border-outline-variant flex items-center justify-between gap-md">
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">Showing {rows.length} of 142 scans</span>
        </div>
      </section>
    </DesktopShell>
  );
}
