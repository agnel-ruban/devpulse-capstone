# DevPulse API Documentation

## Health

### `GET /health`
- Response: `{ "status": "ok" }`

## Auth

### `POST /api/auth/register`
Request body:
```json
{
  "name": "Agnel Ruban",
  "email": "agnel@example.com",
  "password": "Password@123"
}
```

### `POST /api/auth/login`
Request body:
```json
{
  "email": "agnel@example.com",
  "password": "Password@123"
}
```
Response:
```json
{
  "token": "jwt",
  "user": { "id": 1, "name": "Agnel Ruban", "email": "agnel@example.com" }
}
```

## Repositories

### `GET /api/repos`
- Auth: Bearer token required
- Returns current user's connected repositories.

### `POST /api/repos/connect`
- Auth: Bearer token required
Request body:
```json
{
  "owner": "agnel-ruban",
  "name": "devpulse-capstone",
  "githubRepoId": "123456"
}
```

## Metrics

### `GET /api/metrics/:repoId`
- Auth: Bearer token required
- Returns per-day metrics for a repository.

## Dashboard

### `GET /api/dashboard`
- Auth: Bearer token required
- Returns aggregate repository totals.

## MCP Integration

### `GET /api/mcp/repo-summary?owner=<owner>&repo=<repo>`
- Auth: Bearer token required
- Uses configured GitHub token (`GITHUB_PERSONAL_ACCESS_TOKEN`) to fetch repo summary.
- Falls back to mock summary data if token is not configured.

Response shape:
```json
{
  "integration": "github-mcp",
  "summary": {
    "fullName": "agnel-ruban/devpulse-capstone",
    "stars": 0,
    "forks": 0,
    "openIssues": 0,
    "source": "mock"
  }
}
```
