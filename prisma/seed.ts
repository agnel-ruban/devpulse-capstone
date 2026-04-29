import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Password@123", 10);

  const user = await prisma.user.upsert({
    where: { email: "demo@devpulse.app" },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@devpulse.app",
      passwordHash
    }
  });

  const repo = await prisma.repository.create({
    data: {
      userId: user.id,
      owner: "agnel-ruban",
      name: "devpulse-capstone",
      githubRepoId: "demo-repo-1"
    }
  });

  await prisma.metric.createMany({
    data: [
      { repositoryId: repo.id, date: new Date("2026-04-20"), commits: 5, pullRequests: 1, openedIssues: 2 },
      { repositoryId: repo.id, date: new Date("2026-04-21"), commits: 3, pullRequests: 2, openedIssues: 1 },
      { repositoryId: repo.id, date: new Date("2026-04-22"), commits: 8, pullRequests: 3, openedIssues: 0 }
    ]
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
