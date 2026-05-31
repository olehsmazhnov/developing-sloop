import { StepTransition } from "../StepTransition/StepTransition";
import type { StepShellProps } from "./types";
import { getStepShellClassName } from "./utils";
import "./StepShell.css";

export function StepShell({ step, children }: StepShellProps) {
  return (
    <main className={getStepShellClassName()}>
      <StepTransition activeStep={step}>{children}</StepTransition>
    </main>
  );
}
