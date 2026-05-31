# Developing Sloop Onboarding

React + TypeScript onboarding flow built with Vite.

## Features

- Three-step onboarding flow.
- Step 1: single-choice wish selection with auto-advance.
- Step 2: goal weight input with `lbs` / `kg` switch and range validation.
- Step 3: animated progress ring from `0%` to `100%`.
- Reset action clears stored data and returns to step 1.
- Header progress bar follows current step dynamically.
- State persists in `localStorage` and restores after page reload.

## Tech Stack

- React 19
- TypeScript
- Vite
- CSS modules by component folder convention
- Firebase Hosting deploy script

## Getting Started

Install dependencies:

```bash
npm install
```

Run local dev server:

```bash
npm run dev
```

Build production assets:

```bash
npm run build
```

Run TypeScript check:

```bash
npm run typecheck
```

Preview production build:

```bash
npm run preview
```

## Deploy

Firebase Hosting deploy:

```bash
npm run firebase:deploy
```

Deploy command runs production build first, then deploys hosting only.

## Project Structure

```text
src/
  components/
    AppHeader/
    ProgressStep/
    StepShell/
    StepTransition/
    WeightStep/
    WishStep/
  hooks/
  styles/
  utils/
```

Main flow lives in `src/App.tsx`. Onboarding state helpers live in
`src/utils/onboardingState.ts`.

## State Persistence

Stored key:

```text
developing-sloop:onboarding
```

Saved state includes current step, selected wish, weight value, and weight unit.
