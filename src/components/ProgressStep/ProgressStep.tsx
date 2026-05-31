import { useProgressAnimation } from "../../hooks/useProgressAnimation";
import { cx } from "../../utils/classNames";
import { PROGRESS_COPY, TESTIMONIAL } from "./conts";
import type { ProgressStepProps } from "./types";
import { getProgressRingMetrics } from "./utils";
import "./ProgressStep.css";

export function ProgressStep({ onReset }: ProgressStepProps) {
  const { progress, isReady } = useProgressAnimation();
  const ring = getProgressRingMetrics(progress);

  return (
    <div
      className={cx(
        "step-content",
        "step-content--centered",
        "step-content--progress",
        isReady && "step-content--progress-ready",
      )}
    >
      <div className="completion-ring" aria-label={`Progress ${progress}%`}>
        <svg aria-hidden="true" viewBox={ring.viewBox}>
          <circle
            className="completion-ring__track"
            cx={ring.center}
            cy={ring.center}
            r={ring.radius}
          />
          <circle
            className="completion-ring__value"
            cx={ring.center}
            cy={ring.center}
            r={ring.radius}
            style={{
              strokeDasharray: ring.circumference,
              strokeDashoffset: ring.dashOffset,
            }}
          />
        </svg>
        <span>{progress}%</span>
      </div>

      <div className="progress-copy">
        <h2>{isReady ? PROGRESS_COPY.readyTitle : PROGRESS_COPY.pendingTitle}</h2>
        <p className="subtitle">
          {isReady ? PROGRESS_COPY.readySubtitle : PROGRESS_COPY.pendingSubtitle}
        </p>
      </div>

      <section className="testimonial" aria-label={TESTIMONIAL.ariaLabel}>
        <div className="testimonial__top">
          <div className="testimonial__stars" aria-label={TESTIMONIAL.starsAriaLabel}>
            {TESTIMONIAL.stars}
          </div>
          <strong>{TESTIMONIAL.author}</strong>
        </div>
        <p>{TESTIMONIAL.quote}</p>
      </section>

      {isReady && (
        <button className="primary-button progress-reset" type="button" onClick={onReset}>
          {PROGRESS_COPY.resetLabel}
        </button>
      )}
    </div>
  );
}
