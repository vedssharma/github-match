"use client";

import { useFormContext } from "@/context/FormContext";
import { TOOLS } from "@/lib/constants";
import TagInput from "./TagInput";

export default function StepTools() {
  const { state, dispatch } = useFormContext();

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold">Developer Tools</h2>
      <p className="mb-6 text-gray-500 dark:text-gray-400">
        What tools and platforms do you use regularly?
      </p>
      <TagInput
        options={TOOLS}
        selected={state.tools}
        onChange={(tools) => dispatch({ type: "SET_TOOLS", payload: tools })}
        allowCustom
        placeholder="Add another tool..."
      />
    </div>
  );
}
