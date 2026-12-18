# ianjkim08.github.io

Personal site and reading notes, built with Astro.

```bash
pnpm install
pnpm dev
```

- Portfolio content lives in `src/data/portfolio.ts`.
- Notes are Markdown files in `src/content/notes/`. The file name becomes the URL
  (`/notes/<file-name>/`). Front matter: `title`, `authors`, `year`, `venue`
  (optional), `url` (optional), `tags`, `summary`. Math works with `$...$` and `$$...$$`.

Pushing to `main` deploys to GitHub Pages.
