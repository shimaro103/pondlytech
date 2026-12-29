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

## Deploy

- Live preview: https://pondlytech.pages.dev
- Cloudflare Pages project: `pondlytech` (Direct Upload)
- Auto deploy: GitHub Actions `.github/workflows/deploy.yml` on push to `main`
  - Needs repository secret `CLOUDFLARE_API_TOKEN` (Cloudflare My Profile → API Tokens → template "Cloudflare Pages: Edit")
- Custom domain: add `pondlytech.com` + `www.pondlytech.com` in Pages project Custom domains after DNS moves to Cloudflare
