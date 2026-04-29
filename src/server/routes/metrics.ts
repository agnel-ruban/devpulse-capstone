import { Router } from "express";
import { prisma } from "../lib/prisma";
import { AuthRequest, requireAuth } from "../middleware/auth";

export const metricsRouter = Router();

metricsRouter.get("/:repoId", requireAuth, async (req: AuthRequest, res) => {
  const repoId = Number(req.params.repoId);
  if (Number.isNaN(repoId)) {
    return res.status(400).json({ error: "Invalid repo id" });
  }

  const repo = await prisma.repository.findFirst({
    where: { id: repoId, userId: req.userId }
  });

  if (!repo) {
    return res.status(404).json({ error: "Repository not found" });
  }

  const metrics = await prisma.metric.findMany({
    where: { repositoryId: repoId },
    orderBy: { date: "asc" }
  });

  return res.json(metrics);
});
