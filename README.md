# 🧭 La Bàn — AI Career Compass

> _"La bàn nghề nghiệp, giữa biển đổi AI."_ — A career compass, amid the AI sea-change.

[![Made for #AIRiserVietnam](https://img.shields.io/badge/%23AIRiserVietnam-2026-4285F4?style=flat-square&logo=google&logoColor=white)](https://rsvp.withgoogle.com/events/airiservietnam)
[![#BuildwithGoogleAI](https://img.shields.io/badge/%23BuildwithGoogleAI-Gemini-34A853?style=flat-square)](#)
[![Google Cloud Run](https://img.shields.io/badge/Deploy-Cloud%20Run-4285F4?style=flat-square&logo=googlecloud&logoColor=white)](#)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore%20%7C%20Auth%20%7C%20Hosting-FFCA28?style=flat-square&logo=firebase&logoColor=black)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

**La Bàn** is an evidence-based AI career-orientation platform that tells each user — with cited research — which tasks of their job AI is automating, how soon, and the shortest path to an AI-resilient career. Built for Vietnamese workers, students, and career-changers, for the **AI Riser Vietnam 2026** competition (`#BuildwithGoogleAI`).

---

## 🌊 Why La Bàn?

The AI era is reshaping labor faster than workers can adapt. People ask the same urgent question:

> _"Is my job next? And if so, where do I go?"_

Generic career quizzes say _"you'd be a great designer"_ — they don't tell you that **42% of design tasks are now exposed to LLMs** (with a citation). La Bàn does. It pairs **personalized career guidance** with **grounded, cited labor-market evidence** so decisions are made on data, not anxiety.

---

## ✨ Key Features

| | Feature | What it does |
|---|---|---|
| 🧭 | **Career Suggestion Engine** | Ranked career ideas from your interests, personality, strengths, weaknesses, constraints, values & risk tolerance |
| 🛡️ | **AI-Resilience Score** | Evidence-based per-occupation exposure to AI, bridged to Vietnam, with sources & uncertainty |
| 📈 | **Career Trajectory Simulator** | 3 paths — *stay & augment* · *pivot adjacent* · *full switch* — with timeline, skills gap, risk & 5-year salary curve |
| 🗺️ | **Comprehensive Roadmaps** | Milestone-based learning/start path for students, career-changers & upskillers — synced to Calendar |
| 📚 | **Evidence & Research Library** | Every forecast cites O*NET, WEF, OpenAI, Frey-Osborne, ILO, OECD, BLS, Stanford HAI — shown to the user |
| 📰 | **Job-Security News** | Latest authoritative articles on AI displacement, fetched & summarized via Google Search grounding |
| 🔎 | **AI Job Search** | Filter by role/location/salary/skills → ~10 live matches retrieved via Google Search grounding |
| 💬 | **"Nỗi Niềm" Community** | A safe space to share AI-era anxieties — anonymous, moderated, with distress support |
| 🤝 | **Two-Sided Employer Portal** | Employers post AI-augmented roles; candidates in transition get matched |
| 📊 | **Public Proof Dashboard** | Live KPIs for judges: users, roadmaps, transitions, job matches, cited sources |

---

## 🎯 What Makes It Different

- **🔬 Evidence-first, not vibes-first** — Every number has a source. Forecast modes: *Optimistic / Realistic / Conservative*, always with a _"forecast, not certainty"_ disclaimer.
- **🧯 Honest-AI guardrails** — Never tells a user to quit or change education as a directive; frames as suggestions and encourages professional counsel.
- **🇻🇳 Vietnam-grounded** — Bridges global O*NET/WEF data to Vietnamese occupations via MOLISA classification + local labor-demand reports.
- **🛡️ Demo-reliable** — Golden demo path runs end-to-end with **zero live AI calls** (cached profiles, scores, trajectories, jobs, news); live AI is additive, not load-bearing.

---

## 🏗️ Tech Stack

**Frontend:** React + Tailwind (mobile-first PWA) · Firebase Hosting
**Backend:** Node.js on **Google Cloud Run** (required for +10 deployment points)
**AI:** Gemini 2.5 Pro (reasoning/RAG/trajectory) · Gemini 2.5 Flash (realtime/voice) · Gemini multimodal (CV parsing) · **Google Search grounding** (live news + jobs)
**Data & Infra:** Firebase (Firestore offline-first · Auth · Hosting) · Google Sheets (roadmap + proof dashboard) · Google Calendar (milestones) · Gmail (digests/alerts) · Google Maps Platform (regional labor market)
**Knowledge:** Firestore + embedding/vector store · RAG over free public sources

---

## 🧱 Architecture (text diagram)

```
┌──────────────────────────── USER (PWA, offline-first) ────────────────────────────┐
│  Career intake · Trajectory sim · Roadmap · News · Job search · Community         │
└───────────┬──────────────────────────────────────────────────────┬───────────────┘
            │ (streaming SSE, <1.5s perceived)                       │ (cached first)
            ▼                                                       ▼
┌────────────────────── Cloud Run (Node.js API) ────────────────────────────────────┐
│  Suggestion · Resilience scoring · Trajectory · Roadmap · News · Jobs · Community  │
│        │            │            │           │          │          │             │
│        ▼            ▼            ▼           ▼          ▼          ▼             │
│   Gemini Pro    Gemini Flash   RAG KB   Search Grounding  Maps   Sheets/Cal/Gmail │
│  (reasoning)   (voice/chat)  (Firestore  (news + jobs)   (labor)  (proof, alerts) │
│                              + embeddings)                                                │
│        │                                                                                   │
│        └──────► Two-tier Cache (golden + LRU) ───► /proof KPI dashboard (judges)           │
└─────────────────────────────────────────────────────────────────────────────────────┘
            ▲                                                    ▲
            │                                                    │
┌───────────┴──────────┐                              ┌──────────┴───────────────┐
│   EMPLOYER PORTAL     │                              │   COMMUNITY "Nỗi Niềm"   │
│  (post AI roles,      │                              │  (share, moderate,       │
│   match candidates)   │                              │   distress support)      │
└───────────────────────┘                              └──────────────────────────┘
```

---

## 📚 Grounded Data Sources (all free & public)

| Source | Used for |
|---|---|
| [O*NET](https://www.onetcenter.org/database.html) | Occupation task-level data (core of AI-resilience score) |
| [OpenAI "GPTs are GPTs"](https://github.com/openai/GPTs-are-GPTs/tree/main/data) | LLM task-exposure dataset |
| [Frey & Osborne 2017](https://www.robots.ox.ac.uk/~mosb/public/pdf/2284/Frey%20and%20Osborne%20-%202017%20-%20The%20future%20of%20employment%20How%20susceptible%20are%20jobs%20to%20computerisation.pdf) | Automation probabilities for 702 occupations |
| [WEF Future of Jobs 2025](https://reports.weforum.org/docs/WEF_Future_of_Jobs_Report_2025.pdf) | Job growth/decline trends 2025–2030 |
| [GSO Vietnam](https://www.gso.gov.vn/en/employment/) · [TopCV Report](https://insights.topcv.vn/recruitment-report-2024-2025-eng) | Vietnam labor-demand bridging |
| Stanford HAI AI Index · ILO · OECD · BLS | Recency updates on AI capabilities & labor |

---

## 🚀 Getting Started

```bash
# 1. Clone
git clone https://github.com/<your-org>/ai-career-compass.git
cd ai-career-compass

# 2. Install
npm install

# 3. Configure
cp .env.example .env   # add GEMINI_API_KEY, FIREBASE config, MAPS_API_KEY

# 4. Run dev
npm run dev            # http://localhost:3000

# 5. Pre-flight smoke test (run before any demo!)
npm run smoke          # GREEN / RED across golden cache, live Q&A, news, jobs, charts

# 6. Health check
curl localhost:3000/health
```

### Environment variables (`.env`)
```
GEMINI_API_KEY=...
GEMINI_API_KEY_BACKUP=...     # rotation on rate-limit
FIREBASE_PROJECT_ID=...
FIREBASE_CLIENT_EMAIL=...
FIREBASE_PRIVATE_KEY=...
MAPS_API_KEY=...
SEARCH_GROUNDING=true
```

---

## 🎬 Demo Strategy

La Bàn is built **demo-first**. The golden path uses 2–3 cached user profiles with pre-generated, human-reviewed results:

- ✅ Career suggestions + AI-resilience scores (cached)
- ✅ 3 trajectory paths + salary curves (cached)
- ✅ A job-search result set (cached, "fetched on `<date>`")
- ✅ A job-security news list (cached daily)

Live Gemini + Google Search grounding are **additive** — if they time out or hit quota, the app falls back to cached results with a visible note. **Never blank, never a raw error.**

---

## 📊 Proof Dashboard (for judges)

A public `/proof` route shows the impact, live:

- 👥 Users · 🗺️ Roadmaps created · 📈 Trajectory simulations
- ✅ **Verified successful transitions** (the headline metric)
- 🔎 Job matches · 💬 Community engagement
- 🤝 Employer postings · 📚 Cited sources in knowledge base

---

## 🗓️ Roadmap

- [x] Golden demo path (cached profiles + scores + trajectories)
- [ ] Career Suggestion Engine (full intake)
- [ ] AI-Resilience scoring with O*NET→Vietnam bridge
- [ ] Trajectory Simulator with salary charts
- [ ] Roadmap module + Calendar sync
- [ ] Evidence/Research Library + Job-Security News
- [ ] AI Job Search (Google Search grounding)
- [ ] Community "Nỗi Niềm" + moderation
- [ ] Employer portal (two-sided)
- [ ] Public `/proof` dashboard + polish

---

## ⚖️ Honest-AI & Safety

- **No fabricated numbers** — every forecast cites a source + date + method.
- **Three forecast modes** — Optimistic / Realistic / Conservative — with a "forecast, not certainty" disclaimer.
- **Never directive** — suggestions, not commands; encourages professional counsel.
- **Community safety** — distress/self-harm detection → supportive message + helpline; no doom glorification; human moderation.
- **Privacy** — CVs/income/profiles are hashed; anonymous sharing is opt-in.

---

## 🏆 Competition Context

Built for **AI Riser Vietnam 2026** (`#AIRiserVietnam` · `#BuildwithGoogleAI`).
- **Themes addressed:** Education · Business Utility · General (Open Category)
- **Scoring alignment:** Idea ≤100 · Google Tech Integration +10 · Deployment +10 (Cloud Run) · Active-user-engagement bonus
- **Deployment:** Google Cloud Run + Firebase Hosting

---

## 📄 License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>🧭 La Bàn</b><br>
  <i>Find your direction, amid the AI sea-change.</i><br><br>
  <sub>Built with ❤️ for Vietnam's workforce · #AIRiserVietnam 2026 · #BuildwithGoogleAI</sub>
</p>
