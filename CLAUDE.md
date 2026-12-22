# dumancic.dev

Site of Toni Dumančić's independent software studio in Mostar. Next.js 15 App Router, React 19, plain CSS, MDX case studies. Code comments are in Croatian. `SEO_IMPLEMENTATION.md` is the SEO brief; `docs/seo/` records what was done and why.

## Commands

- `npm run dev`: dev server
- `npm run typecheck`: the build skips type errors, so run this yourself
- `npm run seo:audit -- <url>`: crawls a running site, exits 1 on errors (default `http://localhost:3000`). Run it against a production build; add `--external` to check outbound links
- `npm run lint` does not work: eslint is not installed
- Do not run a build inside the project directory unless the owner asks. Build in a copy

## Where things live

- `src/i18n/routes.ts`: every translated page and its URL in EN, HR and DE. Start here for a new page
- `src/content/`: all copy. `services/{en,hr,de}.ts`, `home.ts`, `pages.ts`, `ui.ts` are translated; `site.ts` is shared
- `src/components/pages.tsx`: page templates. `src/lib/seo.ts`: metadata. `src/lib/schema.ts`: JSON-LD
- `src/app/(en)`, `(hr)`, `(de)`: one root layout per language, so `<html lang>` is right
- `content/work/*.mdx`: case studies in English; `content/work/{hr,de}/<slug>.mdx` hold the translated text (title, summary, role, metrics, body), everything else comes from the English file. Add all three for a new project, or it shows in English on `/hr` and `/de`. `content/insights/*.mdx`: articles; `draft: true` keeps them out of the build. `/insights` is a 404 until one is published

## SEO rules

1. **Facts only.** No invented clients, numbers, reviews, ratings, addresses, certificates or partnerships. If something is unknown, add it to `docs/seo/MANUAL_ACTIONS.md`. Say "I" or "studio", never imply a team.
2. **Metadata** comes from the page's content entry through `metadataFor`. Unique title and description per page.
3. **Canonicals** are absolute and use `https://www.dumancic.dev`. Change the host only in `SITE_URL`.
4. **Translations.** A key in `routes` needs all three languages. hreflang, sitemap and the language switcher follow from it. `src/i18n/remember.ts` sends visitors from English URLs to their chosen language, or their browser language if they never chose. Never redirect away from `/hr` or `/de`, and never by IP or on the server. Write HR and DE naturally.
5. **Structured data** must match visible text and reuse the `#organization`, `#toni` and `#website` ids. No LocalBusiness while there are no premises, no reviews or ratings, no FAQPage.
6. **URLs are permanent.** When one changes, add a 308 in `next.config.mjs` and to the redirect check in the audit script.
7. **Internal links.** Every indexable page needs a link from another page. Services link to case studies through `proof`, and case studies link back automatically.
8. **Indexability.** Only the Vercel production deploy is indexable. Drafts and API routes stay out of the sitemap. Set `lastmod` only from a real content date.
9. **AI crawlers.** Search and user-request bots are open. Training bots are blocked in `src/app/robots.ts`; changing that is the owner's decision.
10. **Images.** WebP up to 1920px in `images`, the original PNG/JPG in `image` for social cards. Set width, height and a useful `alt`.
11. **Accessibility.** One H1, no skipped heading levels, text contrast at least 4.5:1, no link inside a link, content visible without JavaScript.
