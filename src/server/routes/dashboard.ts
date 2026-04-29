import { Router } from "express";
import { prisma } from "../lib/prisma";
import { AuthRequest, requireAuth } from "../middleware/auth";

export const dashboardRouter = Router();

dashboardRouter.get("/", requireAuth, async (req: AuthRequest, res) => {
  const repositories = await prisma.repository.findMany({
    where: { userId: req.userId },
    include: { metrics: true }
  });

  const dashboard = repositories.map((repo) => {
    const totals = repo.metrics.reduce(
      (acc, metric) => {
        acc.commits += metric.commits;
        acc.pullRequests += metric.pullRequests;
        acc.openedIssues += metric.openedIssues;
        return acc;
      },
      { commits: 0, pullRequests: 0, openedIssues: 0 }
    );

    return {
      repoId: repo.id,
      name: `${repo.owner}/${repo.name}`,
      ...totals
    };
  });

  return res.json({ repositories: dashboard });
});
