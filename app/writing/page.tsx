import type { Metadata } from "next";
import SiteHeader from "../components/site/SiteHeader";
import SiteFooter from "../components/site/SiteFooter";
import { getAllPosts } from "../lib/mdx";
import { formatMonth } from "../lib/dates";
import { BLOG_URL, platforms, writingProfiles, type Article } from "../content/site";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Articles by Tarun Singh on freeCodeCamp, AppSignal, HackerNoon, dev.to, Medium and his own blog: AI agents, observability, web development and open source.",
  alternates: { canonical: "/writing" },
};

function ArticleList({ articles, external = true }: { articles: Article[]; external?: boolean }) {
  return (
    <ul className="border-b border-line">
      {articles.map((a) => (
        <li key={a.href} className="border-t border-line">
          <a
            href={a.href}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-5 hover:text-accent"
          >
            <span className="min-w-0 flex-[999_1_480px] text-[clamp(18px,1.8vw,22px)] font-medium tracking-[-0.01em]">{a.title}</span>
            <time dateTime={a.date} className="font-mono text-[13px] text-muted">
              {formatMonth(a.date)}
            </time>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function WritingPage() {
  const blogPosts: Article[] = getAllPosts().map((p) => ({
    title: p.title,
    href: `${BLOG_URL}/${p.category}/${p.slug}`,
    date: p.date,
  }));
  const sections = [
    { id: "blog", name: "devtarun.com blog", profile: BLOG_URL, stat: undefined, articles: blogPosts, external: false },
    ...platforms.map((p) => ({ ...p, external: true })),
  ];
  const total = sections.reduce((n, s) => n + s.articles.length, 0);

  return (
    <>
      <SiteHeader active="writing" />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-8">
        <p className="mb-6 font-mono text-sm text-muted">$ ls ~/writing</p>
        <h1 className="text-[clamp(56px,10vw,140px)] font-semibold leading-[0.95] tracking-[-0.045em]">
          Writing<span className="text-accent">.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-body">
          700+ articles and 2.5M+ reads since 2020. Below are the {total} most recent, grouped by where they were
          published: AI agents, observability, web development and open source.
        </p>

        <nav aria-label="Platforms" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="text-ink hover:text-accent">
              #{s.id}
            </a>
          ))}
        </nav>

        <div className="mt-16 space-y-20">
          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`h-${s.id}`} className="scroll-mt-6">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
                <h2 id={`h-${s.id}`} className="text-[clamp(32px,4vw,52px)] font-semibold tracking-[-0.03em]">
                  {s.name}
                </h2>
                <span className="font-mono text-sm text-muted">
                  {s.articles.length} {s.articles.length === 1 ? "article" : "articles"}
                  {s.stat && ` · ${s.stat}`} ·{" "}
                  <a href={s.profile} target="_blank" rel="noreferrer" className="text-accent hover:text-accent-deep">
                    profile ↗
                  </a>
                </span>
              </div>
              <ArticleList articles={s.articles} external={s.external} />
            </section>
          ))}

          <section aria-labelledby="h-elsewhere">
            <h2 id="h-elsewhere" className="mb-4 text-[clamp(32px,4vw,52px)] font-semibold tracking-[-0.03em]">
              Elsewhere
            </h2>
            <ul className="border-b border-line">
              {writingProfiles.map((p) => (
                <li key={p.href} className="border-t border-line">
                  <a href={p.href} target="_blank" rel="noreferrer" className="block py-5 text-[clamp(18px,1.8vw,22px)] font-medium hover:text-accent">
                    {p.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
