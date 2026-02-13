export interface UserProfile {
  languages: string[];
  frameworks: string[];
  tools: string[];
  interests: string[];
  experienceLevel: "beginner" | "intermediate" | "advanced";
  contributionTypes: string[];
}

export interface GitHubRepo {
  id: number;
  full_name: string;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  open_issues_count: number;
  topics: string[];
  license: { spdx_id: string; name: string } | null;
  pushed_at: string;
  archived: boolean;
  disabled: boolean;
  fork: boolean;
  owner: {
    login: string;
    avatar_url: string;
  };
}

export interface GitHubIssue {
  id: number;
  title: string;
  html_url: string;
  labels: { name: string; color: string }[];
  created_at: string;
}

export interface MatchedProject {
  repo: {
    fullName: string;
    name: string;
    url: string;
    description: string;
    language: string;
    stars: number;
    openIssues: number;
    topics: string[];
    license: string;
    pushedAt: string;
    ownerAvatar: string;
  };
  matchScore: number;
  matchReasons: string[];
  goodFirstIssues: GitHubIssue[];
}

export interface MatchResponse {
  matches: MatchedProject[];
  error?: string;
}
