import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { app } from "../src/server/app";
import { prisma } from "../src/server/lib/prisma";

async function createUserAndToken() {
  const email = `user-${Date.now()}@devpulse.app`;
  const register = await request(app).post("/api/auth/register").send({
    name: "Test User",
    email,
    password: "Password@123"
  });
  expect(register.status).toBe(201);

  const login = await request(app).post("/api/auth/login").send({
    email,
    password: "Password@123"
  });
  expect(login.status).toBe(200);
  return { token: login.body.token as string, userId: login.body.user.id as number };
}

describe("DevPulse API", () => {
  beforeEach(async () => {
    await prisma.metric.deleteMany();
    await prisma.repository.deleteMany();
    await prisma.session.deleteMany();
    await prisma.user.deleteMany();
  });

  it("returns health status", async () => {
    const response = await request(app).get("/health");
    expect(response.status).toBe(200);
    expect(response.body.status).toBe("ok");
  });

  it("blocks protected route without token", async () => {
    const response = await request(app).get("/api/repos");
    expect(response.status).toBe(401);
  });

  it("rejects invalid auth header token", async () => {
    const response = await request(app)
      .get("/api/repos")
      .set("Authorization", "Bearer invalid-token");
    expect(response.status).toBe(401);
  });

  it("registers and logs in a user", async () => {
    const email = `auth-${Date.now()}@devpulse.app`;
    const register = await request(app).post("/api/auth/register").send({
      name: "Agnel",
      email,
      password: "Password@123"
    });
    expect(register.status).toBe(201);

    const login = await request(app).post("/api/auth/login").send({
      email,
      password: "Password@123"
    });
    expect(login.status).toBe(200);
    expect(login.body.token).toBeTypeOf("string");
  });

  it("rejects duplicate registration", async () => {
    const email = `dup-${Date.now()}@devpulse.app`;
    await request(app).post("/api/auth/register").send({
      name: "Dup User",
      email,
      password: "Password@123"
    });

    const duplicate = await request(app).post("/api/auth/register").send({
      name: "Dup User 2",
      email,
      password: "Password@123"
    });
    expect(duplicate.status).toBe(400);
  });

  it("rejects invalid login password", async () => {
    const email = `login-${Date.now()}@devpulse.app`;
    await request(app).post("/api/auth/register").send({
      name: "Login User",
      email,
      password: "Password@123"
    });

    const login = await request(app).post("/api/auth/login").send({
      email,
      password: "WrongPass@123"
    });
    expect(login.status).toBe(401);
  });

  it("connects repo and lists repos", async () => {
    const { token } = await createUserAndToken();

    const connect = await request(app)
      .post("/api/repos/connect")
      .set("Authorization", `Bearer ${token}`)
      .send({
        owner: "agnel-ruban",
        name: "devpulse-capstone",
        githubRepoId: "repo-1"
      });
    expect(connect.status).toBe(201);

    const list = await request(app)
      .get("/api/repos")
      .set("Authorization", `Bearer ${token}`);
    expect(list.status).toBe(200);
    expect(list.body.length).toBe(1);
  });

  it("returns 400 for invalid connect repo payload", async () => {
    const { token } = await createUserAndToken();
    const response = await request(app)
      .post("/api/repos/connect")
      .set("Authorization", `Bearer ${token}`)
      .send({ owner: "", name: "", githubRepoId: "" });
    expect(response.status).toBe(400);
  });

  it("returns metrics for repo owned by user", async () => {
    const { token, userId } = await createUserAndToken();
    const repo = await prisma.repository.create({
      data: {
        userId,
        owner: "agnel-ruban",
        name: "devpulse-capstone",
        githubRepoId: "repo-2"
      }
    });

    await prisma.metric.createMany({
      data: [
        { repositoryId: repo.id, date: new Date("2026-04-20"), commits: 2, pullRequests: 1, openedIssues: 1 },
        { repositoryId: repo.id, date: new Date("2026-04-21"), commits: 4, pullRequests: 2, openedIssues: 0 }
      ]
    });

    const response = await request(app)
      .get(`/api/metrics/${repo.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(200);
    expect(response.body.length).toBe(2);
  });

  it("returns 400 for invalid metrics repo id", async () => {
    const { token } = await createUserAndToken();
    const response = await request(app)
      .get("/api/metrics/not-a-number")
      .set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(400);
  });

  it("returns 404 for unknown metrics repo id", async () => {
    const { token } = await createUserAndToken();
    const response = await request(app)
      .get("/api/metrics/9999")
      .set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(404);
  });

  it("returns dashboard aggregates", async () => {
    const { token, userId } = await createUserAndToken();
    const repo = await prisma.repository.create({
      data: {
        userId,
        owner: "agnel-ruban",
        name: "devpulse-capstone",
        githubRepoId: "repo-3"
      }
    });
    await prisma.metric.create({
      data: {
        repositoryId: repo.id,
        date: new Date("2026-04-22"),
        commits: 7,
        pullRequests: 3,
        openedIssues: 2
      }
    });

    const response = await request(app)
      .get("/api/dashboard")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.repositories.length).toBe(1);
    expect(response.body.repositories[0].commits).toBe(7);
  });

  it("returns MCP repo summary with mock data", async () => {
    const { token } = await createUserAndToken();
    const response = await request(app)
      .get("/api/mcp/repo-summary?owner=agnel-ruban&repo=devpulse-capstone")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.integration).toBe("github-mcp");
    expect(response.body.summary.fullName).toBe("agnel-ruban/devpulse-capstone");
  });

  it("returns 400 for invalid MCP query", async () => {
    const { token } = await createUserAndToken();
    const response = await request(app)
      .get("/api/mcp/repo-summary?owner=&repo=")
      .set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(400);
  });
});
