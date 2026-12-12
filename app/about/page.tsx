import type { Metadata } from "next";
import Image from "next/image";
import SiteHeader from "../components/site/SiteHeader";
import SiteFooter from "../components/site/SiteFooter";
import SectionHeading from "../components/site/SectionHeading";
import avatar from "../../public/avatar.webp";
import { achievements, education, papers, socials } from "../content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Background, education, recognition and research papers of Tarun Singh.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader active="about" />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-8">
        <p className="mb-6 font-mono text-sm text-muted">$ whoami</p>
        <div className="flex flex-wrap items-end gap-x-16 gap-y-10">
          <div className="min-w-0 flex-[999_1_560px]">
            <h1 className="text-[clamp(56px,10vw,140px)] font-semibold leading-[0.95] tracking-[-0.045em]">
              About<span className="text-accent">.</span>
            </h1>
            <div className="mt-10 max-w-3xl space-y-5 text-xl leading-relaxed text-body">
              <p>
                I&apos;m a full-stack AI engineer at Health Catalyst, where I&apos;m building a value-based care analytics
                platform from scratch. Before that I was the founding engineer on OneBusAway Wayfinder, which took me from unpaid intern
                to Google Summer of Code 2026 contributor.
              </p>
              <p>
                I&apos;ve also been writing about software since college: 700+ articles for publications like AppSignal,
                freeCodeCamp and GeeksforGeeks, read over 2.5 million times. I make YouTube videos for students looking
                for internships and open-source programs, and I mentor GSoC hopefuls.
              </p>
            </div>
          </div>
          <Image
            src={avatar}
            alt="Tarun Singh"
            width={280}
            height={280}
            placeholder="blur"
            className="flex-[0_0_auto] rounded-xl border border-line bg-card"
          />
        </div>

        <section className="pt-28">
          <SectionHeading title="Education" />
          <ul className="border-b border-line">
            {education.map((e) => (
              <li key={e.degree} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-t border-line py-6">
                <span className="text-[clamp(20px,2vw,26px)] font-medium">
                  {e.degree} <span className="text-muted">· {e.school}</span>
                </span>
                <span className="font-mono text-sm text-muted">
                  {e.years} · {e.score}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="pt-28">
          <SectionHeading title="Recognition" />
          <ul className="border-b border-line">
            {achievements.map((a) => (
              <li key={a} className="border-t border-line py-5 text-lg text-body">
                <span aria-hidden="true" className="mr-3 font-mono text-accent">+</span>
                {a}
              </li>
            ))}
          </ul>
        </section>

        <section className="pt-28">
          <SectionHeading title="Papers" />
          <ul className="border-b border-line">
            {papers.map((p) => (
              <li key={p.title} className="border-t border-line">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-6 hover:text-accent"
                >
                  <span className="text-[clamp(20px,2vw,26px)] font-medium">{p.title}</span>
                  <span className="font-mono text-sm text-muted">
                    {p.venue} · {p.year}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="pt-28">
          <a href={`mailto:${socials.email}`} className="text-[clamp(40px,6vw,88px)] font-semibold leading-none tracking-[-0.04em] hover:text-accent">
            Say hi <span className="text-accent">→</span>
          </a>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
