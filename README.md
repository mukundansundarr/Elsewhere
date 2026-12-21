# Photo portfolio

A personal photo album site built with [Astro](https://astro.build). Fading full-screen hero, album grid, masonry galleries with a lightbox. Images are resized automatically at build time (EXIF/GPS data is stripped from the published copies).

## Run it locally

1. Install Node.js (LTS) from nodejs.org
2. In this folder:

```bash
npm install
npm run dev
```

Open http://localhost:4321. The page updates as you edit files.

## Add your photos

Create one folder per trip inside `src/photos/`. Put your JPEGs in it (full 3-4 MB files are fine, they are resized when the site is built):

```
src/photos/
  2025-03-lisbon-portugal/
    IMG_0001.jpg
    IMG_0002.jpg
    cover.jpg        <- optional, otherwise the first photo is the cover
  2024-08-dolomites/
    ...
```

- The folder name becomes the album title (`2025-03-lisbon-portugal` becomes "Lisbon Portugal", 2025).
- Albums are sorted newest first by the date prefix.
- Delete the two `*-sample` folders before publishing.

Edit your name, tagline and about text in `src/config.ts`.

## Publish for free

1. Create a GitHub repository and push this folder to it (`git init`, `git add .`, `git commit`, `git push`).
2. **Cloudflare Pages**: Workers & Pages > Create > Pages > connect the repo. Build command `npm run build`, output directory `dist`.
   **GitHub Pages**: set `site` and `base` in `astro.config.mjs` and use the Astro GitHub Pages action.
3. Every `git push` redeploys the site.

## Size tips

- The repo holds your full-size JPEGs in `src/photos/`. Keep an eye on total size: GitHub is happiest under a few GB. For thousands of photos, keep originals elsewhere and put only resized copies (about 2000px wide) in `src/photos/`.
- `originals/` is git-ignored if you want a local folder for full-size files.

## Design tweaks

Colors, fonts and spacing live in the CSS variables at the top of `src/layouts/Layout.astro`. Ask your AI assistant for changes one at a time, and `git commit` before each bigger experiment.
