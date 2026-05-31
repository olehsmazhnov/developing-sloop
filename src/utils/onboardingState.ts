import { DEFAULT_STATE, FIRST_STEP, STORAGE_KEY, TOTAL_STEPS, WISH_IDS } from "../conts";
import type { OnboardingState, StepNumber, WeightUnit, WishId } from "../types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isWishId(value: unknown): value is WishId {
  return typeof value === "string" && WISH_IDS.includes(value as WishId);
}

function normalizeWeightUnit(unit: unknown): WeightUnit {
  return unit === "kg" ? "kg" : "lbs";
}

function createDefaultState(): OnboardingState {
  return {
    ...DEFAULT_STATE,
    weight: { ...DEFAULT_STATE.weight },
  };
}

function resolveStorage(storage?: Storage) {
  if (storage) {
    return storage;
  }

  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage;
}

export function clampStep(step: unknown): StepNumber {
  const numericStep = Number(step);

  if (!Number.isInteger(numericStep)) {
    return FIRST_STEP;
  }

  return Math.min(TOTAL_STEPS, Math.max(FIRST_STEP, numericStep)) as StepNumber;
}

export function readStoredOnboardingState(storage?: Storage): OnboardingState {
  const targetStorage = resolveStorage(storage);

  if (!targetStorage) {
    return createDefaultState();
  }

  try {
    const stored = targetStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return createDefaultState();
    }

    const parsed: unknown = JSON.parse(stored);

    if (!isRecord(parsed)) {
      return createDefaultState();
    }

    const weight = isRecord(parsed.weight) ? parsed.weight : {};

    return {
      step: clampStep(parsed.step),
      wish: isWishId(parsed.wish) ? parsed.wish : "",
      weight: {
        value: typeof weight.value === "string" ? weight.value : "",
        unit: normalizeWeightUnit(weight.unit),
      },
    };
  } catch {
    return createDefaultState();
  }
}

export function persistOnboardingState(state: OnboardingState, storage?: Storage) {
  resolveStorage(storage)?.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function clearStoredOnboardingState(storage?: Storage) {
  resolveStorage(storage)?.removeItem(STORAGE_KEY);
}

export function resetOnboardingState() {
  return createDefaultState();
}
