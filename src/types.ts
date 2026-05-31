export type StepNumber = 1 | 2 | 3;

export type WeightUnit = "kg" | "lbs";

export type WishId = "wish1" | "wish2" | "wish3" | "wish4" | "wish5";

export interface WishOption {
  id: WishId;
  emoji: string;
  label: string;
}

export interface WeightRange {
  min: number;
  max: number;
}

export interface WeightState {
  value: string;
  unit: WeightUnit;
}

export interface OnboardingState {
  step: StepNumber;
  wish: WishId | "";
  weight: WeightState;
}
