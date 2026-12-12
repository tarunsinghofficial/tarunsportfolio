import type { Metadata } from "next";
import SiteHeader from "../components/site/SiteHeader";
import SiteFooter from "../components/site/SiteFooter";
import { uses } from "../content/site";

export const metadata: Metadata = {
  title: "Uses",
  description: "The editor, AI agents, writing tools and stack Tarun Singh uses day to day.",
  alternates: { canonical: "/uses" },
};

export default function UsesPage() {
  return (
    <>
      <SiteHeader active="uses" />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-8">
        <p className="mb-6 font-mono text-sm text-muted">$ brew list --installed-on-request</p>
        <h1 className="text-[clamp(56px,10vw,140px)] font-semibold leading-[0.95] tracking-[-0.045em]">
          Uses<span className="text-accent">.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-body">
          The tools I actually reach for when I write code and articles. No affiliate links.
        </p>

        <div className="mt-16 space-y-16">
          {uses.map((group) => (
            <section key={group.group} aria-labelledby={`uses-${group.group}`}>
              <h2 id={`uses-${group.group}`} className="mb-4 font-mono text-sm text-accent">
                ## {group.group}
              </h2>
              <ul className="border-b border-line">
                {group.items.map((item) => (
                  <li key={item.name} className="flex flex-wrap items-baseline gap-x-12 gap-y-2 border-t border-line py-6">
                    <span className="flex-[1_1_240px] text-[clamp(22px,2.2vw,28px)] font-semibold tracking-[-0.015em]">
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noreferrer" className="hover:text-accent">
                          {item.name}
                        </a>
                      ) : (
                        item.name
                      )}
                    </span>
                    <span className="min-w-0 flex-[999_1_480px] text-lg text-body">{item.note}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
