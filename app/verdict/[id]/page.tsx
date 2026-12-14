'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import DesktopShell from '@/components/DesktopShell';
import Badge from '@/components/Badge';
import ProgressBar from '@/components/ProgressBar';

const agents = [
  {
    tag: 'S1',
    name: 'Sender Agent',
    tone: 'primary',
    confidence: 98,
    signals: ['SPF: fail', 'DKIM: fail', 'DMARC: fail'],
    trace: 'Sender domain failed all three email authentication protocols, indicating an unverified origin.',
    meta: 'SPF/DKIM/DMARC: fail',
  },
  {
    tag: 'U1',
    name: 'URL Agent',
    tone: 'secondary',
    confidence: 99,
    signals: ['Levenshtein distance 2 from microsoft.com', 'Homoglyph substitution detected'],
    trace: 'Lookalike domain uses homoglyph substitution ("0" for "o") at edit distance 2 from microsoft.com.',
    meta: 'dist=2 · homoglyph',
  },
  {
    tag: 'C1',
    name: 'Content Agent',
    tone: 'tertiary',
    confidence: 95,
    signals: ['Urgency language detected', 'Authority impersonation'],
    trace: 'Body combines urgent 2-hour suspension framing with IT security authority impersonation.',
    meta: 'urgency + authority',
  },
];

const toneMap: Record<string, { chip: string; bar: 'primary' | 'secondary' | 'tertiary'; text: string }> = {
  primary: { chip: 'bg-surface-container text-primary', bar: 'primary', text: 'text-primary' },
  secondary: { chip: 'bg-secondary-container text-on-secondary-container', bar: 'secondary', text: 'text-secondary' },
  tertiary: { chip: 'bg-suspicious-container text-on-suspicious-container', bar: 'tertiary', text: 'text-tertiary' },
};

export default function VerdictDetail({ params }: { params: { id: string } }) {
  const subject = decodeURIComponent(params.id);

  return (
    <DesktopShell
      title=""
      description=""
      right={<span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">3/3 agents agreed · Grounded synthesis</span>}
    >
      <div className="flex items-center gap-md -mt-xl mb-sm">
        <Link href="/dashboard" className="inline-flex items-center gap-xs px-sm py-xs rounded text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors duration-state-change">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
          <span className="font-label text-label-md">Back to Dashboard</span>
        </Link>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        aria-label="Email metadata and verdict"
        className="rounded-md border border-outline-variant bg-surface-container-lowest p-xl flex items-center justify-between gap-xl"
      >
        <div className="flex flex-col gap-sm min-w-0">
          <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider">Audited Message</span>
          <h1 className="font-headline text-headline-md text-on-surface text-balance">{subject || 'Urgent: Verify your workspace credentials'}</h1>
          <div className="flex flex-wrap items-center gap-lg font-mono text-mono-sm text-on-surface-variant tabular-nums">
            <span className="inline-flex items-center gap-xs">
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">person</span>
              Sender: <strong className="text-on-surface font-normal">support@micros0ft-auth.com</strong>
            </span>
            <span className="inline-flex items-center gap-xs">
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">schedule</span>
              Received: Dec 14, 2026 · 10:42 AM
            </span>
          </div>
        </div>
        <div className="shrink-0 flex flex-col items-end gap-xs">
          <Badge verdict="dangerous" size="lg" />
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">All 3 agents flagged risk</span>
        </div>
      </motion.section>

      <section aria-labelledby="agents-heading" className="flex flex-col gap-md">
        <div className="flex items-center justify-between gap-md">
          <h2 id="agents-heading" className="font-headline text-headline-sm text-on-surface">Three-Agent Evidence Breakdown</h2>
          <span className="font-mono text-mono-sm text-on-surface-variant">Per-agent confidence (unblended)</span>
        </div>

        <div className="grid grid-cols-3 gap-lg items-stretch">
          {agents.map((a, i) => {
            const t = toneMap[a.tone];
            return (
              <motion.article
                key={a.tag}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * i, duration: 0.35 }}
                whileHover={{ y: -3 }}
                className="h-full rounded-md border border-outline-variant bg-surface-container-lowest p-lg flex flex-col justify-between gap-lg"
              >
                <div className="flex flex-col gap-md">
                  <div className="flex items-center justify-between gap-sm pb-sm border-b border-surface-container">
                    <div className="flex items-center gap-sm">
                      <span className={`inline-flex items-center px-sm py-xs rounded-sm font-mono text-mono-sm ${t.chip}`}>{a.tag}</span>
                      <h3 className="font-headline text-title-md text-on-surface">{a.name}</h3>
                    </div>
                    <div className="flex items-center gap-xs">
                      <span className="material-symbols-outlined text-[20px] text-dangerous" aria-hidden="true">cancel</span>
                      <span className="font-mono text-mono-sm text-dangerous">FAIL</span>
                    </div>
                  </div>
                  <ul className="flex flex-col gap-sm">
                    {a.signals.map((s) => (
                      <li key={s} className="flex items-center justify-between gap-sm px-sm py-xs rounded bg-surface-container-low">
                        <span className="font-body text-body-sm text-on-surface">{s}</span>
                        <span className="material-symbols-outlined text-[15px] text-dangerous shrink-0" aria-hidden="true">close</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-md border-t border-surface-container flex flex-col gap-xs">
                  <div className="flex items-baseline justify-between gap-sm">
                    <span className="font-label text-label-sm text-on-surface-variant">Agent Confidence</span>
                    <span className={`font-headline text-headline-sm tabular-nums ${t.text}`}>{a.confidence}%</span>
                  </div>
                  <ProgressBar value={a.confidence} tone={t.bar} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="synthesis-heading" className="rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden">
        <div className="px-lg py-md bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-md">
          <div className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">account_tree</span>
            <h2 id="synthesis-heading" className="font-headline text-title-md text-on-surface">Synthesis</h2>
          </div>
          <span className="font-mono text-mono-sm text-on-surface-variant">Every claim below is traced directly to an agent finding</span>
        </div>
        <ul className="divide-y divide-outline-variant">
          {agents.map((a, i) => {
            const t = toneMap[a.tone];
            return (
              <motion.li
                key={a.tag}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 * i, duration: 0.3 }}
                className="px-lg py-md flex items-center justify-between gap-lg"
              >
                <div className="flex items-center gap-md min-w-0">
                  <span className={`inline-flex items-center gap-xs px-sm py-xs rounded-sm font-mono text-mono-sm shrink-0 ${t.chip}`}>
                    {a.tag} · {a.name}
                  </span>
                  <p className="font-body text-body-md text-on-surface text-pretty">{a.trace}</p>
                </div>
                <span className="font-mono text-mono-sm text-on-surface-variant shrink-0 bg-surface-container-low px-sm py-xs rounded-sm">{a.meta}</span>
              </motion.li>
            );
          })}
        </ul>
      </section>

      <section aria-label="Remediation actions" className="rounded-md border border-outline-variant bg-surface-container-lowest p-lg flex items-center justify-between gap-lg">
        <div className="flex items-center gap-sm">
          <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">auto_fix_high</span>
          <p className="font-body text-body-sm text-on-surface-variant">
            This action was taken automatically — verdict confidence <span className="font-mono text-mono-sm text-on-surface tabular-nums">97%</span>, all agents agreed.
          </p>
        </div>
        <div className="flex items-center gap-sm shrink-0">
          <button className="inline-flex items-center justify-center gap-sm px-md py-sm rounded bg-primary text-on-primary hover:bg-primary-container active:scale-95 transition-all duration-state-change">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">archive</span>
            <span className="font-label text-label-md">Archive</span>
          </button>
          <button className="inline-flex items-center justify-center gap-sm px-md py-sm rounded bg-surface-container-lowest text-dangerous border border-outline-variant hover:bg-dangerous-container active:scale-95 transition-all duration-state-change">
            <span className="font-label text-label-md">Block Sender</span>
          </button>
          <button className="inline-flex items-center justify-center gap-sm px-md py-sm rounded bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low active:scale-95 transition-all duration-state-change">
            <span className="font-label text-label-md">Mark Safe</span>
          </button>
        </div>
      </section>
    </DesktopShell>
  );
}
