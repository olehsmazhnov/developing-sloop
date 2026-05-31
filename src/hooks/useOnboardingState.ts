import { useCallback, useEffect, useMemo, useState } from "react";
import { STEP } from "../conts";
import { isValidWeight } from "../components/WeightStep/utils";
import {
  clearStoredOnboardingState,
  clampStep,
  persistOnboardingState,
  readStoredOnboardingState,
  resetOnboardingState,
} from "../utils/onboardingState";
import type { OnboardingState, WeightUnit, WishId } from "../types";

export function useOnboardingState() {
  const [state, setState] = useState<OnboardingState>(readStoredOnboardingState);

  useEffect(() => {
    persistOnboardingState(state);
  }, [state]);

  const canContinueFromWeight = useMemo(
    () => isValidWeight(state.weight.value, state.weight.unit),
    [state.weight.value, state.weight.unit],
  );

  const setStep = useCallback((step: number) => {
    setState((current) => ({ ...current, step: clampStep(step) }));
  }, []);

  const goBack = useCallback(() => {
    setState((current) => ({ ...current, step: clampStep(current.step - 1) }));
  }, []);

  const goToWeight = useCallback(() => setStep(STEP.weight), [setStep]);
  const goToProgress = useCallback(() => setStep(STEP.progress), [setStep]);

  const setWish = useCallback((wish: WishId) => {
    setState((current) => ({ ...current, wish }));
  }, []);

  const setWeightValue = useCallback((value: string) => {
    setState((current) => ({
      ...current,
      weight: { ...current.weight, value },
    }));
  }, []);

  const setWeightUnit = useCallback((unit: WeightUnit) => {
    setState((current) => ({
      ...current,
      weight: { ...current.weight, unit },
    }));
  }, []);

  const reset = useCallback(() => {
    clearStoredOnboardingState();
    setState(resetOnboardingState());
  }, []);

  return {
    state,
    canContinueFromWeight,
    canGoBack: state.step > STEP.wish,
    isWishStep: state.step === STEP.wish,
    isWeightStep: state.step === STEP.weight,
    isProgressStep: state.step === STEP.progress,
    isHeaderBlank: state.step === STEP.progress,
    setStep,
    goBack,
    goToWeight,
    goToProgress,
    setWish,
    setWeightValue,
    setWeightUnit,
    reset,
  };
}
