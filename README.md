# Soutrik Bandyopadhyay - Personal Website

A clean, data-driven personal website built with Vue 3 and Vite, styled after the classic AcademicPages / Minimal Mistakes theme with light and dark modes.

## Updating Content

- **Site profile, navigation, home bio, interests, news**: `src/data/site.json`
- **CV sections**: `src/data/cv.json`
- **Teaching / Experience**: `src/data/teaching.json`
- **Publications**: `public/publications.bib` (auto-fetched, sorted newest first, and displayed on Home, Publications, and CV)
- **Profile photo**: `public/dp.jpg`
- **Custom domain**: `public/CNAME` (`soutrikband.in`)

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment (GitHub Pages)

The repository includes `.github/workflows/deploy.yml` to build and deploy `dist/` to GitHub Pages on every push to `main` or `master` (or manually via `workflow_dispatch`).

In your `soutrikbandyopadhyay.github.io` repository settings:

1. Go to **Settings > Pages**.
2. Under **Build and deployment > Source**, select **GitHub Actions**.
3. Confirm **Custom domain** is set to `soutrikband.in` (also preserved via `public/CNAME`).
