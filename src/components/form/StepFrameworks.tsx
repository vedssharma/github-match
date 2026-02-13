"use client";

import { useFormContext } from "@/context/FormContext";
import { FRAMEWORKS } from "@/lib/constants";
import TagInput from "./TagInput";

export default function StepFrameworks() {
  const { state, dispatch } = useFormContext();

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold">Frameworks & Libraries</h2>
      <p className="mb-6 text-gray-500 dark:text-gray-400">
        Pick the frameworks and libraries you&apos;re comfortable with.
      </p>
      <TagInput
        options={FRAMEWORKS}
        selected={state.frameworks}
        onChange={(fws) => dispatch({ type: "SET_FRAMEWORKS", payload: fws })}
        allowCustom
        placeholder="Add another framework..."
      />
    </div>
  );
}
