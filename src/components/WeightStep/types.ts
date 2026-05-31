import type { CSSProperties } from "react";
import type { WeightUnit } from "../../types";

export interface WeightStepProps {
  weightValue: string;
  unit: WeightUnit;
  onValueChange: (value: string) => void;
  onUnitChange: (unit: WeightUnit) => void;
  onContinue: () => void;
  canContinue: boolean;
}

export type WeightInputStyle = CSSProperties & {
  "--weight-input-width": string;
};
