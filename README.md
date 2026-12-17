# Warique Restauran

Website for **Warique Restauran** — traditional Peruvian cuisine in Jackson Heights, Queens. Built with Next.js App Router, TypeScript, Tailwind CSS, and the Overdrive hospitality stack (Supabase, Stripe, Resend optional).

## Local development

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

The application runs without credentials using local demo content. Checkout and booking submissions are explicitly labeled previews in this mode; no payment is taken and no external delivery is claimed. Admin metrics are labeled sample data.

## Quality checks

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm exec playwright install chromium
pnpm test:e2e
pnpm build
```

Playwright covers desktop and mobile browsing, customization, cart persistence, checkout preview, booking, admin branding, keyboard navigation, validation, overflow, sitemap, and robots. Unit tests cover cents arithmetic, modifier validation, sold-out handling, cart identity, feature packages, contrast, and booking slots.

## Supabase

The complete tenant schema, constraints, indexes, RLS/storage policies, transactional booking RPC, and idempotent order RPC are in `supabase/migrations/202612130001_foundation.sql`. Demo seed data is in `supabase/seed.sql` and is separate from production tenant provisioning.

With Docker and the Supabase CLI available:

```bash
supabase start
supabase db reset
```

Use two tenants and anonymous, customer, staff, and owner actors to rehearse RLS before production. Run `supabase db push` only against a backed-up target after reviewing migrations.

## Integrations

- **Stripe:** set server and webhook secrets from `.env.example`; use test mode first. Point a webhook to `/api/stripe/webhook` for checkout completion/failure and charge refund events. Payment is confirmed only by a verified, reconciled webhook.
- **Resend:** configure a verified sender in `EMAIL_FROM`. Notification deliveries are deduplicated by business, template, and entity.
- **Rate limiting:** configure Upstash REST values for distributed production limits. The in-memory fallback is for local development.
- **Custom domains:** verify DNS and set the trusted domain before enabling host-based tenant routing.

Never expose service-role, Stripe secret, webhook, Resend, or Upstash values through `NEXT_PUBLIC_` variables.

## Branding and content

Typed defaults and feature packages live in `src/config`. Public media is stored locally under `public/demo` with source and license details in `public/demo/asset-manifest.json`. Replace demo photography with licensed client assets and customize legal policies before a client launch.

## Deployment

Deploy to Vercel with the environment variables from `.env.example`. Set `NEXT_PUBLIC_APP_URL` to the canonical public origin, run the quality checks in CI, configure Stripe webhooks for that origin, and verify authentication redirect URLs in Supabase. Rehearse a paid test order, duplicate webhook, refund, concurrent booking, and cross-tenant access attempt before production traffic.
