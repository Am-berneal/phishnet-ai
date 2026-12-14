'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import ExtensionShell from '@/components/ExtensionShell';
import Badge from '@/components/Badge';
import { staggerContainer, staggerItem } from '@/components/PageTransition';
import { historyRows } from '@/lib/data';

export default function ExtensionHistory() {
  const rows = historyRows.slice(0, 6);

  return (
    <ExtensionShell
      title={
        <header className="flex items-center justify-between gap-sm px-lg py-md bg-surface-container-lowest border-b border-outline-variant">
          <div className="flex items-center gap-sm">
            <Link href="/extension/verdict" className="inline-flex items-center justify-center w-7 h-7 rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors duration-state-change" aria-label="Back to current email verdict">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
            </Link>
            <span className="relative w-6 h-6 shrink-0 rounded-sm overflow-hidden bg-[#0b1726]">
              <Image src="/logo.png" alt="PhishNet logo" fill className="object-cover" />
            </span>
            <span className="font-headline text-title-md text-on-surface">Scan History</span>
          </div>
        </header>
      }
    >
      <div className="p-lg flex flex-col gap-md">
        <div className="flex items-center justify-between gap-sm">
          <h1 className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider">Recent Scans</h1>
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">{rows.length} audited</span>
        </div>

        <motion.ul variants={staggerContainer} initial="hidden" animate="show" className="rounded-md border border-outline-variant bg-surface-container-lowest divide-y divide-outline-variant overflow-hidden">
          {rows.map((r) => (
            <motion.li key={r.id} variants={staggerItem}>
              <Link href="/extension/verdict" className="w-full text-left flex flex-col gap-xs px-md py-md hover:bg-surface-container-low transition-colors duration-state-change block">
                <div className="flex items-start justify-between gap-sm">
                  <span className="font-title text-title-sm text-on-surface leading-snug min-w-0 flex-1">{r.subject}</span>
                  <Badge verdict={r.verdict} />
                </div>
                <div className="flex items-center justify-between gap-sm">
                  <span className="font-mono text-mono-sm text-on-surface-variant truncate">{r.sender}</span>
                  <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums shrink-0">{r.time}</span>
                </div>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {3 - r.agentsFailed.length} of 3 checks passed · {r.status}
                </span>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </ExtensionShell>
  );
}
