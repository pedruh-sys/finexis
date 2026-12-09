# Architecture rules
- Keep GTM and synchronous consent defaults/restoration in the static document head, not React effects, to initialize once before tags on every route.
- Use src/lib/consent.ts for all purpose choices and gates; the companion consent-events module maps personalization and emits data-layer updates without personal data.
- Preserve the internal dashboard analytics transport, but gate optional sends and identifier creation by analytics consent; do not duplicate its events into GTM.
