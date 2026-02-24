# Project rules (Vite + React + TS + Router + RTK + MUI)

## Stack

- Vite + React + TypeScript
- React Router v6
- Redux Toolkit + typed hooks
- MUI + Emotion
- Vitest + React Testing Library + jsdom

## Coding standards

- Prefer small, pure components; avoid prop drilling; use store only for app state.
- Keep UI state local (dialog open/close, form field values) unless shared.
- Use named exports for most modules; default exports ok for pages.
- Type everything (no `any` unless unavoidable). Prefer union types for state.

## File structure

- src/app: store/hooks
- src/features/<feature>: slice + selectors + tests
- src/pages: route-level components
- src/components: shared components

## Testing

- Add/adjust tests with each change.
- Tests must be robust: prefer `getByRole` and `getByLabelText`.
- Avoid brittle text assertions if the UI splits text nodes.

## Change protocol

- Before editing: state plan and list files to change.
- After editing: summarize changes + commands to run (`npm test:run`).
- Never remove existing passing tests without replacement.
