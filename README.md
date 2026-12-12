# devtarun.com

Portfolio and blog of Tarun Singh. Next.js 16 (App Router), Tailwind CSS v4, MDX. Every page is statically generated.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

The blog is served from `blog.devtarun.com` by `middleware.ts`. Locally, open it at `http://blog.localhost:3000`.
`localhost:3000/blog` redirects to the production blog.

## Edit content

There is no CMS. Everything lives in the repo:

| What | Where |
| --- | --- |
| Profile, socials, stats, experience, open source, projects, testimonials, education | `app/content/site.ts` |
| /now page | `now` in `app/content/site.ts` (bump `updated`) |
| /uses page | `uses` in `app/content/site.ts` |
| Blog posts | `content/blog/*.mdx` |

Never add a phone number to `site.ts`: everything in it is public.

## Theme

Colours and fonts are Tailwind theme tokens in `app/globals.css` (`paper`, `ink`, `body`, `muted`, `line`, `accent`, `accent-deep`, `accent-soft`).
Fonts are Geist and Geist Mono, loaded with `next/font`.
