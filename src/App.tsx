import { AppHeader } from "./components/AppHeader/AppHeader";
import { ProgressStep } from "./components/ProgressStep/ProgressStep";
import { StepShell } from "./components/StepShell/StepShell";
import { WeightStep } from "./components/WeightStep/WeightStep";
import { WishStep } from "./components/WishStep/WishStep";
import { useOnboardingState } from "./hooks/useOnboardingState";

export default function App() {
  const {
    state,
    canContinueFromWeight,
    canGoBack,
    isWishStep,
    isWeightStep,
    isProgressStep,
    isHeaderBlank,
    goBack,
    goToWeight,
    goToProgress,
    setWish,
    setWeightValue,
    setWeightUnit,
    reset,
  } = useOnboardingState();

  return (
    <div className="app">
      <AppHeader
        onBack={goBack}
        canGoBack={canGoBack}
        step={state.step}
        isBlank={isHeaderBlank}
      />

      <StepShell step={state.step}>
        {isWishStep && (
          <WishStep
            selectedWish={state.wish}
            onSelectWish={setWish}
            onContinue={goToWeight}
          />
        )}

        {isWeightStep && (
          <WeightStep
            weightValue={state.weight.value}
            unit={state.weight.unit}
            onValueChange={setWeightValue}
            onUnitChange={setWeightUnit}
            onContinue={goToProgress}
            canContinue={canContinueFromWeight}
          />
        )}

        {isProgressStep && <ProgressStep onReset={reset} />}
      </StepShell>
    </div>
  );
}
