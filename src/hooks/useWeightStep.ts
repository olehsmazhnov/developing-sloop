import { WEIGHT_RANGES } from "../components/WeightStep/conts";
import {
  getWeightError,
  getWeightHelpText,
  getWeightInputCharacters,
  getWeightInputStyle,
  hasWeightInput,
} from "../components/WeightStep/utils";
import type { WeightUnit } from "../types";

export function useWeightStep(weightValue: string, unit: WeightUnit) {
  const trimmedValue = weightValue.trim();
  const error = getWeightError(weightValue, unit);
  const hasInput = hasWeightInput(trimmedValue);
  const showError = hasInput && Boolean(error);
  const showGoalSummary = hasInput && !error;
  const range = WEIGHT_RANGES[unit];
  const inputStyle = getWeightInputStyle(getWeightInputCharacters(trimmedValue));

  return {
    error,
    hasInput,
    showError,
    showGoalSummary,
    range,
    helpText: getWeightHelpText(unit),
    inputStyle,
  };
}
