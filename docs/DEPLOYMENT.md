# Deployment Guide

## Web (Next.js)
- Set env variables on Vercel (`NEXT_PUBLIC_NODE_API_URL`, Stripe public key).
- Build command: `npm run build:web`
- Output: `.next`

## Node API
- Deploy `apps/backend-node` with `npm run build:api && npm --workspace @orbitalkora/backend-node run start`.
- Set `STRIPE_SECRET_KEY`, `STRIPE_PREMIUM_PRICE_ID`, `JWT_SECRET`, `DATABASE_URL`.

## Python AI Service
- Deploy with `uvicorn app.main:app --host 0.0.0.0 --port 8000` from `apps/backend-python`.
- Set `OPENAI_API_KEY`.

## Mobile
- Configure EAS: `npm --workspace @orbitalkora/mobile run build`
- Set API URL in Expo `extra.apiUrl`.

## Compliance Checklist (starter)
- Encrypt sensitive data at rest and transit.
- Add BAA and DPA with providers for HIPAA-aware and GDPR obligations.
- Keep audit logs and consent events.
