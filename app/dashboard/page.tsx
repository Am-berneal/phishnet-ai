'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import DesktopShell from '@/components/DesktopShell';
import StatCard from '@/components/StatCard';
import Badge from '@/components/Badge';
import AnimatedNumber from '@/components/AnimatedNumber';
import { FailedAgentPills } from '@/components/AgentIcons';
import { auditLog } from '@/lib/data';

const donut = [
  { label: 'Safe', color: '#006D30', value: 94.2, count: '8,412' },
  { label: 'Suspicious', color: '#B45309', value: 4.3, count: '384' },
  { label: 'Dangerous', color: '#AA3523', value: 1.5, count: '134' },
];

export default function Dashboard() {
  const highRisk = auditLog.slice(0, 5).map((a) => ({
    subject: a.subject,
    sender: a.sender,
    verdict: a.tone === 'dangerous' ? 'dangerous' : a.tone === 'suspicious' ? 'suspicious' : 'dangerous',
    failed: a.action.includes('Blocked') ? ['sender', 'content'] : ['sender'],
    time: a.time,
    action: a.action,
  }));

  return (
    <DesktopShell
      title="Security Dashboard"
      description="Explainable three-agent email telemetry across acme-corp.io"
      right={
        <div className="flex items-center gap-md">
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">Last synced: 10:42 AM</span>
          <Link
            href="/audit"
            className="inline-flex items-center gap-sm px-lg py-sm rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">fact_check</span>
            <span className="font-label text-label-md">Open Audit Queue</span>
          </Link>
        </div>
      }
    >
      <section aria-label="Daily audit metrics" className="grid grid-cols-4 gap-lg items-stretch">
        <StatCard label="Emails Scanned Today" value={1284} icon="mark_email_read" tone="primary" caption="+12.4% vs 7-day avg" delay={0} />
        <StatCard label="Threats Blocked" value={19} icon="gpp_maybe" tone="dangerous" caption="14 Dangerous · 5 Suspicious" delay={0.05} />
        <StatCard label="Auto-Remediated" value={11} icon="auto_fix_high" tone="secondary" caption="3 reversible actions taken" delay={0.1} />
        <StatCard label="False Positive Rate" value={0.18} decimals={2} suffix="%" icon="verified" tone="safe" caption="Target < 0.50% threshold" delay={0.15} />
      </section>

      <section aria-labelledby="flags-table-heading" className="rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden">
        <div className="px-lg py-md bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-md">
          <h2 id="flags-table-heading" className="font-headline text-title-md text-on-surface">Recent High-Risk Flags</h2>
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">5 latest</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface text-on-surface-variant">
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Email Subject</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Sender Domain</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Verdict</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Failed Agents</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Time</th>
                <th className="px-lg py-sm font-label text-label-sm uppercase tracking-wider">Action Taken</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {highRisk.map((row, i) => (
                <motion.tr
                  key={row.subject}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                  className="hover:bg-surface-container-low transition-colors duration-state-change"
                >
                  <td className="px-lg py-md font-title text-title-sm text-on-surface">
                    <Link href={`/verdict/${encodeURIComponent(row.subject)}`} className="hover:text-primary hover:underline underline-offset-2">
                      {row.subject}
                    </Link>
                  </td>
                  <td className="px-lg py-md font-mono text-mono-sm text-on-surface-variant">{row.sender.split('@')[1]}</td>
                  <td className="px-lg py-md"><Badge verdict={row.verdict as any} /></td>
                  <td className="px-lg py-md"><FailedAgentPills agents={row.failed} /></td>
                  <td className="px-lg py-md font-mono text-mono-sm text-on-surface-variant tabular-nums">{row.time}</td>
                  <td className="px-lg py-md font-body text-body-sm text-on-surface">{row.action}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-label="Weekly breakdown and community threat intelligence" className="grid grid-cols-12 gap-lg items-stretch">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="col-span-5 h-full rounded-md border border-outline-variant bg-surface-container-lowest p-lg flex flex-col justify-between gap-lg"
        >
          <div className="flex items-center justify-between gap-sm">
            <h2 className="font-headline text-title-md text-on-surface">Verdicts this week</h2>
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">Dec 8–14</span>
          </div>
          <div className="flex items-center gap-xl">
            <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 110 110" className="w-28 h-28 -rotate-90">
                <circle cx="55" cy="55" r="42" fill="none" stroke="#EAEFED" strokeWidth="14" />
                {(() => {
                  const C = 2 * Math.PI * 42;
                  let offset = 0;
                  return donut.map((d) => {
                    const dash = (d.value / 100) * C;
                    const el = (
                      <motion.circle
                        key={d.label}
                        cx="55"
                        cy="55"
                        r="42"
                        fill="none"
                        stroke={d.color}
                        strokeWidth="14"
                        strokeDasharray={`${dash} ${C}`}
                        strokeDashoffset={-offset}
                        initial={{ strokeDasharray: `0 ${C}` }}
                        animate={{ strokeDasharray: `${dash} ${C}` }}
                        transition={{ duration: 1, ease: [0.2, 0, 0, 1] }}
                      />
                    );
                    offset += dash;
                    return el;
                  });
                })()}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-headline text-title-md text-on-surface tabular-nums">
                  <AnimatedNumber value={8930} />
                </span>
                <span className="font-mono text-mono-sm text-on-surface-variant">total</span>
              </div>
            </div>
            <ul className="flex-1 flex flex-col gap-sm">
              {donut.map((d) => (
                <li key={d.label} className="flex items-center justify-between gap-sm">
                  <div className="flex items-center gap-sm">
                    <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: d.color }} aria-hidden="true" />
                    <span className="font-body text-body-sm text-on-surface">{d.label}</span>
                  </div>
                  <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                    {d.count} ({d.value}%)
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="col-span-7 h-full rounded-md border border-outline-variant bg-surface-container-lowest p-lg flex flex-col justify-between gap-md"
        >
          <div className="flex items-center justify-between gap-md">
            <div className="flex items-center gap-sm">
              <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">hub</span>
              <h2 className="font-headline text-title-md text-on-surface">Community Threat Signal</h2>
            </div>
            <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-surface-container text-primary">
              <span className="font-label text-label-sm">Cross-Tenant Intel</span>
            </span>
          </div>

          <div className="rounded-md border border-outline-variant bg-surface-container-low p-lg flex items-center justify-between gap-lg">
            <div className="flex flex-col gap-xs min-w-0">
              <p className="font-headline text-headline-sm text-on-surface">
                This week: <span className="font-mono text-dangerous">micros0ft-auth.com</span> flagged by 40 other users
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Correlated across 12 verified organizations · 98.4% Sender + Content agent consensus
              </p>
            </div>
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="flex flex-col items-end shrink-0 px-md py-sm rounded bg-suspicious-container text-on-suspicious-container"
            >
              <div className="flex items-center gap-xs">
                <span className="material-symbols-outlined text-[18px] text-suspicious" aria-hidden="true">trending_up</span>
                <span className="font-headline text-title-md text-suspicious tabular-nums">+310%</span>
              </div>
              <span className="font-mono text-mono-sm text-on-suspicious-container tabular-nums">48h velocity</span>
            </motion.div>
          </div>

          <div className="flex items-center justify-between gap-md pt-xs">
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">3 active lookalike clusters · Updated 4m ago</span>
            <Link
              href="/threat-intel"
              className="inline-flex items-center justify-center gap-sm px-md py-xs rounded bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors duration-state-change"
            >
              <span className="font-label text-label-md">Inspect Threat Intel</span>
            </Link>
          </div>
        </motion.div>
      </section>
    </DesktopShell>
  );
}
