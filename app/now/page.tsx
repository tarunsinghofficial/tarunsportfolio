import type { Metadata } from "next";
import SiteHeader from "../components/site/SiteHeader";
import SiteFooter from "../components/site/SiteFooter";
import { now } from "../content/site";

export const metadata: Metadata = {
  title: "Now",
  description: "What Tarun Singh is working on right now.",
  alternates: { canonical: "/now" },
};

export default function NowPage() {
  const updated = new Date(now.updated).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <>
      <SiteHeader active="now" />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-8">
        <p className="mb-6 font-mono text-sm text-muted">$ cat now.md</p>
        <h1 className="text-[clamp(56px,10vw,140px)] font-semibold leading-[0.95] tracking-[-0.045em]">
          Now<span className="text-accent">.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-body">
          What I&apos;m focused on at the moment. If you&apos;re reading this months later, it&apos;s probably out of
          date: ping me.
        </p>
        <p className="mt-4 font-mono text-sm text-accent">
          <time dateTime={now.updated}>updated {updated}</time>
        </p>

        <dl className="mt-16 border-b border-line">
          {now.items.map((item) => (
            <div key={item.label} className="flex flex-wrap gap-x-12 gap-y-3 border-t border-line py-10">
              <dt className="flex-[1_1_200px] font-mono text-sm text-muted">{item.label}</dt>
              <dd className="min-w-0 flex-[999_1_560px] text-[clamp(22px,2.4vw,32px)] font-medium leading-snug tracking-[-0.015em]">
                {item.text}
                {item.href && (
                  <>
                    {" "}
                    <a href={item.href} target="_blank" rel="noreferrer" className="text-accent hover:text-accent-deep">
                      ↗
                    </a>
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-10 font-mono text-[13px] text-muted">
          A /now page, inspired by{" "}
          <a href="https://nownownow.com/about" target="_blank" rel="noreferrer" className="border-b border-muted hover:text-accent">
            nownownow.com
          </a>
          .
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
