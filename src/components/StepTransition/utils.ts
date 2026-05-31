import type { StepNumber } from "../../types";
import type { TransitionDirection } from "./types";

export function getTransitionDirection(fromStep: StepNumber, toStep: StepNumber): TransitionDirection {
  return toStep > fromStep ? "forward" : "backward";
}

export function shouldSkipExitTransition(fromStep: StepNumber, toStep: StepNumber) {
  return toStep < fromStep;
}

export function getMotionDuration(duration: number) {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : duration;
}
