# DevPulse Capstone Specification

## 1. Requirements

### User Stories
- As a user, I can register and log in securely.
- As an authenticated user, I can connect GitHub repositories.
- As a user, I can view dashboard metrics (commit count, PR count, activity trend).
- As a user, I can filter analytics by date range.
- As a user, I can see recent activity in a feed.

### Acceptance Criteria
- At least 5 REST API endpoints implemented.
- At least 3 related database tables.
- At least 5 frontend components.
- Protected endpoints require valid JWT.
- Dashboard renders repository metrics and activity data.

## 2. Technical Design

### Data Model (minimum 4 tables)
- User(id, name, email, passwordHash, createdAt)
- Repository(id, userId, owner, name, githubRepoId, createdAt)
- Metric(id, repositoryId, date, commits, pullRequests, openedIssues)
- Session(id, userId, token, expiresAt)

Relationships:
- User 1..N Repository
- Repository 1..N Metric
- User 1..N Session

### API Contracts
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/repos`
- POST `/api/repos/connect`
- GET `/api/metrics/:repoId`
- GET `/api/dashboard`

Common response patterns:
- 200 success with JSON payload
- 400 validation errors
- 401 unauthorized
- 403 forbidden
- 404 not found
- 500 internal error

### Frontend Component Tree
- AppLayout
- AuthForm (login/register)
- RepoSelector
- TimeRangeFilter
- MetricsCards
- ActivityChart
- ActivityFeed

## 3. Implementation Plan

### Phase A - Setup and Spec
- Initialize project and directory structure
- Add CLAUDE.md and this SPEC
- Configure TypeScript, lint/test baseline

### Phase B - Database Layer
- Implement Prisma schema and relations
- Run migration and add seed data

### Phase C - API Layer
- Build auth routes with validation
- Build repo/metrics/dashboard endpoints
- Add middleware for auth and error handling
- Add integration tests

### Phase D - Frontend Layer
- Build dashboard components and pages
- Integrate API calls and loading/error states
- Add protected routes

### Phase E - Production Readiness
- Configure CI/CD workflow
- Run security audit and fix findings
- Add docs (`README.md`, `docs/API.md`, `docs/SECURITY-AUDIT.md`)
- Reach 80%+ coverage

## 4. Scope Boundaries
Not included in this capstone:
- Full GitHub OAuth app flow
- Real-time streaming analytics
- Enterprise RBAC and billing
- Multi-region deployment architecture

## 5. Success Criteria
Project is complete when:
- Rubric minimums are met (API, DB, components, tests, CI/CD, security, MCP).
- All tests pass and coverage is >= 80%.
- Security audit document exists with findings and fixes.
- CI workflow runs test/build/security checks.
- Repository has clean layer-by-layer commit history.

## Rubric Cross-Check
- 5+ API endpoints -> Technical Design / API Contracts
- 3+ related tables -> Data Model
- 5+ frontend components -> Frontend Component Tree
- 80%+ tests -> Testing strategy + Success Criteria
- CI/CD pipeline -> Implementation Plan Phase E
- Security audit -> Implementation Plan Phase E
- MCP integration -> CLAUDE.md MCP Plan
- Documentation -> Phase E docs deliverables
