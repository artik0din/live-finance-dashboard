import Link from "next/link";

const NAV_LINKS = [
  { href: "/", label: "Dashboard" },
  { href: "/markets", label: "Markets" },
  { href: "/calendar", label: "Calendar" },
  { href: "/news", label: "News" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-(--color-border) bg-background/80 backdrop-blur sticky top-0 z-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-(--color-accent)" />
          <span className="tracking-tight">Live Finance</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-(--color-muted) hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <a
          href="https://github.com/artik0din/live-finance-dashboard"
          target="_blank"
          rel="noreferrer noopener"
          className="text-xs font-mono text-(--color-muted) hover:text-foreground"
        >
          GitHub →
        </a>
      </div>
    </header>
  );
}
