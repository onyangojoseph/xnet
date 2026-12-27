# Xnet technical architecture

## Architectural style
Xnet starts as a modular monolith. One Next.js application owns the user experience and server-side application boundary. Domain modules remain separated in code without introducing distributed services prematurely.

## Application modules
- **Identity** — account lifecycle, authentication, profiles and account settings.
- **Communities** — creation, configuration, ownership, visibility and lifecycle.
- **Membership** — join requests, invitations, membership status and roles.
- **Discussion** — posts, comments and basic moderation.
- **Discovery** — category and keyword-based community browsing and search.
- **Administration** — platform-level reports, moderation and audit capabilities.
- **Monetisation (later phase)** — offerings, orders, payments, entitlements and subscriptions.

Phase 1 implements the free community foundation. Monetisation remains a later phase and must not be implied by the initial application shell.

## Data model direction
Initial relational entities: `profiles` (linked to Supabase Auth), `platform_roles`, `community_categories`, `communities`, `community_invitations`, `memberships`, `posts`, `comments`, `reports` and `audit_logs`.

Future monetisation entities: `offerings`, `orders`, `payments`, `entitlements` and, only if reliable recurring billing is supported, `subscriptions`. These are design placeholders, not deployed tables.

## Relationships and invariants
- A user may own multiple communities and join multiple communities.
- A community has one accountable owner and an independent membership set.
- Enforce at most one membership per user/community with a unique constraint on `(community_id, user_id)`.
- Membership roles and statuses must be explicit and enforced server-side.
- Community ownership and the owner's membership role must remain consistent.
- Private content must be authorised on the server, not merely hidden in the interface.
- Free membership and ordinary participation must never depend on buying a premium offering.

## Security boundaries
- Supabase Row Level Security is required for exposed tables.
- Validate input and authorise every mutation on the server.
- Never expose a Supabase service-role key to browser code.
- Private and premium files require protected Storage access.
- Record sensitive administrative and ownership actions in an audit trail.
- Payment access, when implemented, must follow trusted server-side confirmation and idempotent processing.

## Decisions left open
The foundation does not hardcode a payment provider, platform commission, creator payout arrangement, supported currencies, refund policy, ownership-transfer policy or recurring billing model. These require separate decisions before monetisation is launched.

## Deployment and configuration
The application is designed for Vercel deployment. Supabase project creation, environment secrets, production domains and provider credentials are configured outside source control and are not created by this foundation commit.
