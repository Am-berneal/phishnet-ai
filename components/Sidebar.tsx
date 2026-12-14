'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const NAV = [
  { href: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { href: '/audit', label: 'Inbox Scans', icon: 'inbox', count: 14 },
  { href: '/threat-intel', label: 'Threat Intel', icon: 'radar' },
  { href: '/activity-log', label: 'Activity Log', icon: 'history' },
  { href: '/trust-metrics', label: 'Trust Metrics', icon: 'verified_user' },
  { href: '/settings', label: 'Settings', icon: 'settings' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 shrink-0 min-h-screen bg-surface-container-lowest border-r border-outline-variant flex flex-col justify-between">
      <div className="flex flex-col gap-lg p-lg">
        <Link href="/dashboard" className="flex items-center gap-sm px-sm py-xs group">
          <motion.span
            whileHover={{ rotate: [0, -6, 6, -3, 0], scale: 1.06 }}
            transition={{ duration: 0.5 }}
            className="relative w-7 h-7 shrink-0 rounded-sm overflow-hidden bg-[#0b1726]"
          >
            <Image src="/logo.png" alt="PhishNet logo" fill className="object-cover" />
          </motion.span>
          <div className="flex flex-col">
            <span className="font-headline text-headline-sm text-on-surface">PhishNet</span>
            <span className="font-mono text-mono-sm text-on-surface-variant">Security Audit</span>
          </div>
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="flex flex-col gap-xs">
            {NAV.map((item) => {
              const active = pathname === item.href || pathname?.startsWith(item.href + '/');
              return (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    className={`relative flex items-center justify-between gap-sm px-md py-sm rounded font-body text-body-md transition-colors duration-state-change ease-state-change ${
                      active ? 'text-primary font-semibold' : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="sidebar-active"
                        className="absolute inset-0 rounded bg-surface-container -z-10"
                        transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                      />
                    )}
                    <span className="flex items-center gap-sm">
                      <span
                        className="material-symbols-outlined text-[18px]"
                        style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      {item.label}
                    </span>
                    {item.count && (
                      <span className={`font-mono text-mono-sm tabular-nums ${active ? 'text-primary' : 'text-on-surface-variant'}`}>
                        {item.count}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="p-lg border-t border-outline-variant flex flex-col gap-xs">
        <div className="flex items-center gap-sm">
          <motion.span
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-block w-2 h-2 rounded-full bg-primary"
            aria-hidden="true"
          />
          <span className="font-label text-label-sm text-on-surface">3 agents active</span>
        </div>
        <span className="font-mono text-mono-sm text-on-surface-variant truncate">analyst@acme-corp.io</span>
      </div>
    </aside>
  );
}
