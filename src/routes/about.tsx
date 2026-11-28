import { createFileRoute, Link } from "@tanstack/react-router";
import portrait from "@/assets/dexon_portrait.webp.asset.json";
import { collections, owner } from "@/lib/portfolio";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About & contact — Dexon" },
      { name: "description", content: "Dexon Cabreros builds storefronts, websites, business platforms and AI software." },
      { property: "og:title", content: "About & contact — Dexon" },
      { property: "og:description", content: "Storefronts, websites, business platforms and AI software." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <section className="mx-auto grid max-w-7xl gap-16 px-6 py-20 md:grid-cols-[1fr_1.2fr] md:py-32">
      <Reveal>
        <img src={portrait.url} alt="Portrait of Dexon Cabreros" fetchPriority="high" className="aspect-[4/5] w-full rounded-2xl object-cover" />
      </Reveal>
      <Reveal delay={120} className="md:pt-12">
        <p className="eyebrow">About</p>
        <h1 className="mt-6 font-display text-6xl leading-[0.95] tracking-tight text-foreground md:text-7xl">{owner.name}</h1>
        <p className="mt-8 max-w-md text-lg text-muted-foreground">
          I design and build digital products — storefronts, websites, business platforms and AI-powered software.
        </p>
        <ul className="mt-10 max-w-md divide-y divide-border border-y border-border">
          {collections.map((c) => (
            <li key={c.slug} className={c.theme}>
              <Link to="/collections/$slug" params={{ slug: c.slug }} className="flex items-center justify-between py-3.5 text-sm text-foreground hover:text-tint-ink">
                <span><span className="mr-4 text-tint-ink">{c.index}</span>{c.name}</span>
                <span>→</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-14">
          <p className="eyebrow">Contact</p>
          <a href={`mailto:${owner.email}`} className="mt-4 block font-display text-3xl text-foreground underline-offset-4 hover:underline md:text-4xl">
            {owner.email}
          </a>
          <a href={owner.github} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-sm text-muted-foreground hover:text-foreground">
            GitHub ↗
          </a>
        </div>
      </Reveal>
    </section>
  );
}
