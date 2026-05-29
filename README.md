
# AURA-DCA: AI-Unified Recovery & Accountability Platform

AURA-DCA is a React + Vite demo platform for intelligent debt recovery orchestration. It showcases how recovery cases can be ingested, scored, and routed through a simulated DCA partner network using AI-driven insights.

## Features
- Visual recovery dashboard with partner performance benchmarking
- Simulated case ingestion and Recovery Intelligence Scoring (RIS)
- Dynamic case routing and SLA mapping
- Mock DCA partner view with Recovery Health Index (RHI)
- Integration demo with Gemini AI for insights generation

## Project Structure
- `App.tsx` — main dashboard and navigation logic
- `constants.tsx` — mock case and partner data
- `components/StatCard.tsx` — reusable metric card component
- `services/geminiService.ts` — Gemini AI insights helper
- `types.ts` — TypeScript models for cases and partners
- `index.html`, `index.tsx`, `vite.config.ts` — Vite app bootstrap

## Getting Started
### Prerequisites
- Node.js 18+ installed
- npm available in your shell

### Install dependencies
```bash
npm install
```

### Run locally
```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Build for production
```bash
npm run build
```

### Preview the production build
```bash
npm run preview
```

## How it Works
- Click the case ingestion button to generate a new recovery case.
- The app simulates document ingestion, then calls `getAuraInsights` from `services/geminiService.ts`.
- Each generated case receives a risk score and is displayed in the recovery case feed.
- The dashboard provides an at-a-glance view of recovery status, partner health, and escalation signals.

## Title
**AURA-DCA: AI-Unified Recovery & Accountability Platform**

## Notes
This project is a demo of a next-generation collections analytics platform, designed for hackathons, prototypes, and product storytelling.
