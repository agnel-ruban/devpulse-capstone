# Security Audit Report

## Scope
- API route validation
- Authentication and authorization
- Secrets handling
- Dependency checks

## Findings and Fixes

1. **Missing auth checks on protected routes**
   - Severity: High
   - Fix: Added `requireAuth` middleware on `/api/repos`, `/api/metrics/:repoId`, and `/api/dashboard`.

2. **Weak request validation**
   - Severity: Medium
   - Fix: Added `zod` validation for register, login, and repo connect inputs.

3. **Password storage risk**
   - Severity: High
   - Fix: Added bcrypt hashing in auth register flow before storing credentials.

4. **Session/token traceability missing**
   - Severity: Medium
   - Fix: Added `Session` table and persisted active login tokens with expiry.

5. **No brute-force protection on auth routes**
   - Severity: Medium
   - Fix: Added `express-rate-limit` on `/api/auth/*` with 15-minute window and request cap.

6. **Missing security headers**
   - Severity: Medium
   - Fix: Added `helmet` middleware for baseline security headers.

## Remaining Recommendations
- Use stronger JWT secret management in production secret vault.
- Add refresh token rotation and revoke flow.
