'use client';

import { motion } from 'framer-motion';

export default function ProgressBar({
  value,
  tone = 'primary',
  className = '',
}: {
  value: number;
  tone?: 'primary' | 'secondary' | 'tertiary' | 'dangerous';
  className?: string;
}) {
  const colors: Record<string, string> = {
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    tertiary: 'bg-tertiary',
    dangerous: 'bg-dangerous',
  };
  return (
    <div className={`w-full h-1.5 rounded-full bg-surface-container overflow-hidden ${className}`}>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
        className={`h-full rounded-full ${colors[tone]}`}
      />
    </div>
  );
}
