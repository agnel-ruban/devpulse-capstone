# CLAUDE.md

## Project
DevPulse Capstone - Developer Analytics Dashboard

## Stack
- Frontend: React + TypeScript
- Backend: Node.js + Express + TypeScript
- Database: PostgreSQL + Prisma
- Validation: Zod
- Testing: Vitest + Supertest
- Charts: Recharts
- Auth: JWT + bcrypt

## Core Features
- Connect GitHub repositories
- Show commit frequency and PR metrics
- Team activity dashboard
- Time-range filtering
- User authentication and protected routes

## Architecture Overview
- `src/server`: API routes, middleware, services
- `src/client`: React UI and dashboard components
- `prisma`: schema, migrations, seed
- `tests`: API and unit tests
- `docs`: SPEC, API, SECURITY-AUDIT

## Coding Conventions
- TypeScript strict mode
- Small focused modules
- Input validation at all API boundaries
- Consistent error responses (400/401/403/404/500)
- No secrets in code; use `.env`

## Testing Strategy
- TDD for API routes and services
- Unit tests for utilities and data transforms
- Integration tests for auth and endpoint flows
- Coverage target: 80% or higher

## Scope Boundaries (Not Included)
- Real-time websocket streaming
- OAuth provider login
- Multi-tenant org billing
- Advanced ML analytics

## MCP Plan
- Configure at least one MCP server (GitHub)
- Use MCP for fetching repo/PR metadata in one real feature
