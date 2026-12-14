'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import ExtensionShell from '@/components/ExtensionShell';
import Badge from '@/components/Badge';

const agents = [
  { key: 'sender', label: 'Sender Check', fail: true, text: 'Lookalike domain micros0ft-auth.com failed DMARC and SPF alignment.' },
  { key: 'url', label: 'Link Check', fail: false, text: 'No obfuscated redirects found in the 1 inspected button link.' },
  { key: 'content', label: 'Content Check', fail: true, text: 'Urgent deadline phrasing ("suspended in 2 hours") requests password re-entry.' },
];

export default function ExtensionVerdict() {
  const [open, setOpen] = useState<Record<string, boolean>>({ sender: true, content: true });
  const [explainer, setExplainer] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  return (
    <ExtensionShell
      title={
        <header className="flex items-center justify-between gap-sm px-lg py-md bg-surface-container-lowest border-b border-outline-variant">
          <div className="flex items-center gap-sm">
            <span className="relative w-6 h-6 shrink-0 rounded-sm overflow-hidden bg-[#0b1726]">
              <Image src="/logo.png" alt="PhishNet logo" fill className="object-cover" />
            </span>
            <span className="font-headline text-title-md text-on-surface">PhishNet</span>
            <span className="font-mono text-mono-sm text-on-surface-variant">v2.4</span>
          </div>
          <Link href="/extension/history" className="inline-flex items-center gap-xs px-sm py-xs rounded text-secondary hover:bg-surface-container-low transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">history</span>
            <span className="font-label text-label-sm">History</span>
          </Link>
        </header>
      }
    >
      <div className="p-lg flex flex-col gap-lg">
        <div className="flex flex-col gap-xs pb-md border-b border-outline-variant">
          <div className="flex items-center justify-between gap-sm">
            <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider">Scanned Email</span>
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">10:42 AM</span>
          </div>
          <h1 className="font-title text-title-md text-on-surface text-balance">Urgent: Verify your workspace credentials</h1>
          <p className="font-mono text-mono-sm text-on-surface-variant truncate">From: support@micros0ft-auth.com</p>
        </div>

        <section aria-labelledby="verdict-heading" className="flex flex-col gap-sm">
          <div className="flex items-center justify-between gap-sm">
            <h2 id="verdict-heading" className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider">Assessment</h2>
            <Badge verdict="dangerous" />
          </div>
          <p className="font-body text-body-md text-on-surface text-pretty">This email uses a lookalike domain and urgent language typical of credential theft.</p>
        </section>

        <section aria-labelledby="evidence-heading" className="flex flex-col gap-sm">
          <div className="flex items-center justify-between gap-sm">
            <h2 id="evidence-heading" className="font-headline text-title-sm text-on-surface">Detection Evidence</h2>
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">2 failed · 1 passed</span>
          </div>

          <div className="rounded-md border border-outline-variant bg-surface-container-lowest divide-y divide-outline-variant overflow-hidden">
            {agents.map((a) => (
              <div key={a.key}>
                <button
                  type="button"
                  onClick={() => setOpen((s) => ({ ...s, [a.key]: !s[a.key] }))}
                  className="flex items-center justify-between gap-sm px-md py-md w-full hover:bg-surface-container-low transition-colors duration-state-change"
                >
                  <div className="flex items-center gap-sm">
                    <span className={`material-symbols-outlined text-[18px] ${a.fail ? 'text-dangerous' : 'text-safe'}`} aria-hidden="true">
                      {a.fail ? 'cancel' : 'check_circle'}
                    </span>
                    <span className="font-title text-title-sm text-on-surface">{a.label}</span>
                  </div>
                  <div className="flex items-center gap-sm">
                    <span className={`font-mono text-mono-sm ${a.fail ? 'text-dangerous' : 'text-safe'}`}>{a.fail ? 'FAIL' : 'PASS'}</span>
                    <motion.span animate={{ rotate: open[a.key] ? 180 : 0 }} className="material-symbols-outlined text-[18px] text-on-surface-variant" aria-hidden="true">
                      expand_more
                    </motion.span>
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {open[a.key] && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-md pb-md pt-sm bg-surface-container-low border-t border-surface-container">
                        <p className="font-body text-body-sm text-on-surface text-pretty">{a.text}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="px-md py-sm rounded bg-surface-container-low border border-outline-variant flex items-center justify-between gap-sm overflow-hidden"
            >
              <span className="font-body text-body-sm text-on-surface">{feedback}</span>
              <button onClick={() => setFeedback(null)} className="font-label text-label-sm text-secondary underline underline-offset-2 shrink-0">Undo</button>
            </motion.div>
          )}
        </AnimatePresence>

        <section aria-label="Email actions" className="flex flex-col gap-md pt-xs">
          <div className="grid grid-cols-2 gap-sm">
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => setFeedback('Email archived and logged.')}
              className="inline-flex items-center justify-center gap-xs px-md py-sm rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">archive</span>
              <span className="font-label text-label-md">Archive this email</span>
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => setFeedback('Marked as safe for this sender.')}
              className="inline-flex items-center justify-center gap-xs px-md py-sm rounded bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors duration-state-change"
            >
              <span className="font-label text-label-md">Mark as safe</span>
            </motion.button>
          </div>
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setExplainer((s) => !s)}
              aria-expanded={explainer}
              className="inline-flex items-center justify-center gap-xs px-sm py-xs rounded text-secondary hover:bg-surface-container-low transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">help_outline</span>
              <span className="font-label text-label-sm underline underline-offset-2">Why these three checks?</span>
            </button>
          </div>
          <AnimatePresence>
            {explainer && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="p-md rounded-md bg-surface-container-low border border-outline-variant flex flex-col gap-sm">
                  <span className="font-title text-title-sm text-on-surface">How PhishNet evaluates email</span>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    Each message is audited independently by three agents—<strong className="text-on-surface">Sender</strong> (domain & DMARC),{' '}
                    <strong className="text-on-surface">Link</strong> (destination URLs), and <strong className="text-on-surface">Content</strong> (coercive language)—so you can verify the evidence before acting.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </ExtensionShell>
  );
}
