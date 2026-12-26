# TokenTrim — LLM API Cost Optimizer & Sequential Savings Calculator

Built for **Meterline** (December 2026). Audits multi-provider LLM API spend across **6 providers and 18 verified models** without double-counting overlapping discounts.

## Key Features
- **Plain-English Workload Intake & Presets:** Describe workloads naturally or load 3 curated industry portfolios.
- **Quality-Guarded Smart Routing:** Routes `simple` (quality >= 75) and `medium` (quality >= 84) tasks to cost-efficient models while locking `complex` tasks (quality >= 91) on frontier models.
- **Zero-Double-Counting Sequential Waterfall:** Compounds Step A (Routing), Step B (Prompt Caching), Step C (50% Async Batch where supported), and Step D (Meterline 20% Net Discount) sequentially.
- **Live Shareable Audit Snapshots (`/report/[id]`):** Persists sessions via `POST /api/reports`, plus 1-click Markdown brief export and lead capture (`POST /api/leads`).

## Local Setup
```bash
npm install
npm run typecheck
npm test
npm run dev
```
