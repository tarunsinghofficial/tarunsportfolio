import Link from "next/link";
import { BLOG_URL, SITE_URL } from "@/app/content/site";

type Props = {
  /** Set when rendered on the blog subdomain so portfolio links point back to the main site. */
  external?: boolean;
  active?: "blog" | "writing" | "now" | "uses" | "about";
};

export default function SiteHeader({ external = false, active }: Props) {
  const base = external ? SITE_URL : "";
  const links = [
    { href: `${base}/about`, label: "about", key: "about" },
    { href: `${base}/#work`, label: "work" },
    { href: `${base}/#oss`, label: "open-source" },
    { href: `${base}/writing`, label: "writing", key: "writing" },
    { href: BLOG_URL, label: "blog", key: "blog" },
    { href: `${base}/#projects`, label: "projects" },
    { href: `${base}/now`, label: "/now", key: "now" },
    { href: `${base}/uses`, label: "/uses", key: "uses" },
    { href: `${base}/#contact`, label: "contact" },
  ];

  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-6 sm:px-8">
        <Link href={base || "/"} className="font-mono text-[15px] font-medium text-ink hover:text-accent">
          tarun@devtarun<span className="text-accent">:~$</span>
        </Link>
        <nav aria-label="Main" className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              aria-current={l.key && l.key === active ? "page" : undefined}
              className={l.key && l.key === active ? "text-accent" : "text-ink hover:text-accent"}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
