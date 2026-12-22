# Yousef Rashad — Portfolio

**Live:** [yousefmrashad.github.io](https://yousefmrashad.github.io/) · Side experiments: [`/toying`](https://yousefmrashad.github.io/toying)

Personal portfolio of Yousef Rashad, AI and ML Engineer: a continuous one-page flow through experience, projects, background, skills, and certifications, with a separate page for side experiments. The site is fully prerendered to static HTML/CSS at build time.

## Built with

- [SvelteKit](https://kit.svelte.dev) with the static adapter, TypeScript, and Vite
- Fraunces, Newsreader, and IBM Plex Mono via Google Fonts
- GitHub Actions deploying the production build to GitHub Pages

## Deployment

Pushes to `main` build and publish via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml); pull requests targeting `main` build only, as a CI check. The production build is written to `build/` and can be served by any static host.

## Run locally

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Structure

- Public copy lives in `src/lib/data.ts` — site metadata, profile, projects, skills, certifications, and side experiments
- Shared scroll-reveal action: `src/lib/reveal.ts`
- Main page: `src/routes/+page.svelte`
- Side experiments: `src/routes/toying/+page.svelte`
- Shared layout, theme toggle, and styles: `src/routes/+layout.svelte` and `src/app.css`
- Static assets served at the site root, including the social preview image and favicon: `static/`

## License

Split license: the software and code are licensed under AGPL-3.0-or-later, while the personal content, branding, and assets are All Rights Reserved. See [`LICENSE`](LICENSE) for the full terms.
