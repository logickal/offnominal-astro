# Repository Guidelines

## Project Structure & Module Organization
- `src/pages/` holds route-based pages (e.g., `src/pages/index.astro`).
- `src/layouts/` contains shared page layouts.
- `src/components/` houses reusable Astro components.
- `src/styles/` includes global styles such as `src/styles/global.css`.
- `src/assets/` stores static assets like images and fonts.
- `public/` is for static files copied directly to the build output.
- Build output is generated into `dist/`.

## Build, Test, and Development Commands
All commands run from the repository root:
- `npm install`: install dependencies.
- `npm run dev`: start the Astro dev server at `http://localhost:4321`.
- `npm run build`: build the site into `dist/`.
- `npm run preview`: serve the production build locally.
- `npm run astro -- --help`: view Astro CLI options.

## Coding Style & Naming Conventions
- Indentation: 2 spaces in Astro, JS, and CSS files.
- Keep Astro components in `PascalCase` (e.g., `Welcome.astro`).
- Page files in `src/pages/` should use lowercase route-style names (e.g., `index.astro`).
- Tailwind CSS v4 is wired through Vite; prefer utility classes for layout and spacing, with shared/global rules in `src/styles/global.css`.

## Testing Guidelines
- No automated testing framework is configured yet.
- If you add tests, document the runner and add a script to `package.json` (e.g., `npm run test`).

## Commit & Pull Request Guidelines
- Recent history uses short, imperative messages (e.g., `Add hurme font`, `initial splash page`). Follow this style.
- PRs should include a brief description of the change and any relevant screenshots for UI updates.
- Link related issues or notes if applicable.

## Configuration Tips
- Astro config lives in `astro.config.mjs`; Tailwind is enabled via the Vite plugin.
- Static assets needed at runtime should go in `public/`; bundled assets should live in `src/assets/`.
