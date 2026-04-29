import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { authRouter } from "./routes/auth";
import { reposRouter } from "./routes/repos";
import { metricsRouter } from "./routes/metrics";
import { dashboardRouter } from "./routes/dashboard";
import { mcpRouter } from "./routes/mcp";

export const app = express();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
  standardHeaders: true,
  legacyHeaders: false
});

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authLimiter, authRouter);
app.use("/api/repos", reposRouter);
app.use("/api/metrics", metricsRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/mcp", mcpRouter);

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});
