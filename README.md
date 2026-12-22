# dumancic.dev

Site of **Toni Dumančić**'s independent software studio in Mostar, in English, Croatian
and German. Built as a fast, content-driven Next.js app with a custom,
CSS-first design system (no UI framework, no animation libraries).

🌐 **Live:** [dumancic.dev](https://dumancic.dev)

## Highlights

- **Hero bento** — featured work, founder, stats and a "Recognized at" logo wall.
- **Ambient motion** — seeded, per-card aurora glows, drifting contact lines, and a
  scroll-following light line on the About timeline — all `prefers-reduced-motion` aware.
- **MDX content** — work case studies authored as MDX with frontmatter.
- **Animated accordions** for Services and FAQ, and scroll-reveal animations site-wide.
- **Three languages** — translated service pages with hreflang and a manual switcher.
- **Contact form** — sent through Resend by `src/app/api/contact`; needs the variables in
  `.env.example`. Fonts are self-hosted via `next/font`; Vercel Analytics counts visits,
  email clicks and call clicks.

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router) + React 19
- TypeScript
- MDX via `next-mdx-remote` + `gray-matter`
- `next/font` (Hanken Grotesk + Space Mono)
- `sharp` for image optimization
- Plain CSS (design tokens + utility classes in `src/app/globals.css`) — no Tailwind

## Getting started

```bash
# install (project uses bun; npm/pnpm also work)
bun install        # or: npm install

# dev server
bun dev            # or: npm run dev   → http://localhost:3000

# production build
bun run build && bun start
```

## Project structure

```
content/
  work/            # project case studies (.mdx + frontmatter)
  insights/        # articles (.mdx); `draft: true` stays out of the build
public/
  images/          # project shots, avatars, org logos
src/
  app/             # route groups (en), (hr), (de), one root layout per language
    globals.css    # design tokens, layout helpers, animations
  components/      # Nav, Footer, Aurora, Reveal, ExperienceTimeline, accordions, ...
  content/         # all copy; translated files plus shared site.ts
  i18n/routes.ts   # every translated page and its URLs
  lib/             # MDX helpers, metadata (seo.ts), JSON-LD (schema.ts)
scripts/seo-audit.mts  # automated SEO checks
docs/seo/          # audit, decisions, manual actions
```

### Adding content

- **Work:** drop an `.mdx` file in `content/work/` with `title`, `publishedAt`, `summary`,
  `images`, `team`, `link` frontmatter. It appears on `/work` automatically.
  Put translations in `content/work/hr/` and `content/work/de/` under the same name; they appear on
  `/hr/projekti` and `/de/projekte`.
- **Insights:** drop an `.mdx` file in `content/insights/` with `title`, `publishedAt`, `summary`
  and optionally `updatedAt`. Remove `draft: true` to publish.
- **Services:** edit `src/content/services/{en,hr,de}.ts`.
- Awards and the "Recognized at" logos are in `src/content/site.ts`.

## Scripts

| Command | Description |
| --- | --- |
| `dev` | Start the dev server |
| `build` | Production build |
| `start` | Serve the production build |
| `typecheck` | TypeScript check (the build skips it) |
| `seo:audit` | Crawl a running site and check SEO, e.g. `npm run seo:audit -- http://localhost:3000` |
| `lint` | Next.js ESLint; needs eslint installed first |

## License

© Toni Dumančić. All rights reserved. Code is shared for reference; brand assets,
content and images are not licensed for reuse.
