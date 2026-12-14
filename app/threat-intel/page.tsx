'use client';

import { motion } from 'framer-motion';
import DesktopShell from '@/components/DesktopShell';
import ProgressBar from '@/components/ProgressBar';
import { trendingDomains, weeklyVolume } from '@/lib/data';

const trendColor: Record<string, string> = {
  rising: '#AA3523',
  spike: '#AA3523',
  moderate: '#B45309',
  taper: '#1A4D5C',
  flat: '#1A4D5C',
};

export default function ThreatIntel() {
  const max = Math.max(...weeklyVolume.map((d) => d.value));

  return (
    <DesktopShell title="Threat Intelligence" description="Cross-user lookalike domain correlation and campaign velocity">
      <section aria-label="Privacy explanation" className="rounded-md border border-outline-variant bg-surface-container-low px-lg py-md flex items-center gap-md -mt-sm">
        <span className="material-symbols-outlined text-[20px] text-primary shrink-0" aria-hidden="true">privacy_tip</span>
        <p className="font-body text-body-md text-on-surface">
          Anonymized signals from PhishNet users, aggregated with no personal data, help identify fast-spreading campaigns.
        </p>
      </section>

      <section aria-labelledby="trending-domains-heading" className="rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden">
        <div className="px-lg py-md bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-md">
          <h2 id="trending-domains-heading" className="font-headline text-title-md text-on-surface">Trending Lookalike Domains</h2>
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">Window: Last 7 days</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface text-on-surface-variant">
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Domain</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Users Flagged</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">First Seen</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Similarity to Brand</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {trendingDomains.map((d, i) => (
                <motion.tr
                  key={d.domain}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.25 }}
                  className="hover:bg-surface-container-low transition-colors duration-state-change"
                >
                  <td className="px-lg py-md font-mono text-mono-sm font-medium" style={{ color: trendColor[d.trend] }}>{d.domain}</td>
                  <td className="px-lg py-md font-body text-body-sm text-on-surface tabular-nums">{d.users} users</td>
                  <td className="px-lg py-md font-mono text-mono-sm text-on-surface-variant tabular-nums">{d.firstSeen}</td>
                  <td className="px-lg py-md">
                    <div className="flex items-center gap-md">
                      <ProgressBar value={d.similarity} tone={d.similarity > 93 ? 'dangerous' : 'tertiary'} className="w-20 shrink-0" />
                      <span className="font-body text-body-sm text-on-surface tabular-nums">
                        {d.similarity}% similar to <span className="font-mono text-mono-sm text-on-surface-variant">{d.brand}</span>
                      </span>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="volume-chart-heading" className="rounded-md border border-outline-variant bg-surface-container-lowest p-lg flex flex-col gap-lg">
        <div className="flex items-center justify-between gap-md">
          <div className="flex flex-col gap-xs">
            <h2 id="volume-chart-heading" className="font-headline text-title-md text-on-surface">Flagged-Domain Volume (Last 7 Days)</h2>
            <p className="font-body text-body-sm text-on-surface-variant">Unique lookalike domains correlated across PhishNet users per day</p>
          </div>
          <span className="font-headline text-title-md text-on-surface tabular-nums">133 total</span>
        </div>
        <div className="grid grid-cols-7 gap-md items-end h-44 pt-lg border-t border-surface-container">
          {weeklyVolume.map((d, i) => (
            <div key={d.day} className="flex flex-col items-center gap-sm h-full justify-end">
              <span className={`font-mono text-mono-sm tabular-nums ${d.spike ? 'text-tertiary' : 'text-on-surface-variant'}`}>{d.value}</span>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(d.value / max) * 100}%` }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.2, 0, 0, 1] }}
                className={`w-12 rounded-t ${d.spike ? 'bg-tertiary' : 'bg-primary'}`}
              />
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">{d.day}</span>
            </div>
          ))}
        </div>
      </section>
    </DesktopShell>
  );
}
