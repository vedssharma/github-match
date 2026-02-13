"use client";

import { useFormContext } from "@/context/FormContext";
import { EXPERIENCE_LEVELS, CONTRIBUTION_TYPES } from "@/lib/constants";
import { UserProfile } from "@/lib/types";

export default function StepExperience() {
  const { state, dispatch } = useFormContext();

  function toggleContribution(type: string) {
    const current = state.contributionTypes;
    if (current.includes(type)) {
      dispatch({
        type: "SET_CONTRIBUTION_TYPES",
        payload: current.filter((t) => t !== type),
      });
    } else {
      dispatch({
        type: "SET_CONTRIBUTION_TYPES",
        payload: [...current, type],
      });
    }
  }

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold">Experience & Preferences</h2>
      <p className="mb-6 text-gray-500 dark:text-gray-400">
        Help us find the right difficulty level and contribution type for you.
      </p>

      <div className="mb-8">
        <h3 className="mb-3 text-lg font-semibold">Experience Level</h3>
        <div className="space-y-3">
          {EXPERIENCE_LEVELS.map((level) => (
            <label
              key={level.value}
              className={`flex cursor-pointer items-start gap-3 rounded-lg border-2 p-4 transition-all ${
                state.experienceLevel === level.value
                  ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950"
                  : "border-gray-200 hover:border-gray-300 dark:border-gray-700"
              }`}
            >
              <input
                type="radio"
                name="experience"
                value={level.value}
                checked={state.experienceLevel === level.value}
                onChange={() =>
                  dispatch({
                    type: "SET_EXPERIENCE_LEVEL",
                    payload: level.value as UserProfile["experienceLevel"],
                  })
                }
                className="mt-1 accent-indigo-600"
              />
              <div>
                <div className="font-medium">{level.label}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {level.description}
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-lg font-semibold">Contribution Types</h3>
        <div className="flex flex-wrap gap-2">
          {CONTRIBUTION_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => toggleContribution(type)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                state.contributionTypes.includes(type)
                  ? "bg-indigo-600 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
