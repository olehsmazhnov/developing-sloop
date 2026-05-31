import type { ReactNode } from "react";
import type { StepNumber } from "../../types";

export interface StepShellProps {
  step: StepNumber;
  children: ReactNode;
}
