import { Fragment } from "react";
import { useWeightStep } from "../../hooks/useWeightStep";
import { cx } from "../../utils/classNames";
import { GOAL_SUMMARY, WEIGHT_STEP_COPY, WEIGHT_UNIT_OPTIONS } from "./conts";
import type { WeightStepProps } from "./types";
import "./WeightStep.css";

export function WeightStep({
  weightValue,
  unit,
  onValueChange,
  onUnitChange,
  onContinue,
  canContinue,
}: WeightStepProps) {
  const { showError, showGoalSummary, range, helpText, inputStyle } = useWeightStep(
    weightValue,
    unit,
  );

  return (
    <div className="step-content step-content--weight">
      <div className="title-block">
        <h1>
          {WEIGHT_STEP_COPY.titlePrefix}{" "}
          <span className="accent">{WEIGHT_STEP_COPY.titleAccent}</span>{" "}
          {WEIGHT_STEP_COPY.titleSuffix}
        </h1>
      </div>

      <div className="unit-toggle" role="group" aria-label={WEIGHT_STEP_COPY.unitAriaLabel}>
        {WEIGHT_UNIT_OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            className={cx(option === unit && "is-active")}
            onClick={() => onUnitChange(option)}
          >
            {option}
          </button>
        ))}
      </div>

      <label className={cx("weight-entry", showError && "has-error")}>
        <span className="sr-only">{WEIGHT_STEP_COPY.inputAriaLabel}</span>
        <input
          type="number"
          inputMode="decimal"
          min={range.min}
          max={range.max}
          step="0.1"
          value={weightValue}
          onChange={(event) => onValueChange(event.target.value)}
          placeholder={WEIGHT_STEP_COPY.inputPlaceholder}
          style={inputStyle}
          aria-invalid={showError}
          aria-describedby={WEIGHT_STEP_COPY.helpId}
        />
        <strong>{unit}</strong>
      </label>

      <p
        id={WEIGHT_STEP_COPY.helpId}
        className={cx("field-note", showError && "field-note--error")}
      >
        {helpText}
      </p>

      {showGoalSummary && (
        <section className="goal-summary" aria-label={WEIGHT_STEP_COPY.goalSummaryAriaLabel}>
          <div className="goal-summary__title">
            <span className="goal-summary__icon" aria-hidden="true">
              {GOAL_SUMMARY.icon}
            </span>
            <strong>{GOAL_SUMMARY.title}</strong>
          </div>
          <p>
            {GOAL_SUMMARY.description.map((line, index) => (
              <Fragment key={line}>
                {index > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </p>
        </section>
      )}

      <button
        className="primary-button weight-step__button"
        type="button"
        onClick={onContinue}
        disabled={!canContinue}
      >
        {WEIGHT_STEP_COPY.continueLabel}
      </button>
    </div>
  );
}
