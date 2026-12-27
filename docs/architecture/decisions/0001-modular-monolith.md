# ADR 0001: Start with a modular monolith

- **Status:** Accepted for MVP implementation
- **Date:** 2026-12-27

## Context
The Xnet MVP needs identity, communities, memberships, discovery and discussions, with optional monetisation planned for a later phase. The product and operational model are not mature enough to justify distributed services.

## Decision
Build one Next.js application with clear domain boundaries and a relational Supabase/PostgreSQL data layer. Organise domain logic by responsibility and enforce access rules at the server and database layers.

## Consequences
- One application is simpler to develop, test, deploy and operate.
- Domain boundaries make future extraction possible if scale or team structure justifies it.
- Database constraints and Row Level Security remain central to data integrity and access control.
- Avoid introducing microservices, queues or event infrastructure before a demonstrated need.
