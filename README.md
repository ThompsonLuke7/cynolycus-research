# cynolycus-research

Published research from the CynolycusBot project, live at **[research.cynolycus.net](https://research.cynolycus.net)**.

- **Articles** (`/article/{name}` or `/article/{number}`): short, readable, sometimes interactive summaries.
- **Papers** (`/paper/{name}` or `/paper/{number}`): the full reports, with methods, data and limitations.

Built with [Astro](https://astro.build) as a static site. Every push to `main` rebuilds and redeploys it on Cloudflare.

## Adding a post

1. Add `src/content/papers/<name>.md` (or `src/content/articles/<name>.md`). The file name becomes the URL.
2. Fill in the front matter (see [does-pe-matter.md](src/content/papers/does-pe-matter.md)): `title`, `description`,
   `number` (the next unused one), `date`, and optionally `article` / `paper` to link the pair. `draft: true` keeps it
   off the live site.
3. Put images next to it or in `src/assets/<name>/` and reference them with relative paths.
4. An interactive article is an `.mdx` file with `design: full` that renders its own component
   (see [does-pe-matter.mdx](src/content/articles/does-pe-matter.mdx)).

## Local commands

Requires Node 22.23+ (`.node-version` pins 24).

| Command | Action |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at `localhost:4321` (drafts visible) |
| `npm run build` | Type-check, then build the site to `dist/` |
| `npm run preview` | Serve the built `dist/` locally |

## Cloudflare settings

- **Workers** (Workers Builds): build command `npm run build`, deploy command `npx wrangler deploy` (uses `wrangler.jsonc`).
- **Pages**: framework preset Astro, build command `npm run build`, output directory `dist`.

Then add `research.cynolycus.net` as the project's custom domain.
