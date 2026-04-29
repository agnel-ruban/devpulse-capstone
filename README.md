# DevPulse Capstone

DevPulse is a full-stack developer analytics dashboard. It provides repository-level commit and pull request metrics with a simple activity view, plus an MCP-backed GitHub summary endpoint.

## Quick Start

1. Install dependencies:
   - `npm install`
2. Create env file:
   - `cp .env.example .env`
3. Prepare database:
   - `npm run prisma:generate`
   - `npm run prisma:push`
   - `npm run prisma:seed`
4. Run API server:
   - `npm run dev`
5. Run frontend:
   - `npm run client:dev`

## Project Structure

- `src/server`: Express API (auth, repos, metrics, dashboard)
- `client`: React frontend components and dashboard UI
- `prisma`: schema and seed scripts
- `tests`: API tests (Vitest + Supertest)
- `docs`: spec, API docs, security audit

## Scripts

- `npm run dev` - run backend in development
- `npm run client:dev` - run frontend in development
- `npm run test` - run tests with coverage
- `npm run build` - build backend
- `npm run client:build` - build frontend

## Coverage

- Current backend test coverage is 80%+ (`npm test`).
