<p align="center">
  <img src="public/logo.png" alt="PhishNet AI logo" width="140" />
</p>

<h1 align="center">PhishNet AI</h1>

<p align="center">
  <strong>Explainable, multi-agent phishing detection.</strong><br/>
  Deterministic sender/URL checks + constrained LLM synthesis — every verdict traces back to real, computed evidence.
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-14-000000?logo=next.js&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss&logoColor=white">
  <img alt="Framer Motion" src="https://img.shields.io/badge/Framer%20Motion-11-0055FF?logo=framer&logoColor=white">
  <img alt="License" src="https://img.shields.io/badge/License-MIT-green">
</p>

---

## Table of contents

- [Why PhishNet](#why-phishnet)
- [The problem, concretely](#the-problem-concretely)
- [What we did about it](#what-we-did-about-it)
- [Technical architecture](#technical-architecture)
- [Tech stack](#tech-stack)
- [Written with](#written-with)
- [Pages / routes](#pages--routes)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Real vs. simulated in this prototype](#real-vs-simulated-in-this-prototype)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Why PhishNet

Most phishing tools stop at a warning badge: "this looks suspicious." They don't say *why*, they don't show their work, and when they're wrong, there's no way to tell whether the model hallucinated a reason or actually found one. PhishNet is built around a different premise — **a security verdict is only useful if you can audit the reasoning behind it.**

## The problem, concretely

| Real-world problem | Why it's hard | What it costs |
|---|---|---|
| **Lookalike / homoglyph domains** (`micros0ft-auth.com`) slip past keyword and blocklist filters | Blocklists are always one domain behind; visually-similar Unicode/ASCII substitutions aren't caught by exact-match rules | Credential-harvesting pages that look identical to the real login page |
| **Black-box AI verdicts** — "this is phishing" with no evidence | Pure LLM classifiers can hallucinate a plausible-sounding justification that doesn't correspond to anything real in the email | Analysts can't trust or audit the call; false positives erode confidence until the tool gets ignored |
| **Alert fatigue** in SOC/security teams | Every suspicious email becomes a manual review with no triage signal | High-confidence threats sit in the same queue as noise; slow response time on the ones that matter |
| **All-or-nothing automation** | Either everything is auto-blocked (breaks legitimate mail) or nothing is (defeats the purpose) | Teams disable automation entirely rather than risk it |
| **No cross-organization signal** | Each inbox is scanned in isolation; a domain hitting 40 different companies this week looks "new" to all 40 | Fast-spreading campaigns aren't caught until they've already done damage everywhere |
| **Opaque data handling** | Users don't know what leaves their device vs. what's processed locally | Justified reluctance to grant email access to a third-party security tool |

## What we did about it

| Problem | Our approach |
|---|---|
| Lookalike domains | A dedicated **URL Agent** runs Levenshtein edit-distance and homoglyph detection against cached brand lists — deterministic, on-device, no model call needed |
| Black-box verdicts | **Grounded synthesis**: the LLM-based Synthesis Agent is constrained to only cite findings that the deterministic agents actually produced. It cannot introduce a claim that isn't traceable to a real signal — see [Technical architecture](#technical-architecture) below |
| Alert fatigue | Per-agent **confidence scoring** + a single blended verdict (Safe / Suspicious / Dangerous) so analysts triage by severity, not by reading every email |
| All-or-nothing automation | **Confidence-gated auto-remediation**: automated action only fires above a configurable threshold (default ≥92%) when all agents agree, and every action is reversible from the Activity Log |
| No cross-org signal | **Community Threat Signal** — anonymized, hashed domain indicators (no email content, no PII) correlated across users to surface fast-rising lookalike campaigns early |
| Opaque data handling | **Settings → Data Processing** panel states plainly which agents run locally (Sender, URL) vs. which use a hosted, zero-retention API (Content, Synthesis) — nothing is hidden |

## Technical architecture

```
                         ┌─────────────────────────┐
                         │        Incoming          │
                         │         email             │
                         └────────────┬─────────────┘
                                      │
              ┌───────────────────────┼───────────────────────┐
              ▼                       ▼                       ▼
     ┌─────────────────┐   ┌──────────────────┐   ┌─────────────────────┐
     │   Sender Agent    │   │     URL Agent      │   │    Content Agent     │
     │  (deterministic)  │   │  (deterministic)   │   │   (LLM, scoped)       │
     │                    │   │                    │   │                      │
     │  SPF / DKIM /      │   │  Levenshtein dist  │   │  Urgency & coercion  │
     │  DMARC alignment   │   │  Homoglyph detect   │   │  language detection  │
     │  Display-name spoof│   │  Redirect inspect   │   │  Authority           │
     │                    │   │  WHOIS / TLS age    │   │  impersonation       │
     │   runs on-device    │   │   runs on-device     │   │  hosted API, TLS,    │
     │                    │   │                    │   │  zero retention      │
     └─────────┬──────────┘   └──────────┬─────────┘   └──────────┬───────────┘
               │                          │                        │
               └──────────────┬───────────┴───────────┬────────────┘
                              ▼                        ▼
                    ┌───────────────────────────────────────────┐
                    │           Synthesis Agent (LLM)             │
                    │                                              │
                    │   Receives only the three agents' structured │
                    │   findings — never raw inbox history.         │
                    │   Constrained to cite ONLY upstream fields:   │
                    │   cannot introduce a claim with no matching   │
                    │   signal ("grounded synthesis").              │
                    └────────────────────┬────────────────────────┘
                                         ▼
                           ┌───────────────────────────┐
                           │   Verdict + evidence trail  │
                           │   Safe / Suspicious /       │
                           │   Dangerous, with every      │
                           │   claim linked to its agent  │
                           └──────────────┬──────────────┘
                                         ▼
                    ┌──────────────────────────────────────────┐
                    │   Confidence ≥ threshold & agents agree?    │
                    ├────────────────────┬─────────────────────┤
                    │        Yes          │          No          │
                    ▼                    ▼
        ┌─────────────────────┐   ┌─────────────────────┐
        │  Auto-remediation     │   │  Queued for analyst   │
        │  (archive / block),    │   │  review in Audit      │
        │  fully reversible      │   │  Queue                │
        │  from Activity Log     │   │                        │
        └─────────────────────┘   └─────────────────────┘
```

**Why this split, specifically:**

- **Deterministic where possible, LLM only where genuinely ambiguous.** SPF/DKIM/DMARC and edit-distance are exact computations — running them through a model would add latency and non-determinism for no benefit. Only tone/intent (is this urgency manipulative?) is genuinely a judgment call, so only the Content Agent uses a model there.
- **Grounded synthesis is the load-bearing idea.** The Synthesis Agent's prompt and context window are structurally limited to the upstream agents' structured output — it cannot see the raw email body, so it cannot invent a justification the data doesn't support. This is measured, not just asserted: an evaluation harness checks that every claim in a generated explanation traces to a real field (see `/trust-metrics`).
- **Confidence is per-agent, not blended until the end.** Keeping Sender/URL/Content confidence separate in the UI (see `/verdict/[id]`) lets an analyst see *which* check actually drove the verdict, instead of trusting one opaque score.

## Tech stack

| | Technology | Role in this project |
|---|---|---|
| <img src="https://cdn.simpleicons.org/nextdotjs/000000" width="28"/> | **Next.js 14** | App Router, file-based routing for all 13 pages, static + dynamic rendering |
| <img src="https://cdn.simpleicons.org/react/61DAFB" width="28"/> | **React 18** | Component model, client-side interactivity (filters, toggles, undo, live selection) |
| <img src="https://cdn.simpleicons.org/typescript/3178C6" width="28"/> | **TypeScript** | End-to-end type safety across components, pages, and mock data models |
| <img src="https://cdn.simpleicons.org/tailwindcss/06B6D4" width="28"/> | **Tailwind CSS** | Utility-first styling; design tokens (color, spacing, radius, type scale) ported 1:1 from the Stitch design system |
| <img src="https://cdn.simpleicons.org/framer/0055FF" width="28"/> | **Framer Motion** | Page transitions, staggered list/table entrances, animated counters, spring toggles, animated SVG charts |
| <img src="https://cdn.simpleicons.org/nodedotjs/5FA04E" width="28"/> | **Node.js** | Local dev server / build runtime |
| <img src="https://cdn.simpleicons.org/npm/CB3837" width="28"/> | **npm** | Dependency management |
| <img src="https://cdn.simpleicons.org/git/F05032" width="28"/> | **Git** | Version control |

## Written with

Language breakdown by lines of code in this repository:

| Language | Lines | Share | Used for |
|---|---:|---:|---|
| <img src="https://cdn.simpleicons.org/typescript/3178C6" width="18"/> TypeScript / TSX | 2,319 | ~89.6% | All pages, components, and data models (`.tsx` / `.ts`) |
| <img src="https://cdn.simpleicons.org/javascript/F7DF1E" width="18"/> JavaScript | 122 | ~4.7% | Config files — `tailwind.config.js`, `next.config.js`, `postcss.config.js` |
| <img src="https://cdn.simpleicons.org/css3/1572B6" width="18"/> CSS | 51 | ~2.0% | `globals.css` — font imports, scrollbar/skeleton utilities |
| <img src="https://cdn.simpleicons.org/json/000000" width="18"/> JSON | 49 | ~1.9% | `package.json`, `tsconfig.json` |
| <img src="https://cdn.simpleicons.org/markdown/000000" width="18"/> Markdown | 47 | ~1.8% | Documentation |

> 100% client-rendered React/TypeScript — no backend code lives in this repository. The multi-agent detection pipeline described above is the target architecture for a separate backend service; this repo is the frontend/prototype layer.

## Pages / routes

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

## Project structure

```
phishnet-ai/
├── app/                   # Next.js App Router pages (one folder per route)
│   ├── dashboard/
│   ├── audit/
│   ├── verdict/[id]/
│   ├── activity-log/
│   ├── scan-history/
│   ├── threat-intel/
│   ├── trust-metrics/
│   ├── settings/
│   ├── onboarding/{connect,privacy,protected}/
│   ├── extension/{verdict,history}/
│   ├── layout.tsx         # Root layout, fonts, metadata
│   └── globals.css        # Tailwind + font imports
├── components/             # Shared UI: Sidebar, Badge, StatCard, ProgressBar,
│   │                        # AnimatedNumber, PageTransition, DesktopShell,
│   │                        # ExtensionShell, OnboardingShell, AgentIcons
├── lib/
│   └── data.ts             # Mock data for the prototype (queue, history, audit log, etc.)
├── public/
│   ├── logo.png             # Brand mark
│   └── favicon.ico
├── tailwind.config.js       # Design tokens ported from the Stitch design system
└── package.json
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to `/dashboard`.

### Production build

```bash
npm run build
npm start
```

## Real vs. simulated in this prototype

Being upfront about what's actually wired up vs. what's mocked for the demo:

| Component | Status |
|---|---|
| UI, routing, animations, interactions | ✅ Real — fully functional React app |
| Sender / URL / Content / Synthesis agent **logic** | ❌ Simulated — `lib/data.ts` holds static mock verdicts; the real agent pipeline (FastAPI orchestrator, model calls, eval harness) lives in a separate backend project, not this frontend repo |
| Auto-remediation, Undo | ✅ UI state is real and interactive; no actual email provider is connected |
| Community Threat Signal | ❌ Simulated — illustrates the concept with static data; real cross-tenant correlation requires the backend |
| On-device WebGPU/WebLLM inference | ❌ Not built — Settings page is honest that Content/Synthesis currently use a hosted API, with local inference marked as a future swap-point |
| Active deception / honeytokens | ❌ Explicitly not built — flagged in Settings as unvetted, pending security and legal review |

## Roadmap

- [ ] Wire this frontend to a real FastAPI multi-agent backend
- [ ] On-device inference for the Content Agent via WebGPU/WebLLM
- [ ] Real email provider integration (Gmail API / Microsoft Graph) behind the onboarding flow
- [ ] Persist Activity Log / Settings state (currently in-memory only)
- [ ] Expand the evaluation harness and publish faithfulness numbers continuously

## Contributing

Contributions, issues, and suggestions are welcome.

1. Fork the repo and create a branch: `git checkout -b feature/my-change`
2. Make your changes — please keep new UI consistent with the existing design tokens in `tailwind.config.js` rather than hardcoding colors
3. Run `npm run build` locally to make sure the project still compiles cleanly
4. Open a pull request describing what changed and why

For larger changes (new agents, new pages), open an issue first to discuss the approach.

## License

Released under the [MIT License](LICENSE) — free to use, modify, and distribute with attribution.

---

<p align="center">Built by <a href="https://github.com/Am-berneal">Am-berneal</a></p>
