# OrbitalKora Monorepo

OrbitalKora is a free-first, radically inclusive platform built for web + mobile with shared design standards and AI-enabled support.

## Architecture

- `apps/web`: Next.js + Tailwind web app
- `apps/mobile`: React Native (Expo) app
- `apps/backend-node`: Node.js API (auth, subscription, journey, health tooling)
- `apps/backend-python`: Python AI microservice for simplification and adaptive recommendations
- `packages/design-system`: shared theme tokens and accessibility helpers
- `infra`: Docker and deployment scaffolding

## Quick Start

```bash
npm install
npm run dev:web
npm run dev:api
npm run dev:mobile
```

Python service:

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r apps/backend-python/requirements.txt
python apps/backend-python/app/main.py
```

## Env Vars

See `.env.example` for API keys and Stripe config.

## Deploy

- Web: Vercel or Dockerized Next.js
- Mobile: Expo EAS build (`npm --workspace @orbitalkora/mobile run build`)
- Node API: Render/Fly/railway or Docker
- Python AI service: Cloud Run/Fly/Docker

No ads, no data selling, and free core accessibility tools are built into the product defaults.
