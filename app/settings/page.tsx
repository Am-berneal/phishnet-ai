'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DesktopShell from '@/components/DesktopShell';

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer shrink-0">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="sr-only peer" aria-label={label} />
      <motion.div
        animate={{ backgroundColor: checked ? '#1A4D5C' : '#DFE3E2' }}
        className="w-11 h-6 rounded-full relative transition-colors duration-state-change"
      >
        <motion.div
          animate={{ x: checked ? 20 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-0.5 w-5 h-5 bg-surface-bright rounded-full"
        />
      </motion.div>
    </label>
  );
}

export default function Settings() {
  const [autoRemediation, setAutoRemediation] = useState(true);
  const [communitySignals, setCommunitySignals] = useState(true);
  const [showDeceptionInfo, setShowDeceptionInfo] = useState(true);

  const processing = [
    { name: 'Sender Agent', desc: 'SPF, DKIM, and DMARC header checks execute directly inside your browser extension.', local: true },
    { name: 'URL Agent', desc: 'Levenshtein edit distance and homoglyph detection run on-device against cached brand lists.', local: true },
    { name: 'Content Agent', desc: 'Message body text is sent over TLS to our inference endpoint for urgency and impersonation scoring; zero retention.', local: false },
    { name: 'Synthesis Agent', desc: 'Receives structured agent signals (never raw inbox history) to compose grounded explanations.', local: false },
  ];

  return (
    <DesktopShell title="Settings & Privacy" description="Transparent agent execution boundaries, automation controls, and telemetry preferences">
      <div className="max-w-4xl flex flex-col gap-xl -mt-sm">
        <section aria-labelledby="data-processing-heading" className="rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden">
          <div className="px-lg py-md bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-md">
            <div className="flex flex-col gap-xs">
              <h2 id="data-processing-heading" className="font-headline text-title-md text-on-surface">Data Processing</h2>
              <p className="font-body text-body-sm text-on-surface-variant">Where each PhishNet agent runs and what data leaves your device</p>
            </div>
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">2 local · 2 hosted API</span>
          </div>
          <ul className="divide-y divide-outline-variant">
            {processing.map((p) => (
              <li key={p.name} className="px-lg py-md flex items-center justify-between gap-lg">
                <div className="flex flex-col gap-xs min-w-0">
                  <span className="font-title text-title-sm text-on-surface">{p.name}</span>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">{p.desc}</p>
                </div>
                <span
                  className={`inline-flex items-center gap-xs px-md py-xs rounded-full shrink-0 ${
                    p.local ? 'bg-safe-container text-on-safe-container' : 'bg-surface-container text-secondary border border-outline-variant'
                  }`}
                >
                  <span className={`material-symbols-outlined text-[15px] ${p.local ? 'text-safe' : 'text-secondary'}`} aria-hidden="true">
                    {p.local ? 'lock' : 'cloud'}
                  </span>
                  <span className="font-label text-label-sm">{p.local ? 'Runs locally' : 'Hosted API'}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="controls-heading" className="rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden">
          <div className="px-lg py-md bg-surface-container-low border-b border-outline-variant">
            <h2 id="controls-heading" className="font-headline text-title-md text-on-surface">Automation & Threat Sharing</h2>
          </div>
          <div className="divide-y divide-outline-variant">
            <div className="px-lg py-md flex items-center justify-between gap-lg">
              <div className="flex flex-col gap-xs min-w-0">
                <span className="font-title text-title-sm text-on-surface">Enable auto-remediation</span>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  Automatically archive or block messages when verdict confidence reaches 92% or higher and all agents agree. Every action remains reversible in Activity Log.
                </p>
              </div>
              <Toggle checked={autoRemediation} onChange={setAutoRemediation} label="Enable auto-remediation" />
            </div>
            <div className="px-lg py-md flex items-center justify-between gap-lg">
              <div className="flex flex-col gap-xs min-w-0">
                <span className="font-title text-title-sm text-on-surface">Share anonymized threat signals with community</span>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  Contribute hashed lookalike domain indicators to Threat Intelligence with zero personal identifiers or email content.
                </p>
              </div>
              <Toggle checked={communitySignals} onChange={setCommunitySignals} label="Share anonymized threat signals" />
            </div>
          </div>
        </section>

        <section aria-labelledby="experimental-heading" className="rounded-md border border-dashed border-outline-variant bg-surface-container-low p-lg flex flex-col gap-md">
          <div className="flex items-center justify-between gap-md">
            <span id="experimental-heading" className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-wider">Restricted · Under Review</span>
            <span className="font-mono text-mono-sm text-on-surface-variant">Unavailable in v2.4</span>
          </div>
          <div className="relative flex items-center justify-between gap-lg">
            <div className="flex items-center gap-sm min-w-0">
              <span className="font-title text-title-sm text-on-surface-variant">Active deception (experimental, under security review)</span>
              <button
                type="button"
                onClick={() => setShowDeceptionInfo((s) => !s)}
                aria-expanded={showDeceptionInfo}
                className="inline-flex items-center justify-center w-6 h-6 rounded text-on-surface-variant hover:bg-surface-container transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">info</span>
              </button>
            </div>
            <div className="relative inline-flex items-center opacity-50 cursor-not-allowed shrink-0" aria-disabled="true">
              <div className="w-11 h-6 bg-surface-container-highest rounded-full border border-outline-variant relative">
                <div className="absolute top-0.5 left-0.5 bg-surface-bright rounded-full h-5 w-5" />
              </div>
            </div>
          </div>
          <AnimatePresence>
            {showDeceptionInfo && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="px-md py-sm rounded bg-surface-container border border-outline-variant flex items-center gap-sm overflow-hidden"
              >
                <span className="material-symbols-outlined text-[16px] text-on-surface-variant shrink-0" aria-hidden="true">gavel</span>
                <span className="font-body text-body-sm text-on-surface-variant">Not yet available — flagged for future security and legal review.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </DesktopShell>
  );
}
