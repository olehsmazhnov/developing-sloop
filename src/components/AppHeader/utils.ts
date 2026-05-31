import { STEP_NUMBERS } from "../../conts";
import type { StepNumber } from "../../types";

export function getHeaderProgressPercent(step: StepNumber) {
  const stepIndex = STEP_NUMBERS.indexOf(step);
  const stepPosition = stepIndex === -1 ? 0 : stepIndex + 1;

  return (stepPosition / STEP_NUMBERS.length) * 100;
}

export function shouldRenderHeaderContent(isBlank: boolean) {
  return !isBlank;
}

export function shouldRenderBackButton(canGoBack: boolean) {
  return canGoBack;
}
