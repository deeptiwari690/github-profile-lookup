# GitHub Profile Lookup

A vanilla HTML, CSS, and TypeScript tool that fetches and renders user data from the public GitHub API.

**Stack:** HTML · CSS · TypeScript · Vite

## What it does

Type a GitHub username, hit submit — the app fetches that user's profile and renders it as a card.

## How it's wired

```
main.ts          — entry point: queries DOM, builds element objects, wires up handlers
form-handler.ts  — form logic: validation, real-time feedback, submit/input listeners
profile-loader.ts — fetch orchestration: cache check, fetch, render, error handling
profile-card.ts  — renders fetched data into DOM elements
github-users.ts  — fetches from api.github.com/users/:username
validation.ts    — pure function: validates username format

```

## Core implementations

### Three UI states

- **Loading** — skeleton with shimmer
- **Success** — Profile card with avatar, name, company, stats, and a link to GitHub
- **Error** — Error message for network failures and bad responses

### Validation pattern

Validate on submit. If fails, switch to realtime validation.

### Cache pattern

Check cache first, serve from cache if hit, fetch and store if miss.

### Accessibility

- Screen reader behavior tested with NVDA
- Announcements for success and error states from a shared `aria-live` region
- Validation errors are announced once via `role="alert"`, and validation state is preserved with `aria-invalid`
- `prefers-reduced-motion` respected
- `prefers-color-scheme` dark and light mode supported

## Tests

- Unit tests: validation, fetch, render (Vitest + jsdom)
- Integration tests: loadProfile and form handlers with mocked fetch (Vitest)
- E2E tests: full user flows across 3 browsers (Playwright)

Run unit/integration: `npm test`
Run E2E: `npm run e2e`

## Setup

- `npm i`
- `npm run dev`
