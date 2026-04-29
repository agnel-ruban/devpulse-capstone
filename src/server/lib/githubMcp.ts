interface RepoSummary {
  fullName: string;
  stars: number;
  forks: number;
  openIssues: number;
  source: "github-api" | "mock";
}

export async function fetchRepoSummary(owner: string, repo: string): Promise<RepoSummary> {
  const token = process.env.GITHUB_PERSONAL_ACCESS_TOKEN;

  if (!token) {
    return {
      fullName: `${owner}/${repo}`,
      stars: 0,
      forks: 0,
      openIssues: 0,
      source: "mock"
    };
  }

  const response = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json"
    }
  });

  if (!response.ok) {
    throw new Error("Unable to fetch repository data from GitHub");
  }

  const data = (await response.json()) as {
    full_name: string;
    stargazers_count: number;
    forks_count: number;
    open_issues_count: number;
  };

  return {
    fullName: data.full_name,
    stars: data.stargazers_count,
    forks: data.forks_count,
    openIssues: data.open_issues_count,
    source: "github-api"
  };
}
