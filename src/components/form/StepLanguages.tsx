"use client";

import { useFormContext } from "@/context/FormContext";
import { LANGUAGES } from "@/lib/constants";
import TagInput from "./TagInput";

export default function StepLanguages() {
  const { state, dispatch } = useFormContext();

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold">Programming Languages</h2>
      <p className="mb-6 text-gray-500 dark:text-gray-400">
        Select the languages you know. Order matters — put your strongest first.
      </p>
      <TagInput
        options={LANGUAGES}
        selected={state.languages}
        onChange={(langs) => dispatch({ type: "SET_LANGUAGES", payload: langs })}
        allowCustom
        placeholder="Add another language..."
      />
    </div>
  );
}
