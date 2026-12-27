# Xnet

Xnet is a community platform where anyone can create, discover and join communities, participate for free, and access optional premium experiences.

## Product principle

Free community participation is the foundation of Xnet. Payment is never a prerequisite for ordinary membership, community discussions or other designated free participation. Community owners may offer optional paid experiences such as exclusive resources, events, webinars and training.

One account can create and participate in multiple independent communities.

## Delivery approach

The MVP is being delivered in three phases:

1. **Free community foundation** — identity, profiles, community creation and management, discovery, membership and basic discussions.
2. **Optional monetisation** — premium offerings, one-off purchases, verified payment processing and entitlement management.
3. **Controlled testing and stabilisation** — moderation, administration, security, payment/access testing and pilot readiness.

The current implementation starts with Phase 1. Monetisation, payment providers, creator payouts and recurring billing are not represented as implemented features.

## Proposed technical direction

The initial technical architecture uses a modular monolith:

- Next.js App Router and TypeScript
- Tailwind CSS
- Supabase (PostgreSQL, Auth and Storage)
- Vercel hosting
- GitHub Actions for continuous integration
- Vitest and Playwright for testing

These are the selected implementation direction for the project; external services and production environments must be configured separately. Never commit secrets or service-role credentials.

## Local development

Requirements: Node.js 22 or later and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The initial shell can run without Supabase credentials. Features that require Supabase will be enabled as the environment and integration are configured.

## Environment variables

See [`.env.example`](.env.example). Use the public project URL and publishable/anon key in the browser-safe configuration. Keep any Supabase service-role key server-side only and out of source control.

## Project structure

```
src/
  app/                 Next.js routes and global styles
  components/          Shared interface components
  lib/                 Shared libraries and infrastructure
docs/
  architecture/        Architecture decisions and technical design
```

## Scope boundaries

The first milestone focuses on the functioning free community platform. Direct messaging, live streaming, AI recommendations, jobs, advertising, native mobile apps, advanced course tooling and creator payout automation are outside the initial MVP scope.

## Status

X1 Foundation is in progress. This repository is the implementation source of truth; documented plans and proposed integrations should not be mistaken for completed or production-ready functionality.
