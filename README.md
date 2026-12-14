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
- [Screenshots](#screenshots)
- [The problem, concretely](#the-problem-concretely)
- [What we did about it](#what-we-did-about-it)
- [Technical architecture](#technical-architecture)
- [Design system](#design-system)
- [Tech stack](#tech-stack)
- [Written with](#written-with)
- [Pages / routes](#pages--routes)
- [Extension vs. desktop app](#extension-vs-desktop-app)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Real vs. simulated in this prototype](#real-vs-simulated-in-this-prototype)
- [FAQ](#faq)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Acknowledgments](#acknowledgments)
- [License](#license)

---

## Why PhishNet

Most phishing tools stop at a warning badge: "this looks suspicious." They don't say *why*, they don't show their work, and when they're wrong, there's no way to tell whether the model hallucinated a reason or actually found one. PhishNet is built around a different premise — **a security verdict is only useful if you can audit the reasoning behind it.**

## Screenshots

<table>
<tr>
<td width="50%">
<img src="public/screenshots/dashboard.png" alt="Security Dashboard" />
</td>
<td width="50%">
<img src="public/screenshots/audit.png" alt="Audit workspace" />
</td>
</tr>
<tr>
<td width="50%"><strong>Security Dashboard</strong> — today's scan volume, threats blocked, auto-remediation rate, and a live "Recent High-Risk Flags" table. The donut chart breaks down this week's verdicts, and the Community Threat Signal card surfaces lookalike domains trending across other users.</td>
<td width="50%"><strong>Audit Workspace</strong> — the two-pane triage view analysts live in: a queue on the left, full per-agent evidence on the right, with one-click Archive / Mark Safe and an inline Undo if the call was wrong.</td>
</tr>
<tr>
<td width="50%">
<img src="public/screenshots/verdict-detail.png" alt="Verdict detail page" />
</td>
<td width="50%">
<img src="public/screenshots/trust-metrics.png" alt="Trust metrics page" />
</td>
</tr>
<tr>
<td width="50%"><strong>Verdict Detail</strong> — the heart of the explainability story. Each of the three agents reports its own confidence and findings independently, and the Synthesis panel shows every claim traced back to the exact agent tag (<code>S1</code> / <code>U1</code> / <code>C1</code>) that produced it — nothing is asserted without a citation.</td>
<td width="50%"><strong>Trust Metrics</strong> — the eval-harness view: precision, recall, false-positive rate, and an "Explanation Faithfulness" score that measures whether the Synthesis Agent's claims actually match upstream evidence, charted across model iterations.</td>
</tr>
<tr>
<td width="50%">
<img src="public/screenshots/settings.png" alt="Settings and privacy page" />
</td>
<td width="50%">
<img src="public/screenshots/extension-verdict.png" alt="Browser extension verdict pane" width="320" />
</td>
</tr>
<tr>
<td width="50%"><strong>Settings & Privacy</strong> — states plainly which agents run on-device versus which call a hosted API, plus automation and threat-sharing toggles. An experimental "active deception" feature is visibly flagged as restricted and under review rather than silently shipped.</td>
<td width="50%"><strong>Browser Extension</strong> — the ~380px sidebar pane that ships inside the extension popup: a condensed verdict, collapsible evidence rows, and the same Archive / Mark Safe actions as the full app.</td>
</tr>
</table>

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

<p align="center">
  <img src="public/architecture.svg" alt="PhishNet multi-agent detection pipeline diagram" />
</p>

**Why this split, specifically:**

- **Deterministic where possible, LLM only where genuinely ambiguous.** SPF/DKIM/DMARC and edit-distance are exact computations — running them through a model would add latency and non-determinism for no benefit. Only tone/intent (is this urgency manipulative?) is genuinely a judgment call, so only the Content Agent uses a model there.
- **Grounded synthesis is the load-bearing idea.** The Synthesis Agent's prompt and context window are structurally limited to the upstream agents' structured output — it cannot see the raw email body, so it cannot invent a justification the data doesn't support. This is measured, not just asserted: an evaluation harness checks that every claim in a generated explanation traces to a real field (see `/trust-metrics`).
- **Confidence is per-agent, not blended until the end.** Keeping Sender/URL/Content confidence separate in the UI (see `/verdict/[id]`) lets an analyst see *which* check actually drove the verdict, instead of trusting one opaque score.

## Design system

The UI runs on a Material-3-inspired token system (`tailwind.config.js`), ported 1:1 from the original design so every page shares one visual language.

| Token | Value | Used for |
|---|---|---|
| `primary` | `#1A4D5C` | Nav highlights, primary buttons, brand accents |
| `secondary` | `#37608F` | URL Agent accents, secondary actions |
| `tertiary` | `#B45309` | Content Agent accents |
| `safe` | `#006D30` | Safe verdict badges |
| `suspicious` | `#9B4500` | Suspicious verdict badges |
| `dangerous` | `#AA3523` | Dangerous verdict badges |
| Radius scale | `sm` 4px → `full` 9999px | Cards, pills, buttons |
| Spacing scale | `xs` 4px → `2xl` 24px | Layout rhythm |
| `font-headline` / `font-title` | Duru Sans | Page titles |
| `font-body` / `font-label` | Manrope | Body copy, labels |
| `font-mono` | Spline Sans Mono | Timestamps, domains, metrics |
| Motion — `state-change` | 120ms | Toggles, hovers, badge pop-ins |
| Motion — `surface-enter` | 180ms | Page transitions, panel mounts |

All four typefaces and the Material Symbols icon font are **self-hosted via npm** (`@fontsource/*`, `material-symbols`) rather than loaded from Google Fonts at runtime — no external font request on page load.

## Tech stack

| | Technology | Role in this project |
|---|---|---|
| <img src="https://cdn.simpleicons.org/nextdotjs/000000" width="28"/> | **Next.js 14** | App Router, file-based routing for all 13 pages, static + dynamic rendering |
| <img src="https://cdn.simpleicons.org/react/61DAFB" width="28"/> | **React 18** | Component model, client-side interactivity (filters, toggles, undo, live selection) |
| <img src="https://cdn.simpleicons.org/typescript/3178C6" width="28"/> | **TypeScript** | End-to-end type safety across components, pages, and mock data models |
| <img src="https://cdn.simpleicons.org/tailwindcss/06B6D4" width="28"/> | **Tailwind CSS** | Utility-first styling; design tokens (color, spacing, radius, type scale) ported 1:1 from the Stitch design system |
| <img src="https://cdn.simpleicons.org/framer/0055FF" width="28"/> | **Framer Motion** | Page transitions, staggered list/table entrances, animated counters, spring toggles, animated SVG charts |
| <img src="https://cdn.simpleicons.org/nodedotjs/5FA04E" width="28"/> | **Node.js** | Local dev server / build runtime |
| <img src="https://cdn.simpleicons.org/npm/CB3837" width="28"/> | **npm** | Dependency management, self-hosted font packages |
| <img src="https://cdn.simpleicons.org/git/F05032" width="28"/> | **Git** | Version control |
| <img src="https://cdn.simpleicons.org/playwright/2EAD33" width="28"/> | **Playwright** | Headless screenshot generation for this README |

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

## Extension vs. desktop app

PhishNet ships as two surfaces sharing one design system and one set of verdicts:

| | Browser extension (`/extension/*`) | Desktop app (everything else) |
|---|---|---|
| Width | ~380px sidebar popup | Full responsive layout |
| Purpose | Quick in-context triage of the email you're reading right now | Full audit trail, metrics, cross-org threat intel, settings |
| Evidence depth | Condensed — collapsible accordion rows | Full three-agent evidence breakdown + synthesis trace |
| Actions | Archive / Mark safe | Archive / Block sender / Mark safe + Undo |
| Typical user | Anyone triaging their own inbox | Security analyst auditing an organization's mail flow |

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
│   └── globals.css        # Tailwind + self-hosted font imports
├── components/             # Shared UI: Sidebar, Badge, StatCard, ProgressBar,
│   │                        # AnimatedNumber, PageTransition, DesktopShell,
│   │                        # ExtensionShell, OnboardingShell, AgentIcons
├── lib/
│   └── data.ts             # Mock data for the prototype (queue, history, audit log, etc.)
├── public/
│   ├── logo.png             # Brand mark
│   ├── favicon.ico
│   ├── architecture.svg     # Pipeline diagram used above
│   └── screenshots/         # README screenshots
├── scripts/
│   └── screenshot.py        # Playwright script that generates the screenshots above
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

### Regenerating the screenshots

```bash
npm run build && npm start &
pip install playwright && playwright install chromium --with-deps
python3 scripts/screenshot.py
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

## FAQ

**Is this connected to a real email inbox?**
No — this repository is the frontend prototype only. Every verdict, metric, and log entry comes from `lib/data.ts`. The onboarding flow's "Connect Gmail" button is a UI mock.

**Does this actually detect phishing right now?**
Not standalone. The multi-agent detection logic (SPF/DKIM checks, Levenshtein/homoglyph matching, the LLM agents) is the target architecture described in [Technical architecture](#technical-architecture); this repo renders and demonstrates that design against realistic sample data.

**Why separate Sender/URL agents from the Content agent instead of one model doing everything?**
Determinism and auditability. A single LLM call can't be unit-tested the way "does this domain's edit distance from `microsoft.com` exceed a threshold" can. Splitting the work lets the deterministic 80% stay fast, cheap, and provably correct, and keeps the LLM's job narrow enough to constrain.

**What does "grounded synthesis" actually prevent?**
It prevents the explanation step from inventing evidence. Because the Synthesis Agent only ever receives the three agents' structured findings — never the raw email — it has no raw material to hallucinate a justification from.

**Can I reuse the design system elsewhere?**
Yes — `tailwind.config.js` is self-contained and documented in [Design system](#design-system) above.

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

## Acknowledgments

- Original page mockups generated with [Stitch](https://stitch.withgoogle.com) and ported 1:1 into this React/Next.js codebase
- Brand mark generated with Gemini
- Icons via [Material Symbols](https://fonts.google.com/icons) and [Simple Icons](https://simpleicons.org)
- Fonts: Duru Sans, Manrope, Spline Sans Mono

## License

Released under the [MIT License](LICENSE) — free to use, modify, and distribute with attribution.

---

<p align="center">Built by <a href="https://github.com/Am-berneal">Am-berneal</a></p>
