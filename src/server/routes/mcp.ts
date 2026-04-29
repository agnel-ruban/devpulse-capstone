import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../middleware/auth";
import { fetchRepoSummary } from "../lib/githubMcp";

const querySchema = z.object({
  owner: z.string().min(1),
  repo: z.string().min(1)
});

export const mcpRouter = Router();

mcpRouter.get("/repo-summary", requireAuth, async (req, res) => {
  const parsed = querySchema.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const { owner, repo } = parsed.data;

  try {
    const summary = await fetchRepoSummary(owner, repo);
    return res.json({
      integration: "github-mcp",
      summary
    });
  } catch {
    return res.status(502).json({ error: "GitHub fetch failed" });
  }
});
