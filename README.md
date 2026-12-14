# PhishNet AI

Explainable, multi-agent phishing detection — deterministic sender/URL checks + constrained LLM synthesis, with full audit traceability from verdict back to evidence.

This is the Next.js + React + Tailwind + Framer Motion prototype, ported from the Stitch-generated design system (`PhishNet — Security Audit Overlay`).

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** — design tokens (colors, spacing, radii, type scale) mirror the original Stitch design system 1:1
- **Framer Motion** — page transitions, staggered list/table entrances, animated counters, spring-based toggles and badges, animated SVG chart strokes, active-nav indicator

## Pages

| Route | Description |
|---|---|
| `/dashboard` | Security dashboard — stat cards, high-risk flags table, verdict donut, community threat signal |
| `/audit` | Two-pane audit workspace — queue + live agent evidence breakdown |
| `/verdict/[id]` | Full verdict detail — per-agent confidence cards + grounded synthesis trace |
| `/activity-log` | Reversible automated-remediation audit trail (undo works client-side) |
| `/scan-history` | Filterable/searchable scan history table |
| `/threat-intel` | Cross-user lookalike-domain correlation + 7-day volume chart |
| `/trust-metrics` | Precision/recall/FPR/faithfulness eval-harness metrics + iteration chart |
| `/settings` | Data-processing transparency, automation toggles, flagged experimental feature |
| `/onboarding/connect`, `/privacy`, `/protected` | 3-step onboarding flow |
| `/extension/verdict`, `/extension/history` | ~380px browser-extension sidebar pane |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to `/dashboard`.

## Build

```bash
npm run build
npm start
```

## Notes

- All data is mocked in `lib/data.ts` for demo purposes — see the main project README for what's real vs. simulated in the full PhishNet system (multi-agent orchestration, eval harness, etc).
- Design tokens live in `tailwind.config.js`, copied from the Stitch design system's YAML spec.
