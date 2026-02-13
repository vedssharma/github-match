"use client";

const STEP_LABELS = ["Languages", "Frameworks", "Tools", "Interests", "Experience"];

interface StepIndicatorProps {
  currentStep: number;
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {STEP_LABELS.map((label, i) => (
          <div key={label} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold transition-all ${
                  i <= currentStep
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-200 text-gray-500 dark:bg-gray-700 dark:text-gray-400"
                }`}
              >
                {i + 1}
              </div>
              <span className="mt-1 hidden text-xs sm:block">{label}</span>
            </div>
            {i < STEP_LABELS.length - 1 && (
              <div
                className={`mx-2 h-0.5 flex-1 transition-all ${
                  i < currentStep
                    ? "bg-indigo-600"
                    : "bg-gray-200 dark:bg-gray-700"
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
