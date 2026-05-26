# Repository Guidelines

## Project Structure & Module Organization

This is a Vite React application for the MedCare clinic UI. The app entry point is `src/main.tsx`, which mounts `src/app/App.tsx`. Feature components live in `src/app/components/`, with role-specific doctor views under `src/app/components/doctor/` and reusable shadcn/Radix-style primitives under `src/app/components/ui/`. Global styles are in `src/styles/`, while imported Figma assets and generated source bundles are kept in `src/imports/`. Project notes live in `README.md`, `ATTRIBUTIONS.md`, and `guidelines/Guidelines.md`.

## Build, Test, and Development Commands

- `npm i`: install dependencies listed in `package.json`.
- `npm run dev`: start the local Vite development server.
- `npm run build`: create a production build with `vite build`.

The package also includes `pnpm-workspace.yaml`, so `pnpm install`, `pnpm dev`, and `pnpm build` are acceptable when using pnpm consistently.

## Coding Style & Naming Conventions

Use TypeScript and React function components. Match the existing style: 2-space indentation, double-quoted imports, semicolons, and Tailwind utility classes for layout and styling. Name React components in `PascalCase` (`LoginModal.tsx`, `ManagerDashboard.tsx`) and helpers/utilities in `camelCase` or lower-case module names (`utils.ts`). Keep shared UI primitives in `src/app/components/ui/`; place domain-specific screens beside related features.

## Testing Guidelines

No test framework or `npm test` script is configured yet. For now, validate changes by running `npm run build` and manually checking the affected flows in `npm run dev`. If tests are added, prefer colocated `*.test.ts` or `*.test.tsx` files near the component or utility being tested, and add a matching `test` script to `package.json`.

## Commit & Pull Request Guidelines

This checkout has no `.git` history, so there are no existing commit conventions to preserve. Use concise, imperative commit messages such as `Add booking form validation` or `Fix doctor dashboard layout`. Pull requests should include a short change summary, manual test notes, linked issue or task references when available, and screenshots for visible UI changes.

## Security & Configuration Tips

Do not commit secrets, API keys, or patient data. Keep mock clinic, doctor, and chatbot data clearly separated from real production data. When adding environment configuration, document required variables in `README.md` and use Vite-compatible `VITE_` prefixes only for values safe to expose in the browser.
