'use client';

import { motion } from 'framer-motion';
import AnimatedNumber from './AnimatedNumber';

export default function StatCard({
  label,
  value,
  decimals = 0,
  suffix = '',
  icon,
  tone = 'primary',
  caption,
  delay = 0,
}: {
  label: string;
  value: number;
  decimals?: number;
  suffix?: string;
  icon: string;
  tone?: 'primary' | 'dangerous' | 'safe' | 'secondary';
  caption?: string;
  delay?: number;
}) {
  const toneText: Record<string, string> = {
    primary: 'text-primary',
    dangerous: 'text-dangerous',
    safe: 'text-safe',
    secondary: 'text-secondary',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.2, 0, 0, 1] }}
      whileHover={{ y: -3, boxShadow: '0 8px 24px -12px rgba(26,77,92,0.25)' }}
      className="h-full rounded-md border border-outline-variant bg-surface-container-lowest p-lg flex flex-col justify-between gap-md cursor-default"
    >
      <div className="flex items-center justify-between gap-sm">
        <span className="font-label text-label-sm text-on-surface-variant">{label}</span>
        <span className={`material-symbols-outlined text-[18px] ${toneText[tone]}`} aria-hidden="true">
          {icon}
        </span>
      </div>
      <span className={`font-headline text-headline-md ${toneText[tone]}`}>
        <AnimatedNumber value={value} decimals={decimals} suffix={suffix} />
      </span>
      {caption && <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">{caption}</span>}
    </motion.div>
  );
}
