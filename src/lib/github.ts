import { GITHUB_API_BASE } from "./constants";
import { GitHubIssue, GitHubRepo, UserProfile } from "./types";

function getHeaders(): HeadersInit {
  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

function sixMonthsAgo(): string {
  const d = new Date();
  d.setMonth(d.getMonth() - 6);
  return d.toISOString().split("T")[0];
}

function buildSearchQueries(profile: UserProfile): string[] {
  const queries: string[] = [];
  const dateCutoff = sixMonthsAgo();

  // 1. Per-language queries (top 2 languages)
  for (const lang of profile.languages.slice(0, 2)) {
    queries.push(
      `language:${lang} good-first-issues:>2 help-wanted-issues:>0 stars:>50 pushed:>${dateCutoff}`
    );
  }

  // 2. Topic-based query using interests
  if (profile.interests.length > 0 && profile.languages.length > 0) {
    const topicParts = profile.interests
      .slice(0, 2)
      .map((i) => `topic:${i.toLowerCase().replace(/\s+/g, "-")}`)
      .join(" ");
    queries.push(
      `${topicParts} language:${profile.languages[0]} good-first-issues:>1 stars:>20 pushed:>${dateCutoff}`
    );
  }

  // 3. Framework-specific queries (top 2 frameworks)
  for (const fw of profile.frameworks.slice(0, 2)) {
    const fwSlug = fw.toLowerCase().replace(/\s+/g, "-").replace(/\./g, "");
    queries.push(
      `${fwSlug} in:name,description,topics language:${profile.languages[0]} stars:>30 pushed:>${dateCutoff}`
    );
  }

  return queries.slice(0, 5);
}

async function searchRepos(query: string): Promise<GitHubRepo[]> {
  const url = `${GITHUB_API_BASE}/search/repositories?q=${encodeURIComponent(query)}&sort=help-wanted-issues&order=desc&per_page=10`;

  const res = await fetch(url, {
    headers: getHeaders(),
    next: { revalidate: 300 },
  });

  if (res.status === 403 || res.status === 429) {
    throw new Error("RATE_LIMITED");
  }

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status}`);
  }

  const data = await res.json();
  return (data.items || []) as GitHubRepo[];
}

export async function fetchCandidateRepos(
  profile: UserProfile
): Promise<GitHubRepo[]> {
  const queries = buildSearchQueries(profile);

  const results = await Promise.allSettled(queries.map(searchRepos));

  const repos = new Map<number, GitHubRepo>();

  for (const result of results) {
    if (result.status === "fulfilled") {
      for (const repo of result.value) {
        if (!repo.archived && !repo.disabled && !repo.fork) {
          repos.set(repo.id, repo);
        }
      }
    }
  }

  // If we got no results and had multiple filters, fallback to just primary language
  if (repos.size === 0 && profile.languages.length > 0) {
    const fallbackQuery = `language:${profile.languages[0]} good-first-issues:>2 stars:>50 pushed:>${sixMonthsAgo()}`;
    try {
      const fallbackResults = await searchRepos(fallbackQuery);
      for (const repo of fallbackResults) {
        if (!repo.archived && !repo.disabled && !repo.fork) {
          repos.set(repo.id, repo);
        }
      }
    } catch {
      // ignore fallback errors
    }
  }

  // Check if all results were rate limited
  const allRateLimited = results.every(
    (r) => r.status === "rejected" && r.reason?.message === "RATE_LIMITED"
  );
  if (allRateLimited && repos.size === 0) {
    throw new Error("RATE_LIMITED");
  }

  return Array.from(repos.values());
}

export async function fetchGoodFirstIssues(
  repoFullName: string
): Promise<GitHubIssue[]> {
  const query = `repo:${repoFullName} label:"good first issue" state:open`;
  const url = `${GITHUB_API_BASE}/search/issues?q=${encodeURIComponent(query)}&sort=created&order=desc&per_page=5`;

  const res = await fetch(url, {
    headers: getHeaders(),
    next: { revalidate: 300 },
  });

  if (!res.ok) return [];

  const data = await res.json();
  return (data.items || []).slice(0, 5) as GitHubIssue[];
}
