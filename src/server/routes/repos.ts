import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { AuthRequest, requireAuth } from "../middleware/auth";

const connectRepoSchema = z.object({
  owner: z.string().min(1),
  name: z.string().min(1),
  githubRepoId: z.string().min(1)
});

export const reposRouter = Router();

reposRouter.get("/", requireAuth, async (req: AuthRequest, res) => {
  const repos = await prisma.repository.findMany({
    where: { userId: req.userId },
    orderBy: { createdAt: "desc" }
  });
  return res.json(repos);
});

reposRouter.post("/connect", requireAuth, async (req: AuthRequest, res) => {
  const parsed = connectRepoSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const repo = await prisma.repository.create({
    data: {
      userId: req.userId!,
      ...parsed.data
    }
  });

  return res.status(201).json(repo);
});
