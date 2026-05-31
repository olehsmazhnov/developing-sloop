import type { ReactNode } from "react";
import type { StepNumber } from "../../types";

export type TransitionDirection = "forward" | "backward";
export type TransitionPhase = "idle" | "exiting";

export interface StepTransitionProps {
  activeStep: StepNumber;
  children: ReactNode;
}

export interface ActivePanel {
  step: StepNumber;
  children: ReactNode;
}

export interface VisiblePanel extends ActivePanel {
  direction?: TransitionDirection;
  phase: TransitionPhase;
}
