"use client";

import React, { createContext, useContext, useReducer, ReactNode } from "react";
import { UserProfile } from "@/lib/types";

interface FormState extends UserProfile {
  currentStep: number;
}

type FormAction =
  | { type: "SET_LANGUAGES"; payload: string[] }
  | { type: "SET_FRAMEWORKS"; payload: string[] }
  | { type: "SET_TOOLS"; payload: string[] }
  | { type: "SET_INTERESTS"; payload: string[] }
  | { type: "SET_EXPERIENCE_LEVEL"; payload: UserProfile["experienceLevel"] }
  | { type: "SET_CONTRIBUTION_TYPES"; payload: string[] }
  | { type: "NEXT_STEP" }
  | { type: "PREV_STEP" }
  | { type: "RESET" };

const initialState: FormState = {
  currentStep: 0,
  languages: [],
  frameworks: [],
  tools: [],
  interests: [],
  experienceLevel: "beginner",
  contributionTypes: [],
};

function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case "SET_LANGUAGES":
      return { ...state, languages: action.payload };
    case "SET_FRAMEWORKS":
      return { ...state, frameworks: action.payload };
    case "SET_TOOLS":
      return { ...state, tools: action.payload };
    case "SET_INTERESTS":
      return { ...state, interests: action.payload };
    case "SET_EXPERIENCE_LEVEL":
      return { ...state, experienceLevel: action.payload };
    case "SET_CONTRIBUTION_TYPES":
      return { ...state, contributionTypes: action.payload };
    case "NEXT_STEP":
      return { ...state, currentStep: Math.min(state.currentStep + 1, 4) };
    case "PREV_STEP":
      return { ...state, currentStep: Math.max(state.currentStep - 1, 0) };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

const FormContext = createContext<{
  state: FormState;
  dispatch: React.Dispatch<FormAction>;
} | null>(null);

export function FormProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(formReducer, initialState);
  return (
    <FormContext.Provider value={{ state, dispatch }}>
      {children}
    </FormContext.Provider>
  );
}

export function useFormContext() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useFormContext must be used within a FormProvider");
  }
  return context;
}
