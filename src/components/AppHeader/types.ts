import type { StepNumber } from "../../types";

export interface AppHeaderProps {
  onBack: () => void;
  canGoBack: boolean;
  step: StepNumber;
  isBlank?: boolean;
}
