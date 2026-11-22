# Project Guidelines

> Coding standards (components, RxJS, typing, testing) and processes (branches, commits, PRs, pre-merge checks) live in [`CLAUDE.md`](../CLAUDE.md) at the repo root. This file covers architecture, build commands, and repo conventions — keep the two in sync rather than duplicating rules here.

## Code Style
- Prefer Angular Material components and existing Material layout patterns for UI changes.
- Follow the current Angular style in `src/app`: standalone components are the default for active app code, with SCSS styles and `app-` selectors.
- Keep changes small and consistent with the surrounding feature instead of reformatting older files.
- Prefer responsive spacing units (`%`, `rem`, `em`, `clamp`) for layout and spacing; avoid hard-coded `px` spacing unless there is a specific UI reason.

## Architecture
- The app boots with `bootstrapApplication()` in `src/main.ts`; treat this as the active application entry point.
- Routing lives in `src/app/app-routing.module.ts` and is exported as a `routes` constant used by `provideRouter(routes)`.
- `src/app/app.module.ts` still exists as a legacy compatibility shell. Do not expand it unless the task specifically requires it.
- The site is a personal portfolio with sections for about, blog, tools, games, dashboard, products, and documentation. Reuse existing section patterns before introducing new structure.

## Build And Test
- Install dependencies with `npm install`.
- Start the dev server with `npm start`.
- Build with `npm run build`; create the production output in `docs/` with `npm run build:prod`.
- Run unit tests once with `npm test`, or in watch mode with `npm run test:watch`. Tests use Vitest through the `@angular/build:unit-test` builder (`test` target in `angular.json`, jsdom, global setup in `src/test-setup.ts`).
- Run lint checks with `npm run lint`.

## Minimal Changes (Cleanse Rule)
- Only touch lines that are directly required for the task. Do not reformat, rename variables, switch quote styles, collapse multi-line objects, or remove comments in code you did not need to change.
- Cosmetic edits (whitespace, brace style, quote normalisation) belong in a dedicated formatting commit, never mixed into a feature or fix commit.
- If a file has a stray artefact (e.g. a trailing blank line added by an edit), restore it to its original state rather than leaving noise in the diff.
- Prefer a focused rewrite of only the changed function or block over rewriting an entire file when only part of it needs to change.

## Conventions
- Preserve Angular Material and `@angular/flex-layout` usage in touched areas unless you are intentionally migrating a feature.
- Lint rules live in `eslint.config.js` (angular-eslint flat config covering TypeScript, inline and external templates, and template accessibility). `npm run lint` runs it through `@angular-eslint/builder`.
- The production build is deployed from `docs/`, and `.github/workflows/main.yml` publishes that directory to S3.
- If the same implementation pattern appears 3 or more times, refactor it into a shared reusable place (for example shared SCSS class, utility, or component input pattern) rather than duplicating code.
