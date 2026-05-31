import type { WeightRange, WeightUnit } from "../../types";

export const WEIGHT_UNIT_OPTIONS: readonly WeightUnit[] = ["lbs", "kg"];
export const WEIGHT_INPUT_PLACEHOLDER_CHARS = 6;
export const WEIGHT_INPUT_MIN_CHARS = 1;

export const WEIGHT_STEP_COPY = {
  titlePrefix: "What is your",
  titleAccent: "goal",
  titleSuffix: "weight?",
  unitAriaLabel: "Weight unit",
  inputAriaLabel: "Weight",
  inputPlaceholder: "Weight",
  helpId: "weight-help",
  continueLabel: "Continue",
  goalSummaryAriaLabel: "Goal summary",
} as const;

export const WEIGHT_RANGES: Record<WeightUnit, WeightRange> = {
  kg: { min: 10, max: 200 },
  lbs: { min: 22, max: 485 },
};

export const GOAL_SUMMARY = {
  icon: "\u2696\ufe0f",
  title: "Goal: Lose 5% of your weight",
  description: [
    "Even small, steady changes can make a meaningful difference.",
    "We'll support you with a balanced plan to help you feel lighter, healthier, and more confident over time.",
  ],
} as const;
