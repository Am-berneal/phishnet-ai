'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DesktopShell from '@/components/DesktopShell';
import StatCard from '@/components/StatCard';

const datasets = [
  { source: 'PhishTank Verified Feed', size: '500 samples', focus: 'Credential theft & lookalike links', date: 'Dec 14, 2026', hash: 'sha256:8f3a…c91e' },
  { source: 'Legitimate Mail Corpus', size: '500 samples', focus: 'Transactional, SaaS & newsletter mail', date: 'Dec 14, 2026', hash: 'sha256:4b12…e07d' },
  { source: 'OpenPhish Lookalike Set', size: '300 samples', focus: 'Homoglyph & typosquatted domains', date: 'Dec 12, 2026', hash: 'sha256:9c41…a32b' },
  { source: 'Internal Red-Team Spearphish', size: '200 samples', focus: 'Urgent authority & payroll impersonation', date: 'Dec 10, 2026', hash: 'sha256:2d77…f81a' },
];

const series = [
  { key: 'Faithfulness', color: '#1A4D5C', points: [86, 65.6, 46.4, 36.8, 29.6] },
  { key: 'Precision', color: '#37608F', points: [70.4, 62, 53.6, 42.8, 39.2] },
  { key: 'Recall', color: '#006D30', points: [111.2, 94.4, 78.8, 64.4, 58.4] },
];
const xs = [90, 290, 490, 690, 890];
const labels = ['v2.0', 'v2.1', 'v2.2', 'v2.3', 'v2.4'];

export default function TrustMetrics() {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <DesktopShell
      title="Trust Metrics"
      description="Continuous evaluation-harness results verifying classification accuracy and explanation grounding"
      right={
        <div className="flex items-center gap-md">
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">Eval Harness v2.4 · Run #118</span>
          <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-safe-container text-on-safe-container">
            <span className="material-symbols-outlined text-[14px] text-safe" aria-hidden="true">check_circle</span>
            <span className="font-label text-label-sm">All gates passing</span>
          </span>
        </div>
      }
    >
      <section aria-label="Evaluation harness headline metrics" className="grid grid-cols-4 gap-lg items-stretch">
        <StatCard label="Precision" value={98.4} decimals={1} suffix="%" icon="target" tone="secondary" caption="+0.3% vs v2.3" delay={0} />
        <StatCard label="Recall" value={96.8} decimals={1} suffix="%" icon="radar" tone="secondary" caption="+0.5% vs v2.3" delay={0.05} />
        <StatCard label="False Positive Rate" value={0.18} decimals={2} suffix="%" icon="verified" tone="safe" caption="Target < 0.50%" delay={0.1} />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className="relative h-full rounded-md border border-outline-variant bg-surface-container-lowest p-lg flex flex-col justify-between gap-md"
        >
          <div className="flex items-center justify-between gap-sm">
            <span className="font-label text-label-md text-on-surface">Explanation Faithfulness</span>
            <button
              type="button"
              onClick={() => setShowInfo((s) => !s)}
              aria-expanded={showInfo}
              className="inline-flex items-center justify-center w-6 h-6 rounded text-primary hover:bg-surface-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">info</span>
            </button>
          </div>
          <span className="font-headline text-headline-md text-primary tabular-nums">99.2%</span>
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">Verified signal-only citations</span>

          <AnimatePresence>
            {showInfo && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.97 }}
                role="tooltip"
                className="absolute right-lg top-12 z-20 w-72 rounded-md border border-outline-variant bg-surface-container-lowest p-md flex flex-col gap-xs shadow-lg"
              >
                <span className="font-title text-title-sm text-on-surface">Grounded Explanation Audit</span>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  Percentage of generated explanations verified by the evaluation harness to cite only real, computed agent signals with zero ungrounded claims.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      <section aria-labelledby="eval-datasets-heading" className="rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden">
        <div className="px-lg py-md bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-md">
          <h2 id="eval-datasets-heading" className="font-headline text-title-md text-on-surface">Evaluated against</h2>
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">1,500 labeled messages</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface text-on-surface-variant">
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Dataset Source</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Sample Size</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Corpus Focus</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">As-Of Date</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Snapshot Hash</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {datasets.map((d) => (
                <tr key={d.source} className="hover:bg-surface-container-low transition-colors duration-state-change">
                  <td className="px-lg py-md font-title text-title-sm text-on-surface">{d.source}</td>
                  <td className="px-lg py-md font-mono text-mono-sm text-on-surface tabular-nums">{d.size}</td>
                  <td className="px-lg py-md font-body text-body-sm text-on-surface-variant">{d.focus}</td>
                  <td className="px-lg py-md font-mono text-mono-sm text-on-surface-variant tabular-nums">{d.date}</td>
                  <td className="px-lg py-md font-mono text-mono-sm text-on-surface-variant">{d.hash}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="iterations-chart-heading" className="rounded-md border border-outline-variant bg-surface-container-lowest p-lg flex flex-col gap-lg">
        <div className="flex items-center justify-between gap-md">
          <div className="flex flex-col gap-xs">
            <h2 id="iterations-chart-heading" className="font-headline text-title-md text-on-surface">Metrics Across Model Iterations</h2>
            <p className="font-body text-body-sm text-on-surface-variant">Repeated evaluation-harness runs from v2.0 through v2.4</p>
          </div>
          <div className="flex items-center gap-lg font-mono text-mono-sm text-on-surface-variant">
            {series.map((s) => (
              <span key={s.key} className="inline-flex items-center gap-xs">
                <span className="inline-block w-3 h-0.5" style={{ background: s.color }} aria-hidden="true" />
                {s.key}
              </span>
            ))}
          </div>
        </div>

        <div className="w-full pt-sm">
          <svg viewBox="0 0 960 180" className="w-full h-44" aria-label="Evaluation metrics line chart from v2.0 to v2.4">
            <line x1="48" y1="20" x2="930" y2="20" stroke="#DFE3E2" strokeWidth="1" />
            <text x="8" y="24" fill="#3D4948" fontFamily="Spline Sans Mono, monospace" fontSize="11">100%</text>
            <line x1="48" y1="80" x2="930" y2="80" stroke="#DFE3E2" strokeWidth="1" strokeDasharray="4 4" />
            <text x="14" y="84" fill="#3D4948" fontFamily="Spline Sans Mono, monospace" fontSize="11">95%</text>
            <line x1="48" y1="140" x2="930" y2="140" stroke="#DFE3E2" strokeWidth="1" />
            <text x="14" y="144" fill="#3D4948" fontFamily="Spline Sans Mono, monospace" fontSize="11">90%</text>
            {labels.map((l, i) => (
              <text key={l} x={xs[i] - 12} y="168" fill={i === 4 ? '#171D1C' : '#3D4948'} fontFamily="Spline Sans Mono, monospace" fontSize="11" fontWeight={i === 4 ? 600 : 400}>
                {l}
              </text>
            ))}
            {series.map((s, si) => (
              <motion.polyline
                key={s.key}
                points={xs.map((x, i) => `${x},${s.points[i]}`).join(' ')}
                fill="none"
                stroke={s.color}
                strokeWidth={si === 0 ? 2.5 : 2}
                strokeLinecap="round"
                strokeLinejoin="round"
                {...({
                  initial: { pathLength: 0 },
                  animate: { pathLength: 1 },
                  transition: { duration: 1.1, delay: si * 0.15, ease: [0.2, 0, 0, 1] },
                } as any)}
              />
            ))}
            {series.map((s) =>
              xs.map((x, i) => (
                <circle key={`${s.key}-${x}`} cx={x} cy={s.points[i]} r={i === 4 ? 4.5 : 3.5} fill={s.color} />
              ))
            )}
          </svg>
        </div>
      </section>
    </DesktopShell>
  );
}
