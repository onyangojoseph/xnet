# Xnet

Xnet is a global community platform where people create, discover and join communities around interests, knowledge, expertise, professions and shared passions.

## Product principle

Free community participation is the foundation of Xnet. Payment is never a prerequisite for ordinary membership, community discussions or other designated free participation. Community owners may offer optional paid experiences such as exclusive resources, events, webinars and training. One account can create and participate in multiple independent communities.

## Delivery approach

1. **Free community foundation** — identity, profiles, community creation and management, discovery, membership and basic discussions.
2. **Optional monetisation** — premium offerings, one-off purchases, verified payment processing and entitlement management.
3. **Controlled testing and stabilisation** — moderation, administration, security, payment/access testing and pilot readiness.

The current implementation is progressing through Phase 1. Monetisation, payment providers, creator payouts and recurring billing are not represented as implemented features.

## Technical direction

Next.js App Router, TypeScript, Tailwind CSS, Supabase (PostgreSQL, Auth and Storage), Vercel, GitHub Actions, Vitest and Playwright. External services and production environments must be configured separately. Never commit secrets or service-role credentials.

## Visual identity

Xnet's visual direction is **clean, premium, vibrant and welcoming**. Its personality is confident, curious, progressive and human. The design system uses deep ink for clarity and contrast, vivid violet as the primary brand accent, and restrained lime, coral, mint and lilac accents to create energy without visual noise. See [the visual identity guide](docs/brand/visual-identity.md).

The brand should communicate the quality and ambition of a global product built by Globe Technologies Ltd. The company endorsement supports the product; it should not compete with the Xnet experience.

## Local development

Requirements: Node.js 22 or later and npm.
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000. Identity and profile features require Supabase configuration and the profile migration.

## Environment

See [`.env.example`](.env.example). Configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `NEXT_PUBLIC_SITE_URL`. Keep service-role credentials server-side only.

## Project structure

```
src/app/                 Next.js routes and global styles
src/lib/                 Shared libraries and infrastructure
supabase/migrations/     Reviewed SQL migrations
docs/architecture/       Architecture decisions and technical design
docs/brand/              Brand and visual identity guidance
```

## Scope boundaries

Direct messaging, live streaming, AI recommendations, jobs, advertising, native mobile apps, advanced course tooling and creator payout automation are outside the initial MVP scope.

## Status

X1 Foundation and the X2 Identity implementation are merged to `main`. The X2 identity migration, Supabase project configuration and live email/authentication flows still require environment-level validation. X2.5 Public Experience is being developed on a feature branch. No production deployment is claimed.
