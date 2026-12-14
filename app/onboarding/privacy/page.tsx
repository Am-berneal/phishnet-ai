'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import OnboardingShell from '@/components/OnboardingShell';

function Row({
  title,
  desc,
  local,
  defaultChecked = true,
  bg,
}: {
  title: string;
  desc: string;
  local: boolean;
  defaultChecked?: boolean;
  bg?: string;
}) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <div className={`px-lg py-md flex items-center justify-between gap-md ${bg ?? 'bg-surface-container-lowest'}`}>
      <div className="flex flex-col gap-xs min-w-0">
        <div className="flex items-center gap-sm">
          <span className="font-title text-title-sm text-on-surface">{title}</span>
          <span
            className={`inline-flex items-center gap-xs px-sm py-xs rounded-full ${
              local ? 'bg-safe-container text-on-safe-container' : 'bg-surface-container text-secondary border border-outline-variant'
            }`}
          >
            <span className={`material-symbols-outlined text-[13px] ${local ? 'text-safe' : 'text-secondary'}`} aria-hidden="true">
              {local ? 'lock' : 'cloud'}
            </span>
            <span className="font-label text-label-sm">{local ? 'Runs locally' : 'Secure API'}</span>
          </span>
        </div>
        <span className="font-body text-body-sm text-on-surface-variant">{desc}</span>
      </div>
      <label className="relative inline-flex items-center cursor-pointer shrink-0">
        <input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} className="sr-only peer" aria-label={title} />
        <motion.div animate={{ backgroundColor: on ? '#1A4D5C' : '#DFE3E2' }} className="w-11 h-6 rounded-full relative">
          <motion.div animate={{ x: on ? 20 : 2 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} className="absolute top-0.5 w-5 h-5 bg-surface-bright rounded-full" />
        </motion.div>
      </label>
    </div>
  );
}

export default function OnboardingPrivacy() {
  const [learnMore, setLearnMore] = useState(false);

  return (
    <OnboardingShell step={2}>
      <div className="flex flex-col gap-sm">
        <span className="font-mono text-mono-sm text-primary uppercase tracking-wider">Step 2 of 3</span>
        <h1 className="font-headline text-headline-md text-on-surface text-balance">Choose what runs locally</h1>
        <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
          Header and URL checks run directly on your device, while language analysis currently uses a secure, zero-retention API.
        </p>
      </div>

      <div className="rounded-md border border-outline-variant divide-y divide-outline-variant overflow-hidden">
        <Row title="Sender & Header Check" desc="SPF, DKIM, and DMARC checks stay inside your browser." local />
        <Row title="URL & Lookalike Check" desc="Homoglyph and edit-distance checks run on-device." local />
        <Row title="Language & Content Analysis" desc="Sent over TLS with zero retention; local model inference coming soon." local={false} bg="bg-surface-container-low" />
      </div>

      <div className="flex flex-col gap-sm">
        <button
          type="button"
          onClick={() => setLearnMore((s) => !s)}
          aria-expanded={learnMore}
          className="inline-flex items-center gap-xs text-secondary hover:underline underline-offset-2 self-start"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">info</span>
          <span className="font-label text-label-md">Learn more about how API data is handled</span>
        </button>
        <AnimatePresence>
          {learnMore && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="rounded border border-outline-variant bg-surface-container-low px-md py-sm overflow-hidden"
            >
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                When Language & Content Analysis is enabled, only the plain-text body snippet is transmitted over TLS 1.3 for classification and immediately discarded—never logged or used for training.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-md pt-md border-t border-surface-container">
        <Link href="/onboarding/connect" className="inline-flex items-center gap-xs px-md py-sm rounded text-on-surface-variant hover:bg-surface-container-low font-label text-label-md">
          Back
        </Link>
        <Link href="/onboarding/protected">
          <motion.span
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-sm px-xl py-sm rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-state-change cursor-pointer"
          >
            <span className="font-label text-label-md">Continue</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
          </motion.span>
        </Link>
      </div>
    </OnboardingShell>
  );
}
