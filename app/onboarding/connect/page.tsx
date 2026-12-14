'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import OnboardingShell from '@/components/OnboardingShell';

const perms = [
  { icon: 'visibility', title: 'Read-only headers', desc: 'Never sends mail on your behalf' },
  { icon: 'undo', title: 'Reversible actions', desc: 'Archive or undo in one click' },
  { icon: 'fact_check', title: 'Evidence-first', desc: 'See why every email was flagged' },
];

export default function OnboardingConnect() {
  return (
    <OnboardingShell step={1}>
      <div className="flex flex-col gap-sm">
        <span className="font-mono text-mono-sm text-primary uppercase tracking-wider">Step 1 of 3</span>
        <h1 className="font-headline text-headline-md text-on-surface text-balance">Connect your inbox</h1>
        <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
          PhishNet audits incoming emails with three independent checks—sender authentication, URL inspection, and content analysis—before you click.
        </p>
      </div>

      <div className="rounded-md border border-outline-variant bg-surface-container-low p-xl flex flex-col items-center gap-md text-center">
        <Link href="/onboarding/privacy" legacyBehavior>
          <motion.a
            whileHover={{ scale: 1.03, boxShadow: '0 8px 20px -8px rgba(0,0,0,0.15)' }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-md px-xl py-md rounded bg-surface-container-lowest text-on-surface border border-outline-variant transition-colors duration-state-change cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24z" />
              <path fill="#FBBC05" d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.57.38-2.29v-3.1H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4-3.1z" />
              <path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4 3.1C6.23 6.87 8.88 4.76 12 4.76z" />
            </svg>
            <span className="font-label text-label-md text-on-surface">Connect Gmail with Google</span>
          </motion.a>
        </Link>
        <p className="font-mono text-mono-sm text-on-surface-variant">Read-only scan permissions · Revoke access anytime in Google Account settings</p>
      </div>

      <div className="grid grid-cols-3 gap-md pt-sm border-t border-surface-container">
        {perms.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08 }}
            className="flex items-start gap-sm"
          >
            <span className="material-symbols-outlined text-[18px] text-primary shrink-0" aria-hidden="true">{p.icon}</span>
            <div className="flex flex-col">
              <span className="font-title text-title-sm text-on-surface">{p.title}</span>
              <span className="font-body text-body-sm text-on-surface-variant">{p.desc}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </OnboardingShell>
  );
}
