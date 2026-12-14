# Yousef Rashad portfolio

A static portfolio built with SvelteKit and the static adapter: a continuous main page (experience, projects, background, skills, certifications, contact) and a separate side-experiments page at `/toying`.

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

The production build is written to `build/` and can be served by any static host. It deploys to GitHub Pages from `main` via GitHub Actions (`.github/workflows/deploy.yml`): pushes to `main` build and publish, pull requests build only.

Public copy lives in `src/lib/data.ts`. The main page is `src/routes/+page.svelte`, side experiments live in `src/routes/toying/+page.svelte`, and shared layout and styles are in `src/routes/+layout.svelte` and `src/app.css`.
