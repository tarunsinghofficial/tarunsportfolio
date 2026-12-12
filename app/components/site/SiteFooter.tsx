import { BLOG_URL, socials } from "@/app/content/site";

export default function SiteFooter() {
  const links = [
    { href: socials.github, label: "github" },
    { href: socials.linkedin, label: "linkedin" },
    { href: socials.x, label: "x" },
    { href: socials.youtube, label: "youtube" },
    { href: socials.topmate, label: "topmate" },
    { href: `${BLOG_URL}/feed.xml`, label: "rss" },
  ];
  return (
    <footer className="mx-auto max-w-6xl px-5 pb-12 sm:px-8">
      <div className="flex flex-wrap justify-between gap-4 border-t border-line pt-6 font-mono text-[13px] text-muted">
        <span>© {new Date().getFullYear()} Tarun Singh · built with Next.js, no trackers</span>
        <nav aria-label="Elsewhere" className="flex flex-wrap gap-x-4 gap-y-2">
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="hover:text-accent">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
