import type { WeightUnit } from "../../types";
import {
  WEIGHT_INPUT_MIN_CHARS,
  WEIGHT_INPUT_PLACEHOLDER_CHARS,
  WEIGHT_RANGES,
} from "./conts";
import type { WeightInputStyle } from "./types";

export function hasWeightInput(value: string) {
  return value.trim().length > 0;
}

export function isValidWeight(value: string, unit: WeightUnit) {
  return getWeightError(value, unit) === "";
}

export function getWeightHelpText(unit: WeightUnit) {
  const range = WEIGHT_RANGES[unit];

  if (unit === "lbs") {
    return `Please enter a value between ${range.min} lbs and ${range.max} lbs`;
  }

  return `Please enter a value from ${range.min} kg to ${range.max} kg`;
}

export function getWeightError(value: string, unit: WeightUnit) {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return "Enter weight.";
  }

  const numericValue = Number(trimmedValue);

  if (!Number.isFinite(numericValue)) {
    return "Use numbers only.";
  }

  const range = WEIGHT_RANGES[unit];

  if (numericValue < range.min || numericValue > range.max) {
    return `Use ${range.min}-${range.max} ${unit}.`;
  }

  return "";
}

export function getWeightInputCharacters(value: string) {
  return hasWeightInput(value)
    ? Math.max(value.trim().length, WEIGHT_INPUT_MIN_CHARS)
    : WEIGHT_INPUT_PLACEHOLDER_CHARS;
}

export function getWeightInputStyle(inputCharacters: number): WeightInputStyle {
  return {
    "--weight-input-width": `${inputCharacters}ch`,
  };
}
