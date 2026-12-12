import SiteHeader from "./components/site/SiteHeader";
import SiteFooter from "./components/site/SiteFooter";
import SectionHeading from "./components/site/SectionHeading";
import { getAllPosts } from "./lib/mdx";
import { durationLabel, formatMonth, formatYM } from "./lib/dates";
import {
  BLOG_URL,
  archiveProjects,
  experience,
  featuredProjects,
  openSource,
  platforms,
  profile,
  socials,
  stats,
  testimonials,
} from "./content/site";

// Re-render daily so the "x mos" duration on the current role stays accurate.
export const revalidate = 86400;

export default function Home() {
  const posts = getAllPosts().slice(0, 4);
  const externalCount = platforms.reduce((n, p) => n + p.articles.length, 0);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Hero */}
        <section className="pb-16 pt-20 sm:pb-20 sm:pt-24">
          <p className="mb-8 font-mono text-sm text-muted">{"// " + profile.tagline}</p>
          <h1 className="max-w-[1150px] text-[clamp(40px,6vw,92px)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Full-stack AI engineer. <span className="text-muted">I build healthcare analytics at</span>{" "}
            <span className="text-accent">Health Catalyst</span>
            <span className="text-muted">, ship open source, and write for</span>{" "}
            <span className="text-accent">2.5M+ readers</span>
            <span className="text-muted">.</span>
          </h1>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <span className="inline-flex max-w-full items-center gap-2.5 rounded-2xl border border-line bg-card px-4 py-2.5 font-mono text-[13px] sm:rounded-full sm:text-sm">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />
              {profile.status.join(" · ")}
            </span>
            <a
              href={socials.resume}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-ink px-5 py-3 text-[17px] font-medium text-paper hover:bg-accent-deep"
            >
              Resume ↗
            </a>
            <a href={socials.github} target="_blank" rel="noreferrer" className="border-b border-ink text-[17px] hover:border-accent hover:text-accent">
              GitHub
            </a>
            <a href={socials.linkedin} target="_blank" rel="noreferrer" className="border-b border-ink text-[17px] hover:border-accent hover:text-accent">
              LinkedIn
            </a>
            <a href={BLOG_URL} className="border-b border-ink text-[17px] hover:border-accent hover:text-accent">
              Blog
            </a>
          </div>
        </section>

        {/* Stats */}
        <section aria-label="At a glance" className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-7 pr-4 ${i % 2 === 1 ? "border-l border-line pl-5" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-5" : ""}`}
            >
              <div className="text-[clamp(36px,4vw,56px)] font-semibold leading-none tracking-[-0.03em]">{s.value}</div>
              <div className="mt-2 font-mono text-[13px] text-muted">{s.label}</div>
            </div>
          ))}
        </section>

        {/* Experience */}
        <section className="pt-28">
          <SectionHeading id="work" title="Changelog" aside="$ git log --career" />
          <ol className="border-b border-line">
            {experience.map((role) => (
              <li key={role.title + role.org} className="flex flex-wrap gap-x-12 gap-y-4 border-t border-line py-10">
                <div className={`flex-[1_1_200px] font-mono text-sm ${role.to === "present" ? "text-accent" : "text-muted"}`}>
                  {role.to === "present" && <span aria-hidden="true">● </span>}
                  {formatYM(role.from)} → {formatYM(role.to)}
                  <br />
                  <span className="text-muted">
                    {durationLabel(role.from, role.to)} · {role.location}
                  </span>
                </div>
                <div className="min-w-0 flex-[999_1_560px]">
                  <h3 className="text-[clamp(24px,2.4vw,32px)] font-semibold leading-tight tracking-[-0.02em]">
                    {role.title}, {role.org}
                  </h3>
                  {role.points.length > 0 && (
                    <ul className="mt-5 list-disc space-y-2 pl-5 text-lg leading-relaxed text-body">
                      {role.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                  {role.tags && (
                    <ul className="mt-5 flex flex-wrap gap-2 font-mono text-[13px]" aria-label="Stack">
                      {role.tags.map((t) => (
                        <li key={t} className="rounded bg-accent-soft px-2.5 py-1 text-accent-deep">
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Open source */}
        <section className="pt-28">
          <SectionHeading id="oss" title="Open source" aside="$ gh pr list --merged" />
          <div className="grid gap-6 lg:grid-cols-3">
            <a
              href={openSource.featured.href}
              target="_blank"
              rel="noreferrer"
              className="group block rounded-xl bg-ink p-8 text-paper sm:p-10 lg:col-span-2"
            >
              <div className="font-mono text-[13px] text-accent-on-ink">
                {openSource.featured.repo} · {openSource.featured.role}
              </div>
              <div className="mt-4 text-[clamp(28px,3vw,40px)] font-semibold leading-tight tracking-[-0.02em]">
                {openSource.featured.headline}
              </div>
              <div className="mt-6 font-mono text-sm text-[#BDBDB5] group-hover:text-paper">{openSource.featured.meta} →</div>
            </a>
            <div className="rounded-xl border border-line bg-card p-8">
              <div className="font-mono text-[13px] text-muted">also merged into</div>
              <ul className="mt-4 space-y-2 break-all font-mono text-[15px]">
                {openSource.others.map((o) => (
                  <li key={o.repo}>
                    <a href={o.href} target="_blank" rel="noreferrer" className="hover:text-accent">
                      {o.repo}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Writing */}
        <section className="pt-28">
          <SectionHeading
            id="writing"
            title="Writing"
            aside={
              <a href="/writing" className="border-b border-ink text-ink hover:text-accent">
                all writing →
              </a>
            }
          />
          <p className="-mt-6 mb-6 font-mono text-sm text-muted">## latest on the blog</p>
          <ul className="border-b border-line">
            {posts.map((post) => (
              <li key={post.slug} className="border-t border-line">
                <a
                  href={`${BLOG_URL}/${post.category}/${post.slug}`}
                  className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-7 hover:text-accent"
                >
                  <span className="flex-[999_1_480px] text-[clamp(20px,2vw,26px)] font-medium tracking-[-0.01em]">{post.title}</span>
                  <span className="font-mono text-sm text-muted">
                    {post.category} · {formatMonth(post.date)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a href={BLOG_URL} className="mt-6 inline-block font-mono text-sm text-accent hover:text-accent-deep">
            → read the blog
          </a>

          <p className="mb-6 mt-16 font-mono text-sm text-muted">
            ## also published on <span className="text-ink">· {externalCount} articles</span>
          </p>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {platforms.map((p) => (
              <li key={p.id}>
                <a
                  href={`/writing#${p.id}`}
                  className="flex h-full flex-col rounded-xl border border-line bg-card p-5 hover:border-accent"
                >
                  <span className="text-xl font-semibold tracking-[-0.01em]">{p.name}</span>
                  <span className="mt-auto pt-4 font-mono text-[13px] text-muted">
                    {p.articles.length} {p.articles.length === 1 ? "article" : "articles"}
                    {p.stat && (
                      <>
                        <br />
                        {p.stat}
                      </>
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Projects */}
        <section className="pt-28">
          <SectionHeading id="projects" title="Projects" aside="$ ls ~/projects" />
          <div className="grid gap-6 md:grid-cols-3">
            {featuredProjects.map((p) => (
              <a
                key={p.name}
                href={p.live ?? p.repo}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col rounded-xl border border-line bg-card p-8 hover:border-accent"
              >
                <span className="font-mono text-[13px] text-accent">~/{p.name}</span>
                <span className="mt-3 text-[22px] font-semibold leading-snug tracking-[-0.01em]">{p.summary}</span>
                <span className="mt-auto pt-6 font-mono text-[13px] text-muted">{p.stack.join(" · ")}</span>
              </a>
            ))}
          </div>
          <details className="group mt-8">
            <summary className="cursor-pointer list-none font-mono text-sm text-muted hover:text-accent">
              <span className="group-open:hidden">+ show {archiveProjects.length} older projects</span>
              <span className="hidden group-open:inline">− hide older projects</span>
            </summary>
            <ul className="mt-4 border-b border-line">
              {archiveProjects.map((p) => (
                <li key={p.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-line py-4">
                  <span>
                    <span className="font-medium">{p.name}</span> <span className="text-muted">· {p.summary}</span>
                  </span>
                  <span className="flex gap-4 font-mono text-[13px]">
                    {p.repo && (
                      <a href={p.repo} target="_blank" rel="noreferrer" className="text-muted hover:text-accent">
                        code
                      </a>
                    )}
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" className="text-muted hover:text-accent">
                        live
                      </a>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </details>
        </section>

        {/* Testimonials */}
        <section className="pt-28">
          <SectionHeading title="Kind words" />
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.slice(0, 4).map((t) => (
              <figure key={t.name} className="rounded-xl border border-line bg-card p-8">
                <blockquote className="text-xl leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="mt-5 font-mono text-[13px] text-muted">
                  {t.name} · {t.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="pb-16 pt-36">
          <p className="mb-6 font-mono text-sm text-muted">$ echo &quot;say hi&quot;</p>
          <a
            href={`mailto:${socials.email}`}
            className="block text-[clamp(48px,8vw,128px)] font-semibold leading-none tracking-[-0.04em] hover:text-accent"
          >
            Let&apos;s talk <span className="text-accent">→</span>
          </a>
          <p className="mt-8 max-w-2xl text-lg text-body">
            Open to engineering roles, technical writing, and open-source collaboration. Students: I mentor for GSoC and
            open source on{" "}
            <a href={socials.topmate} target="_blank" rel="noreferrer" className="border-b border-ink hover:text-accent">
              Topmate
            </a>
            .
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
