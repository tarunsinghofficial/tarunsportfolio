# devtarun.com: project guide

Portfolio and blog of Tarun Singh. Read this first before changing or redesigning anything.

## Stack and deployment

- Next.js 16 (App Router, server components), React 19, Tailwind CSS v4, MDX via `next-mdx-remote`, TypeScript.
- Hosted on Vercel. **Pushing to `master` deploys production.** `main` is an abandoned 2025 branch: never deploy from it or merge it in, even though GitHub lists it as the default branch.
- Every page is statically generated. The homepage revalidates daily (`revalidate = 86400`) so the "x mos" duration on the current role stays accurate.
- Vercel Analytics is the only third-party script.
- `npm run build` must pass, and `npm run lint` must report no errors, before pushing. Three lint warnings already existed before the redesign: an unused `e` in `app/api/og/route.ts`, `<img>` without `alt` in the post OG image, and an unused `recent` in `BlogHeroSection.tsx`.

## Domains and routing (`middleware.ts`)

- `devtarun.com` serves the portfolio: `/`, `/about`, `/writing`, `/now`, `/uses`.
- `blog.devtarun.com` serves the blog. Middleware rewrites `blog.devtarun.com/<path>` to `/blog/<path>` internally.
- On the main domain, `/blog*` 308-redirects to `blog.devtarun.com`, including on localhost. To see the blog locally, open `http://blog.localhost:3000`.
- Portfolio routes requested on the blog subdomain redirect back to the main domain. **When you add a portfolio page, add it to `portfolioRoutes` in `middleware.ts` and to `app/sitemap.ts`.**
- Links from the portfolio to the blog use absolute `BLOG_URL` (in `app/content/site.ts`), never `/blog/...`.

## Where content lives (no CMS)

Notion was removed in December 2026. Everything is in the repo:

| Content | File |
| --- | --- |
| Profile, socials, resume link, hero stats | `app/content/site.ts` (`profile`, `socials`, `stats`) |
| Experience ("Changelog") | `experience` in `site.ts`. `from`/`to` use `YYYY-MM`; `to: "present"` marks the current role and turns it green |
| Open source | `openSource` in `site.ts` |
| Projects | `featuredProjects` (3 cards) and `archiveProjects` (collapsed list) in `site.ts` |
| Testimonials ("Kind words") | `testimonials` in `site.ts`. Real, named quotes carried over from the old Notion data; the homepage shows the first 4 |
| External articles | `platforms` and `writingProfiles` in `site.ts` |
| /now | `now` in `site.ts`. Bump `updated` whenever it changes |
| /uses | `uses` in `site.ts` |
| Education, recognition, papers (for /about) | `education`, `achievements`, `papers` in `site.ts` |
| Blog posts | `content/blog/*.mdx`, read by `app/lib/mdx.ts` |

### What updates automatically

- **Blog posts are automatic.** The homepage "latest on the blog" list and `/writing#blog` read the MDX files at build time.
- **External platforms are manual.** freeCodeCamp, AppSignal, HackerNoon, dev.to and Medium are hand-maintained arrays. Each platform's count is `articles.length`, and the dev.to follower count is static text in `stat`. To refresh them:
  - dev.to: `curl -s "https://dev.to/api/articles?username=tarunsinghofficial&per_page=1000"` (JSON with `title`, `url`, `published_at`). The follower count is on the profile page.
  - Medium: `curl -sL https://medium.com/feed/@tarunsingh24` (RSS; only returns the latest ~10 items).
  - freeCodeCamp: `https://www.freecodecamp.org/news/author/tarunsinghofficial/`
  - AppSignal: posts live in the `appsignal/appsignal-web` repo under `apps/blog/data/posts/`, and public URLs look like `https://blog.appsignal.com/YYYY/MM/DD/<slug>.html`. **Only list posts whose `author:` frontmatter is "Tarun Singh".** Most of his PRs in that repo publish posts credited to other authors, so don't list or count those, and don't count `appsignal-web` as open source.
  - HackerNoon and daily.dev have no usable feed; update them by hand.
- The resume is a Google Drive link in `socials.resume`.

## Content rules (decided by Tarun, December 2026)

- **Never publish a phone number** anywhere: site, metadata, resume link.
- Title: **"Full-stack AI engineer"**. Never plain "AI engineer": he considers himself on the full-stack path. His job title is SDE at Health Catalyst (no "Associate").
- Describe the Health Catalyst work in general terms: **building a value-based care analytics platform from scratch**. Don't mention HCC, RAF or risk adjustment, and don't copy resume bullets verbatim; write in a plain first-person voice.
- Write Google Summer of Code as "Google Summer of Code (GSoC)" in titles.
- Use verifiable numbers only: 80+ merged Wayfinder PRs, 700+ articles, 2.5M+ reads, top 2.4% in LeetCode Biweekly 162. Don't invent stats, quotes or experience details; leave a clear placeholder and ask instead.

## Design system ("Changelog", chosen December 2026)

Picked from three directions (A Changelog, B Editorial, C README). The design canvas is at https://claude.ai/artifact/VTGyqavf89GP81tqmsVJcX.

- **Look:** warm paper background, ink text, one emerald accent. Light only, no dark mode. Very large type, developer flavour through monospace labels and fake shell commands (`$ git log --career`, `tarun@devtarun:~$`).
- **Tokens** (Tailwind theme in `app/globals.css`): `paper #f7f6f2`, `card #fff`, `ink #16161a`, `body #3a3a35`, `muted #5e5e57`, `line #dedcd3`, `accent #0b7a55`, `accent-deep #0b5e42`, `accent-soft #e7f2ec`, `accent-on-ink #7fd1ae` (accent text on the dark Wayfinder card). Use these classes (`bg-paper`, `text-muted`, `border-line`…) instead of raw zinc/emerald colours; `emerald-500/600` fail contrast on paper.
- **Fonts:** Geist (`font-sans`) and Geist Mono (`font-mono`) via `next/font/google`, self-hosted at build time.
- **Type scale:** page titles use `clamp(56px,10vw,140px)` with a green full stop; section headings use `SectionHeading` (`clamp(40px,5vw,72px)`); hero `clamp(40px,6vw,92px)`.
- **Layout:** `max-w-6xl` container, `px-5 sm:px-8`. Rows separated by `border-line` rules. Two-column rows use wrapping flex (`flex-[1_1_200px]` label + `flex-[999_1_560px] min-w-0` content) so they stack on phones without media queries.
- **No animation libraries** (sparkles, particles, three.js and `motion` were removed on purpose). The only motion is CSS smooth scrolling, which is disabled under `prefers-reduced-motion`. Keep pages server components with no client JS unless a feature needs it; the "older projects" toggle is a native `<details>`.
- Shared components are in `app/components/site/`: `SiteHeader` (pass `external` when rendering on the blog subdomain, and `active` for the current page), `SiteFooter`, `SectionHeading`.
- The blog (`app/blog`, `app/components/blog`) uses the same header and tokens. Its card/grid components still come from the earlier blog design; `components/ui/tabs.tsx` (Radix) is used by the blog landing pages.
- Not yet restyled: the per-post OG image (`app/blog/[category]/[slug]/opengraph-image.tsx`) still uses the old dark design. The site OG image (`app/opengraph-image.tsx`) matches the new theme.

## Checking changes visually

- `npm run build && npm run start -- -p 3100`, then screenshot with headless Chrome: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --window-size=1440,1000 --screenshot=out.png http://localhost:3100/`
- Headless Chrome won't lay out narrower than 500px, so a `--window-size=390,...` shot is a cropped 500px layout, not a phone. To check a real phone width, load the page in a `390px`-wide `<iframe>` inside a local HTML file and screenshot that.
