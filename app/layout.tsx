import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PhishNet — Security Audit',
  description:
    'Explainable, multi-agent phishing detection — deterministic sender/URL checks + constrained LLM synthesis, with full audit traceability from verdict back to evidence.',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-surface text-on-surface font-body antialiased">{children}</body>
    </html>
  );
}
