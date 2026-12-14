'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DesktopShell from '@/components/DesktopShell';
import Badge from '@/components/Badge';
import StatCard from '@/components/StatCard';
import ProgressBar from '@/components/ProgressBar';
import { queue } from '@/lib/data';

const AGENT_META = [
  { key: 'sender', label: 'Sender Check' },
  { key: 'url', label: 'Link Check' },
  { key: 'content', label: 'Content Check' },
] as const;

export default function AuditWorkspace() {
  const [selected, setSelected] = useState(0);
  const email = queue[selected];
  const [feedback, setFeedback] = useState<string | null>(null);

  const agentResult = (key: string) => (email.agentsFailed.includes(key as any) ? 'FAIL' : 'PASS');

  return (
    <DesktopShell title="Audit Queue" description="Real-time multi-agent inspection for incoming organization mail">
      <div className="grid grid-cols-4 divide-x divide-outline-variant border border-outline-variant rounded-md bg-surface -mt-sm mb-0">
        <div className="px-lg py-sm flex flex-col">
          <span className="font-label text-label-sm text-on-surface-variant">Audited (24h)</span>
          <span className="font-headline text-headline-sm text-on-surface tabular-nums">1,284</span>
        </div>
        <div className="px-lg py-sm flex flex-col">
          <span className="font-label text-label-sm text-on-surface-variant">Dangerous</span>
          <span className="font-headline text-headline-sm text-dangerous tabular-nums">19</span>
        </div>
        <div className="px-lg py-sm flex flex-col">
          <span className="font-label text-label-sm text-on-surface-variant">Suspicious</span>
          <span className="font-headline text-headline-sm text-tertiary tabular-nums">42</span>
        </div>
        <div className="px-lg py-sm flex flex-col">
          <span className="font-label text-label-sm text-on-surface-variant">Median Latency</span>
          <span className="font-headline text-headline-sm text-on-surface tabular-nums">1.4s</span>
        </div>
      </div>

      <div className="grid grid-cols-12 min-w-0 rounded-md border border-outline-variant overflow-hidden -mt-sm">
        <section aria-label="Scanned email queue" className="col-span-4 border-r border-outline-variant bg-surface-container-lowest flex flex-col">
          <div className="px-lg py-md border-b border-outline-variant flex items-center justify-between gap-sm bg-surface-container-low">
            <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider">Flagged & Recent</span>
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">{queue.length} items</span>
          </div>
          <ul className="divide-y divide-outline-variant">
            {queue.map((e, i) => (
              <li key={e.id}>
                <button
                  type="button"
                  onClick={() => {
                    setSelected(i);
                    setFeedback(null);
                  }}
                  className={`relative w-full text-left px-lg py-md flex flex-col gap-xs transition-colors duration-state-change ${
                    i === selected ? 'bg-surface-container-low' : 'hover:bg-surface-container-low'
                  }`}
                >
                  {i === selected && (
                    <motion.span layoutId="queue-active" className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />
                  )}
                  <div className="flex items-start justify-between gap-sm">
                    <span className="font-title text-title-sm text-on-surface leading-snug min-w-0 flex-1">{e.subject}</span>
                    <Badge verdict={e.verdict} />
                  </div>
                  <div className="flex items-center justify-between gap-sm">
                    <span className="font-mono text-mono-sm text-on-surface-variant truncate">{e.sender}</span>
                    <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums shrink-0">{e.time}</span>
                  </div>
                  <div className="flex items-center gap-md pt-xs">
                    {AGENT_META.map((a) => (
                      <span
                        key={a.key}
                        className={`font-mono text-mono-sm tabular-nums ${e.agentsFailed.includes(a.key as any) ? 'text-dangerous' : 'text-safe'}`}
                      >
                        {a.label.split(' ')[0]}: {e.agentsFailed.includes(a.key as any) ? 'FAIL' : 'PASS'}
                      </span>
                    ))}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="Message audit detail" className="col-span-8 p-2xl flex flex-col gap-xl min-w-0 bg-surface-container-lowest">
          <AnimatePresence mode="wait">
            <motion.div
              key={email.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="flex flex-col gap-xl"
            >
              <div className="flex items-start justify-between gap-lg pb-lg border-b border-outline-variant">
                <div className="flex flex-col gap-xs min-w-0">
                  <div className="flex items-center gap-sm">
                    <Badge verdict={email.verdict} />
                    <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                      Scan ID #{email.id.toUpperCase()} · Dec 14, 2026 · {email.time}
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-md text-on-surface text-balance">{email.subject}</h2>
                  <div className="flex flex-wrap items-center gap-lg pt-xs font-mono text-mono-sm text-on-surface-variant">
                    <span>From: {email.sender}</span>
                    <span>To: finance-ops@acme-corp.io</span>
                  </div>
                </div>
                <div className="flex items-center gap-sm shrink-0">
                  <button
                    onClick={() => setFeedback('Message archived and logged to Scan History.')}
                    className="inline-flex items-center justify-center gap-sm px-lg py-sm rounded bg-primary text-on-primary hover:bg-primary-container active:scale-95 transition-all duration-state-change"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">archive</span>
                    <span className="font-label text-label-md">Archive this email</span>
                  </button>
                  <button
                    onClick={() => setFeedback('Message marked as safe and sender noted.')}
                    className="inline-flex items-center justify-center gap-sm px-lg py-sm rounded bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low active:scale-95 transition-all duration-state-change"
                  >
                    <span className="font-label text-label-md">Mark as safe</span>
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-lg py-md rounded-md bg-surface-container-lowest border border-outline-variant flex items-center justify-between gap-md overflow-hidden"
                  >
                    <span className="font-body text-body-sm text-on-surface">{feedback}</span>
                    <button onClick={() => setFeedback(null)} className="font-label text-label-sm text-secondary underline underline-offset-2 shrink-0">
                      Undo
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <section aria-labelledby="evidence-heading" className="rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden">
                <div className="px-lg py-md bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-md">
                  <div className="flex items-center gap-sm">
                    <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">fact_check</span>
                    <h3 id="evidence-heading" className="font-headline text-title-md text-on-surface">Three-Agent Detection Evidence</h3>
                  </div>
                  <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                    {email.agentsFailed.length} failed · {3 - email.agentsFailed.length} passed
                  </span>
                </div>

                <div className="grid grid-cols-3 divide-x divide-outline-variant">
                  {AGENT_META.map((a, idx) => {
                    const fail = email.agentsFailed.includes(a.key as any);
                    return (
                      <motion.div
                        key={a.key}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.06 * idx, duration: 0.25 }}
                        className="p-lg flex flex-col justify-between gap-md"
                      >
                        <div className="flex flex-col gap-sm">
                          <div className="flex items-center justify-between gap-sm">
                            <div className="flex items-center gap-sm">
                              <span className={`material-symbols-outlined text-[20px] ${fail ? 'text-dangerous' : 'text-safe'}`} aria-hidden="true">
                                {fail ? 'cancel' : 'check_circle'}
                              </span>
                              <span className="font-title text-title-md text-on-surface">{a.label}</span>
                            </div>
                            <span className={`font-mono text-mono-sm font-semibold ${fail ? 'text-dangerous' : 'text-safe'}`}>
                              {fail ? 'FAIL' : 'PASS'}
                            </span>
                          </div>
                          <p className="font-body text-body-sm text-on-surface text-pretty">
                            {a.key === 'sender' &&
                              (fail
                                ? `Lookalike domain ${email.sender.split('@')[1]} failed DMARC and SPF alignment.`
                                : 'Sender authentication passed all header checks.')}
                            {a.key === 'url' &&
                              (fail
                                ? 'Obfuscated redirect detected in an inspected link.'
                                : 'No obfuscated redirects found in the inspected links.')}
                            {a.key === 'content' &&
                              (fail
                                ? 'Urgent deadline phrasing requests credential re-entry.'
                                : 'No coercive or urgency language detected.')}
                          </p>
                        </div>
                        <div className="pt-sm border-t border-surface-container flex flex-col gap-xs">
                          <div className="flex items-baseline justify-between gap-sm">
                            <span className="font-label text-label-sm text-on-surface-variant">Agent Confidence</span>
                            <span className={`font-headline text-headline-sm tabular-nums ${fail ? 'text-dangerous' : 'text-safe'}`}>
                              {fail ? 95 + idx : 80 - idx}%
                            </span>
                          </div>
                          <ProgressBar value={fail ? 95 + idx : 80 - idx} tone={fail ? 'dangerous' : 'primary'} />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </section>
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </DesktopShell>
  );
}
