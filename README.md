# pondlytech.com

Personal blog of Pondly. Built with Astro, MDX, and Tailwind. Content in English (default), Thai, and Chinese.

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Local dev at http://localhost:4321 |
| `npm run build` | Build to `dist/` |
| `npm run preview` | Preview the build |

## Writing a post

Create three files with the same `translationKey`:

- `src/content/posts/en/<slug>.mdx`
- `src/content/posts/th/<slug>.mdx`
- `src/content/posts/zh/<slug>.mdx`

Frontmatter: `title`, `description`, `date`, `pillars` (`dev` | `ai` | `learning`), `tags`, `translationKey`, optional `draft`.

## Admin (Keystatic)

- Local: `npm run dev` then open `/keystatic/` (astra dev runs as daemon in Astro 7: `npx astro dev stop` to stop)
- Production: `/keystatic/` on the deployed Worker needs Keystatic Cloud env vars (KEYSTATIC_GITHUB_CLIENT_ID, KEYSTATIC_GITHUB_CLIENT_SECRET, KEYSTATIC_SECRET, PUBLIC_KEYSTATIC_GITHUB_APP_SLUG)

## Content layout

Each post is a folder per locale (Keystatic format):

```
src/content/posts/<lang>/<slug>/index.yaml   # title, description, date, pillars, tags, translationKey, draft, faq
src/content/posts/<lang>/<slug>/body.mdx      # markdown body
```

## Deploy

- Worker: `npx wrangler deploy` (or `npm run deploy`) -> https://pondlytech.pondlytech.workers.dev
- GitHub Actions: `.github/workflows/deploy.yml` deploys the Worker on push to `main` (needs repo secret `CLOUDFLARE_API_TOKEN`)
- Old Pages static site: https://pondlytech.pages.dev (kept until Worker verified)
- Custom domain: add `pondlytech.com` to the Worker after DNS moves to Cloudflare
