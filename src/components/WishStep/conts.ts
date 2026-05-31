import type { WishOption } from "../../types";

export const WISH_AUTO_ADVANCE_MS = 160;

export const WISH_OPTIONS: readonly WishOption[] = [
  { id: "wish1", emoji: "\u{1f60c}", label: "wish1" },
  { id: "wish2", emoji: "\u{1f634}", label: "wish2" },
  { id: "wish3", emoji: "\u2696\ufe0f", label: "wish3" },
  { id: "wish4", emoji: "\u{1f49a}", label: "wish4" },
  { id: "wish5", emoji: "\u{1f60a}", label: "wish5" },
];

export const WISH_STEP_COPY = {
  title: "What is your main wish?",
  ariaLabel: "Main wish",
} as const;
