"use client";

import { motion } from "framer-motion";
import { MatchedProject } from "@/lib/types";
import MatchBadge from "./MatchBadge";

interface ProjectCardProps {
  project: MatchedProject;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const { repo, matchScore, matchReasons, goodFirstIssues } = project;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.15 }}
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <a
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl font-bold text-indigo-600 hover:underline"
          >
            {repo.fullName}
          </a>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            {repo.description}
          </p>
        </div>
        <MatchBadge score={matchScore} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
          {repo.language}
        </span>
        <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
          {repo.stars.toLocaleString()} stars
        </span>
        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
          {repo.openIssues} issues
        </span>
        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
          {repo.license}
        </span>
      </div>

      {repo.topics.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {repo.topics.slice(0, 8).map((topic) => (
            <span
              key={topic}
              className="rounded bg-indigo-50 px-2 py-0.5 text-xs text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400"
            >
              {topic}
            </span>
          ))}
        </div>
      )}

      {matchReasons.length > 0 && (
        <div className="mt-4">
          <h4 className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
            Why this matches you:
          </h4>
          <ul className="space-y-1">
            {matchReasons.map((reason, i) => (
              <li
                key={i}
                className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
              >
                <span className="text-green-500">&#10003;</span>
                {reason}
              </li>
            ))}
          </ul>
        </div>
      )}

      {goodFirstIssues.length > 0 && (
        <div className="mt-4">
          <h4 className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
            Good first issues:
          </h4>
          <ul className="space-y-1.5">
            {goodFirstIssues.map((issue) => (
              <li key={issue.id}>
                <a
                  href={issue.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  {issue.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
}
