import { Link } from "@tanstack/react-router";
import { collections } from "@/lib/portfolio";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6">
        <Link to="/" className="font-display text-xl tracking-tight text-foreground">
          Dexon<span className="text-muted-foreground">.</span>
        </Link>
        <nav aria-label="Collections" className="hidden items-center gap-1 md:flex">
          {collections.map((c) => (
            <Link
              key={c.slug}
              to="/collections/$slug"
              params={{ slug: c.slug }}
              className="rounded-full px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              activeProps={{ className: "bg-muted !text-foreground" }}
            >
              {c.short}
            </Link>
          ))}
        </nav>
        <Link
          to="/about"
          className="rounded-full bg-foreground px-4 py-1.5 text-sm text-background transition-opacity hover:opacity-85"
        >
          Contact
        </Link>
      </div>
      <nav
        aria-label="Collections"
        className="no-scrollbar flex gap-1 overflow-x-auto px-4 pb-3 md:hidden"
      >
        {collections.map((c) => (
          <Link
            key={c.slug}
            to="/collections/$slug"
            params={{ slug: c.slug }}
            className="shrink-0 rounded-full border border-border px-3.5 py-1 text-sm text-muted-foreground"
            activeProps={{ className: "bg-foreground !text-background border-foreground" }}
          >
            {c.short}
          </Link>
        ))}
      </nav>
    </header>
  );
}
