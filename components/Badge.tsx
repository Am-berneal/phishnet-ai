'use client';

import { motion } from 'framer-motion';

const VARIANTS = {
  dangerous: { bg: 'bg-dangerous-container', text: 'text-on-dangerous-container', dot: 'text-dangerous', icon: 'gpp_maybe', label: 'Dangerous' },
  suspicious: { bg: 'bg-suspicious-container', text: 'text-on-suspicious-container', dot: 'text-suspicious', icon: 'warning', label: 'Suspicious' },
  safe: { bg: 'bg-safe-container', text: 'text-on-safe-container', dot: 'text-safe', icon: 'verified_user', label: 'Safe' },
} as const;

export default function Badge({
  verdict,
  size = 'md',
}: {
  verdict: keyof typeof VARIANTS;
  size?: 'sm' | 'md' | 'lg';
}) {
  const v = VARIANTS[verdict];
  const pad = size === 'lg' ? 'px-lg py-md gap-sm' : size === 'sm' ? 'px-sm py-xs gap-xs' : 'px-sm py-xs gap-xs';
  const text = size === 'lg' ? 'text-headline-sm' : 'text-label-sm';
  const iconSize = size === 'lg' ? 'text-[22px]' : 'text-[13px]';

  return (
    <motion.span
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      role="status"
      className={`inline-flex items-center rounded-full ${v.bg} ${v.text} ${pad} border border-outline-variant/0`}
    >
      <span className={`material-symbols-outlined ${iconSize} ${v.dot}`} aria-hidden="true">
        {v.icon}
      </span>
      <span className={`font-label ${text}`}>{v.label}</span>
    </motion.span>
  );
}
