# Haymar & Htet — Wedding Invitation

A static, bilingual (English / မြန်မာ) wedding invitation built with Next.js (static export), TypeScript, Tailwind CSS v4 and framer-motion. Hosted on GitHub Pages. There is no backend.

- English: `/`
- Myanmar: `/my/`
- All copy, schedule and gallery data live in [`src/data/wedding.ts`](src/data/wedding.ts).

## Local development

```bash
npm ci
npm run dev          # http://localhost:3000
npm run typecheck
npm run build        # static export → out/
npm start            # serve out/ locally
```

## Photos

Raw originals go in `images/`. That folder is git-ignored, so they are never committed. Regenerate the optimised AVIF/WebP variants and the typed manifest with:

```bash
npm run optimize:images   # → public/photos/ + src/data/photos.generated.ts
```

Commit `public/photos/` and `src/data/photos.generated.ts`. CI does **not** run this step.

## Deploying to GitHub Pages

1. Push this repository to GitHub, on the `main` branch.
2. In the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). You can also start it by hand from the Actions tab.

The workflow reads the base path from `actions/configure-pages`:

| Repo / domain                  | Site URL                               | Base path          |
| ------------------------------ | -------------------------------------- | ------------------ |
| `<user>/wedding-website`       | `https://<user>.github.io/wedding-website/` | `/wedding-website` |
| `<user>/<user>.github.io`      | `https://<user>.github.io/`            | _(empty)_          |
| Custom domain set in Settings  | `https://your-domain/`                 | _(empty)_          |

To test a sub-path build locally:

```bash
NEXT_PUBLIC_BASE_PATH=/wedding-website \
NEXT_PUBLIC_SITE_URL=https://<user>.github.io/wedding-website \
npm run build
```

> URLs built by hand (photo `<picture>` sources, language links, metadata) must go through `withBase()` from [`src/lib/paths.ts`](src/lib/paths.ts). `next/link` and `/_next/*` assets are prefixed automatically.
