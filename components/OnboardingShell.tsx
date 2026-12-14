'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const STEPS = ['1. Connect', '2. Privacy', '3. Protected'];

export default function OnboardingShell({ step, children }: { step: 1 | 2 | 3; children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-2xl bg-surface">
      <motion.main
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
        className="w-full max-w-2xl rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden flex flex-col"
      >
        <header className="px-xl py-lg bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-md">
          <div className="flex items-center gap-sm">
            <span className="relative w-7 h-7 shrink-0 rounded-sm overflow-hidden bg-[#0b1726]">
              <Image src="/logo.png" alt="PhishNet logo" fill className="object-cover" />
            </span>
            <span className="font-headline text-title-md text-on-surface">PhishNet</span>
          </div>
          <nav aria-label="Onboarding progress" className="flex items-center gap-sm font-mono text-mono-sm tabular-nums">
            {STEPS.map((s, i) => {
              const n = (i + 1) as 1 | 2 | 3;
              const state = n === step ? 'current' : n < step ? 'done' : 'todo';
              return (
                <span key={s} className="flex items-center gap-sm">
                  {i > 0 && <span className="text-outline-variant" aria-hidden="true">/</span>}
                  <motion.span
                    animate={state === 'current' ? { scale: [1, 1.06, 1] } : {}}
                    transition={{ duration: 0.4 }}
                    className={`px-sm py-xs rounded ${
                      state === 'current' ? 'bg-primary text-on-primary' : state === 'done' ? 'text-safe' : 'text-on-surface-variant'
                    }`}
                  >
                    {s}
                  </motion.span>
                </span>
              );
            })}
          </nav>
        </header>
        <div className="p-2xl flex flex-col gap-xl">{children}</div>
      </motion.main>
    </div>
  );
}
