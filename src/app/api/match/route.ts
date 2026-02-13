import { NextResponse } from "next/server";
import { UserProfile, MatchResponse } from "@/lib/types";
import { fetchCandidateRepos } from "@/lib/github";
import { scoreAndRank } from "@/lib/scorer";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as UserProfile;

    if (!body.languages || body.languages.length === 0) {
      return NextResponse.json(
        { matches: [], error: "At least one programming language is required." } satisfies MatchResponse,
        { status: 400 }
      );
    }

    const candidates = await fetchCandidateRepos(body);

    if (candidates.length === 0) {
      return NextResponse.json(
        {
          matches: [],
          error: "No matching projects found. Try broadening your selections.",
        } satisfies MatchResponse,
        { status: 200 }
      );
    }

    const matches = await scoreAndRank(candidates, body);

    return NextResponse.json({ matches } satisfies MatchResponse);
  } catch (error) {
    if (error instanceof Error && error.message === "RATE_LIMITED") {
      return NextResponse.json(
        {
          matches: [],
          error:
            "GitHub API rate limit exceeded. Try again in a few minutes, or add a GITHUB_TOKEN to increase the limit.",
        } satisfies MatchResponse,
        { status: 429 }
      );
    }

    console.error("Match API error:", error);
    return NextResponse.json(
      {
        matches: [],
        error: "An unexpected error occurred. Please try again.",
      } satisfies MatchResponse,
      { status: 500 }
    );
  }
}
