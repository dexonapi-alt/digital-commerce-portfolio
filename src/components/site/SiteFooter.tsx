import { Link } from "@tanstack/react-router";
import { collections, owner } from "@/lib/portfolio";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-4xl leading-tight tracking-tight text-foreground md:text-5xl">
            Have something <em className="text-muted-foreground">worth building?</em>
          </p>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm text-foreground underline-offset-4 hover:underline">
            Get in touch →
          </Link>
        </div>
        <div>
          <p className="eyebrow">Collections</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {collections.map((c) => (
              <li key={c.slug}>
                <Link to="/collections/$slug" params={{ slug: c.slug }} className="text-muted-foreground transition-colors hover:text-foreground">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Elsewhere</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href={`mailto:${owner.email}`} className="text-muted-foreground transition-colors hover:text-foreground">
                {owner.email}
              </a>
            </li>
            <li>
              <a href={owner.github} target="_blank" rel="noreferrer" className="text-muted-foreground transition-colors hover:text-foreground">
                GitHub ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 pb-10 text-xs text-muted-foreground">© {owner.name}</div>
    </footer>
  );
}
