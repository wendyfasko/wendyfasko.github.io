# OrbitalKora Architecture

## Free-First Guarantees
The API separates free and premium features by policy, never restricting accessibility, crisis tooling, core mental health support, or women’s health modules.

## Security and Privacy
- TLS required for all client/server traffic.
- Field-level encryption is expected for journal entries, symptom data, and crisis plans.
- Consent-first data processing and easy export/deletion endpoints.
- No ads, no third-party tracking for monetization.

## Services
- **Web app (Next.js):** responsive interface and account/subscription UX.
- **Mobile app (React Native):** core flows with offline-capable screens.
- **Node API:** auth/profile, billing integration, feature catalog.
- **Python AI:** text simplification and adaptive recommendation endpoints.

## Future Extensions
- Queue-based async inference for heavy AI jobs.
- Local model fallback for private/offline assistive transformations.
- Clinical integrations with explicit consent scopes.
