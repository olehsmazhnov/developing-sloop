import type { OnboardingState, StepNumber, WishId } from "./types";

export const STEP = {
  wish: 1,
  weight: 2,
  progress: 3,
} as const satisfies Record<string, StepNumber>;

export const STEP_NUMBERS = [STEP.wish, STEP.weight, STEP.progress] as const;
export const FIRST_STEP = STEP.wish;
export const TOTAL_STEPS = STEP_NUMBERS.length;

export const STORAGE_KEY = "developing-sloop:onboarding";

export const DEFAULT_STATE: OnboardingState = {
  step: STEP.wish,
  wish: "",
  weight: {
    value: "",
    unit: "lbs",
  },
};

export const WISH_IDS: readonly WishId[] = ["wish1", "wish2", "wish3", "wish4", "wish5"];
