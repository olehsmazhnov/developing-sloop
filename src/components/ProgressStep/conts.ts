export const PROGRESS_ANIMATION_MS = 1800;
export const PROGRESS_READY_VALUE = 100;
export const PROGRESS_RING = {
  radius: 105,
  viewBoxSize: 220,
} as const;

export const PROGRESS_COPY = {
  pendingTitle: "Creating something good for you...",
  pendingSubtitle: "This will only take a moment \u2014 your item is almost ready.",
  readyTitle: "All set",
  readySubtitle: "Your answers are saved and ready to use.",
  resetLabel: "Reset data",
} as const;

export const TESTIMONIAL = {
  ariaLabel: "Customer review",
  starsAriaLabel: "5 stars",
  stars: "\u2605\u2605\u2605\u2605\u2605",
  author: "John",
  quote: "\u201cI love this website! It makes practicing so easy and relaxing.\u201d",
} as const;
