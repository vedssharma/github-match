"use client";

import { useFormContext } from "@/context/FormContext";
import { INTERESTS } from "@/lib/constants";
import TagInput from "./TagInput";

export default function StepInterests() {
  const { state, dispatch } = useFormContext();

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold">Topics & Interests</h2>
      <p className="mb-6 text-gray-500 dark:text-gray-400">
        What areas of software are you most interested in contributing to?
      </p>
      <TagInput
        options={INTERESTS}
        selected={state.interests}
        onChange={(ints) => dispatch({ type: "SET_INTERESTS", payload: ints })}
        allowCustom
        placeholder="Add another interest..."
      />
    </div>
  );
}
