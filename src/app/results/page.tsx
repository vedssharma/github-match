"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MatchedProject } from "@/lib/types";
import ProjectCard from "@/components/results/ProjectCard";
import ResultsSkeleton from "@/components/results/ResultsSkeleton";

export default function ResultsPage() {
  const router = useRouter();
  const [matches, setMatches] = useState<MatchedProject[] | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("github-match-results");
    if (!stored) {
      router.push("/");
      return;
    }
    setMatches(JSON.parse(stored));
  }, [router]);

  if (matches === null) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <ResultsSkeleton />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="mb-2 text-center text-3xl font-bold">Your Matches</h1>
      <p className="mb-10 text-center text-gray-500 dark:text-gray-400">
        Here are the top open source projects that match your profile.
      </p>

      {matches.length === 0 ? (
        <div className="text-center">
          <p className="text-gray-500">
            No matches found. Try adjusting your profile.
          </p>
          <button
            onClick={() => router.push("/")}
            className="mt-4 rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Start Over
          </button>
        </div>
      ) : (
        <>
          <div className="space-y-6">
            {matches.map((match, i) => (
              <ProjectCard key={match.repo.fullName} project={match} index={i} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <button
              onClick={() => {
                sessionStorage.removeItem("github-match-results");
                router.push("/");
              }}
              className="rounded-lg bg-gray-100 px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              Start Over
            </button>
          </div>
        </>
      )}
    </div>
  );
}
