# Agentic App Builder – Hydrated Prompt & Framework

This repository contains a production-ready starter for an agentic system that turns a single product prompt into a shipped web app (design → code → deploy → monitor). It includes a hydrated orchestrator prompt, CrewAI YAML, a Next.js web app, a FastAPI backend, CI/CD workflows, IaC skeleton, and docs.

## Monorepo Layout

- apps/
  - web/ (Next.js + Tailwind + Vitest)
  - api/ (FastAPI + pytest)
- packages/
  - ui/ (shared UI components)
  - config/ (eslint, tsconfig, prettier)
- infra/
  - terraform/ (skeleton)
- orchestrator/
  - crew.yaml (agents, state machine, model routing)
- docs/
  - RUNBOOK.md, THREAT_MODEL.md, CHANGELOG.md, ADRs/
- .github/workflows/
  - ci.yml, deploy-web.yml, deploy-api.yml

## Quick Start

- Web: `cd apps/web && npm install && npm run dev`
- API: `cd apps/api && python -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt && uvicorn main:app --reload --host 0.0.0.0 --port 8000`

## Orchestrator

See `orchestrator/crew.yaml` for agents, tools, state machine, and model routing via OpenRouter. Provide secrets via CI or local `.env` (not committed).

## CI/CD

- CI runs lint, typecheck, and unit tests for `apps/web` and pytest for `apps/api`.
- Deploy workflows are provided for Vercel (web) and Fly.io (api), requiring repo secrets.

## Security & Observability

- Default OWASP ASVS L1 guardrails in `docs/THREAT_MODEL.md`.
- `/health` endpoint in API. Add telemetry and dashboards per your stack.

