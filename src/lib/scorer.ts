import { GitHubRepo, MatchedProject, UserProfile } from "./types";
import { fetchGoodFirstIssues } from "./github";

interface ScoreResult {
  score: number;
  reasons: string[];
}

function scoreLanguage(repo: GitHubRepo, profile: UserProfile): { points: number; reason: string | null } {
  const repoLang = repo.language?.toLowerCase();
  if (!repoLang) return { points: 0, reason: null };

  const idx = profile.languages.findIndex(
    (l) => l.toLowerCase() === repoLang
  );

  if (idx === 0) return { points: 25, reason: `Primary language match: ${repo.language}` };
  if (idx === 1) return { points: 20, reason: `Secondary language match: ${repo.language}` };
  if (idx >= 2) return { points: 15, reason: `Language match: ${repo.language}` };
  return { points: 0, reason: null };
}

function scoreTopics(repo: GitHubRepo, profile: UserProfile): { points: number; reason: string | null } {
  const repoTopics = repo.topics.map((t) => t.toLowerCase());
  const interests = profile.interests.map((i) =>
    i.toLowerCase().replace(/\s+/g, "-")
  );

  const matches: string[] = [];
  for (const interest of interests) {
    if (repoTopics.some((t) => t.includes(interest) || interest.includes(t))) {
      matches.push(interest);
    }
  }

  const points = Math.min(matches.length * 10, 25);
  const reason = matches.length > 0 ? `Matches your interests: ${matches.join(", ")}` : null;
  return { points, reason };
}

function scoreFrameworks(repo: GitHubRepo, profile: UserProfile): { points: number; reason: string | null } {
  const searchText = [
    repo.name,
    repo.description || "",
    ...repo.topics,
  ]
    .join(" ")
    .toLowerCase();

  const matched: string[] = [];
  for (const fw of profile.frameworks) {
    const fwLower = fw.toLowerCase().replace(/\./g, "");
    if (searchText.includes(fwLower)) {
      matched.push(fw);
    }
  }

  if (matched.length === 0) return { points: 0, reason: null };
  const points = Math.min(matched.length * 10, 20);
  return { points, reason: `Uses ${matched.join(", ")}` };
}

function scoreExperience(repo: GitHubRepo, profile: UserProfile): { points: number; reason: string | null } {
  const stars = repo.stargazers_count;

  switch (profile.experienceLevel) {
    case "beginner":
      if (stars < 1000) return { points: 15, reason: "Small, approachable project" };
      if (stars < 5000) return { points: 10, reason: "Moderately-sized project" };
      return { points: 5, reason: null };
    case "intermediate":
      if (stars >= 500 && stars <= 10000) return { points: 15, reason: "Well-established project" };
      if (stars < 500) return { points: 10, reason: null };
      return { points: 8, reason: null };
    case "advanced":
      if (stars > 5000) return { points: 15, reason: "Major open source project" };
      if (stars > 1000) return { points: 10, reason: null };
      return { points: 5, reason: null };
  }
}

function scoreActivity(repo: GitHubRepo): { points: number; reason: string | null } {
  const daysSincePush = Math.floor(
    (Date.now() - new Date(repo.pushed_at).getTime()) / (1000 * 60 * 60 * 24)
  );

  if (daysSincePush < 7) return { points: 10, reason: "Very actively maintained" };
  if (daysSincePush < 30) return { points: 7, reason: "Recently active" };
  if (daysSincePush < 90) return { points: 4, reason: null };
  return { points: 0, reason: null };
}

function scoreIssues(repo: GitHubRepo): { points: number; reason: string | null } {
  const issues = repo.open_issues_count;
  if (issues > 50) return { points: 5, reason: "Many open issues to contribute to" };
  if (issues > 20) return { points: 3, reason: null };
  return { points: 1, reason: null };
}

function scoreRepo(repo: GitHubRepo, profile: UserProfile): ScoreResult {
  const factors = [
    scoreLanguage(repo, profile),
    scoreTopics(repo, profile),
    scoreFrameworks(repo, profile),
    scoreExperience(repo, profile),
    scoreActivity(repo),
    scoreIssues(repo),
  ];

  const score = factors.reduce((sum, f) => sum + f.points, 0);
  const reasons = factors.map((f) => f.reason).filter((r): r is string => r !== null);

  return { score, reasons };
}

export async function scoreAndRank(
  repos: GitHubRepo[],
  profile: UserProfile
): Promise<MatchedProject[]> {
  const scored = repos.map((repo) => ({
    repo,
    ...scoreRepo(repo, profile),
  }));

  scored.sort((a, b) => b.score - a.score);

  const top3 = scored.slice(0, 3);

  const matches = await Promise.all(
    top3.map(async ({ repo, score, reasons }) => {
      const goodFirstIssues = await fetchGoodFirstIssues(repo.full_name);

      return {
        repo: {
          fullName: repo.full_name,
          name: repo.name,
          url: repo.html_url,
          description: repo.description || "No description available",
          language: repo.language || "Unknown",
          stars: repo.stargazers_count,
          openIssues: repo.open_issues_count,
          topics: repo.topics,
          license: repo.license?.spdx_id || "No license",
          pushedAt: repo.pushed_at,
          ownerAvatar: repo.owner.avatar_url,
        },
        matchScore: Math.min(score, 100),
        matchReasons: reasons,
        goodFirstIssues,
      } satisfies MatchedProject;
    })
  );

  return matches;
}
