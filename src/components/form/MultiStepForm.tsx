"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useFormContext } from "@/context/FormContext";
import StepIndicator from "./StepIndicator";
import StepLanguages from "./StepLanguages";
import StepFrameworks from "./StepFrameworks";
import StepTools from "./StepTools";
import StepInterests from "./StepInterests";
import StepExperience from "./StepExperience";

const steps = [StepLanguages, StepFrameworks, StepTools, StepInterests, StepExperience];

export default function MultiStepForm() {
  const { state, dispatch } = useFormContext();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const CurrentStep = steps[state.currentStep];
  const isLastStep = state.currentStep === steps.length - 1;
  const isFirstStep = state.currentStep === 0;

  const canProceed = () => {
    if (state.currentStep === 0) return state.languages.length > 0;
    return true;
  };

  async function handleSubmit() {
    setIsSubmitting(true);
    setError(null);

    try {
      const { currentStep, ...profile } = state;
      void currentStep; // unused

      const res = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });

      const data = await res.json();

      if (data.error && data.matches.length === 0) {
        setError(data.error);
        setIsSubmitting(false);
        return;
      }

      sessionStorage.setItem("github-match-results", JSON.stringify(data.matches));
      router.push("/results");
    } catch {
      setError("Failed to connect to the server. Please try again.");
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      <StepIndicator currentStep={state.currentStep} />

      <div className="min-h-[400px] rounded-2xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={state.currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <CurrentStep />
          </motion.div>
        </AnimatePresence>

        {error && (
          <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950 dark:text-red-400">
            {error}
          </div>
        )}

        <div className="mt-8 flex justify-between">
          <button
            type="button"
            onClick={() => dispatch({ type: "PREV_STEP" })}
            className={`rounded-lg px-6 py-2.5 text-sm font-medium transition-all ${
              isFirstStep
                ? "invisible"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            }`}
          >
            Back
          </button>

          {isLastStep ? (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-indigo-700 disabled:opacity-50"
            >
              {isSubmitting ? "Finding matches..." : "Find My Matches"}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => dispatch({ type: "NEXT_STEP" })}
              disabled={!canProceed()}
              className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-indigo-700 disabled:opacity-50"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
