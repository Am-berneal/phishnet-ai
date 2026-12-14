'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import OnboardingShell from '@/components/OnboardingShell';
import Badge from '@/components/Badge';

const agents = [
  { label: 'Sender', confidence: 98, tone: 'text-primary', detail: 'SPF, DKIM, and DMARC failed alignment.' },
  { label: 'URL', confidence: 99, tone: 'text-secondary', detail: 'Homoglyph domain ("0" for "o") detected.' },
  { label: 'Content', confidence: 95, tone: 'text-tertiary', detail: 'Urgent 2-hour credential deadline.' },
];

export default function OnboardingProtected() {
  return (
    <OnboardingShell step={3}>
      <div className="flex items-start gap-md">
        <motion.span
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 16 }}
          className="material-symbols-outlined text-[28px] text-safe shrink-0"
          style={{ fontVariationSettings: "'FILL' 1" }}
          aria-hidden="true"
        >
          verified_user
        </motion.span>
        <div className="flex flex-col gap-xs">
          <span className="font-mono text-mono-sm text-safe uppercase tracking-wider">Step 3 of 3 · Setup complete</span>
          <h1 className="font-headline text-headline-md text-on-surface text-balance">You&apos;re protected</h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            PhishNet is active on your inbox. Here is a sample scanned email showing how our three-agent explanation appears before you act:
          </p>
        </div>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        aria-label="Sample scanned email verdict"
        className="rounded-md border border-outline-variant bg-surface overflow-hidden"
      >
        <div className="px-lg py-md bg-surface-container-lowest border-b border-outline-variant flex items-center justify-between gap-md">
          <div className="flex flex-col gap-xs min-w-0">
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-wider">Sample Scanned Email</span>
            <h2 className="font-title text-title-md text-on-surface truncate">Urgent: Verify your workspace credentials</h2>
            <span className="font-mono text-mono-sm text-on-surface-variant">From: support@micros0ft-auth.com</span>
          </div>
          <Badge verdict="dangerous" />
        </div>

        <div className="grid grid-cols-3 divide-x divide-outline-variant bg-surface-container-lowest">
          {agents.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.1 }}
              className="p-md flex flex-col gap-xs"
            >
              <div className="flex items-center justify-between gap-xs">
                <div className="flex items-center gap-xs">
                  <span className="material-symbols-outlined text-[16px] text-dangerous" aria-hidden="true">cancel</span>
                  <span className="font-title text-title-sm text-on-surface">{a.label}</span>
                </div>
                <span className={`font-mono text-mono-sm tabular-nums ${a.tone}`}>{a.confidence}%</span>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">{a.detail}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <div className="flex items-center justify-between gap-md pt-md border-t border-surface-container">
        <Link href="/onboarding/privacy" className="inline-flex items-center gap-xs px-md py-sm rounded text-on-surface-variant hover:bg-surface-container-low font-label text-label-md">
          Back
        </Link>
        <Link href="/dashboard">
          <motion.span
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-sm px-xl py-sm rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-state-change cursor-pointer"
          >
            <span className="font-label text-label-md">Open Dashboard</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
          </motion.span>
        </Link>
      </div>
    </OnboardingShell>
  );
}
