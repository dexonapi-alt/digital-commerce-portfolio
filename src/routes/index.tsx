import { createFileRoute, Link } from "@tanstack/react-router";
import portrait from "@/assets/dexon_portrait.webp.asset.json";
import { collections, projectsIn, getProject, type Collection } from "@/lib/portfolio";
import { Reveal } from "@/components/site/Reveal";
import { Screen } from "@/components/site/Screen";
import { ProjectCard } from "@/components/site/ProjectCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dexon — Digital products & connected systems" },
      { name: "description", content: "Storefronts, websites, business platforms and AI software — a curated collection of work by Dexon Cabreros." },
      { property: "og:title", content: "Dexon — Digital products & connected systems" },
      { property: "og:description", content: "Storefronts, websites, business platforms and AI software." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const forme = getProject("forme-headwear")!;
  const everloom = getProject("everloom")!;
  const qualify = getProject("qualifyflow")!;
  const pocket = getProject("pocketflow")!;
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-24 pt-20 md:pt-32">
        <Reveal>
          <p className="eyebrow">Dexon Cabreros · Selected work</p>
          <h1 className="mt-6 max-w-4xl font-display text-6xl leading-[0.95] tracking-tight text-foreground md:text-8xl">
            Digital products, <em className="text-muted-foreground">and the systems that connect them.</em>
          </h1>
          <p className="mt-8 max-w-md text-lg text-muted-foreground">Storefronts, websites and software — designed with care, built to be used.</p>
          <a href="#collections" className="mt-10 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm text-background transition-opacity hover:opacity-85">
            Explore the work ↓
          </a>
        </Reveal>

        <Reveal delay={150} className="relative mt-20 md:mt-28">
          <div className="relative mx-auto aspect-[16/10] max-w-6xl">
            <Screen shot={forme.cover} priority className="absolute left-0 top-[6%] w-[58%] -rotate-2" />
            <Screen shot={pocket.cover} className="absolute right-0 top-0 w-[52%] rotate-2" />
            <Screen shot={everloom.cover} className="absolute bottom-0 left-[8%] hidden w-[46%] rotate-1 md:block" />
            <Screen shot={qualify.cover} className="absolute bottom-[4%] right-[6%] z-10 w-[56%] -rotate-1 md:w-[50%]" />
          </div>
        </Reveal>
      </section>

      <section id="collections" className="scroll-mt-20 border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <Reveal>
            <p className="eyebrow">Four collections</p>
            <div className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-border sm:grid-cols-2 lg:grid-cols-4">
              {collections.map((c) => (
                <Link key={c.slug} to="/collections/$slug" params={{ slug: c.slug }} className={`${c.theme} group bg-background p-6 transition-colors hover:bg-tint/50`}>
                  <span className="text-xs text-tint-ink">{c.index}</span>
                  <p className="mt-10 text-lg font-medium text-foreground">{c.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{c.line}</p>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {collections.map((c) => (
        <CollectionBlock key={c.slug} collection={c} />
      ))}

      <section className="mx-auto max-w-7xl px-6 py-28 md:py-40">
        <Reveal className="grid items-center gap-12 md:grid-cols-[320px_1fr] md:gap-20">
          <img src={portrait.url} alt="Portrait of Dexon Cabreros" loading="lazy" className="aspect-[4/5] w-full max-w-[320px] rounded-2xl object-cover" />
          <div>
            <p className="font-display text-4xl leading-tight tracking-tight text-foreground md:text-5xl">
              I'm Dexon. I build storefronts, websites and software — <em className="text-muted-foreground">from first screen to connected system.</em>
            </p>
            <Link to="/about" className="mt-8 inline-flex text-sm text-foreground underline underline-offset-4">
              About & contact
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function CollectionHeader({ c, dark }: { c: Collection; dark?: boolean }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
      <div className="min-w-0">
        <p className={`text-xs tracking-[0.14em] uppercase ${dark ? "text-tint-ink" : "text-tint-ink"}`}>
          {c.index} — {c.short}
        </p>
        <h2 className={`mt-4 font-display text-5xl leading-none tracking-tight md:text-7xl ${dark ? "text-background" : "text-foreground"}`}>{c.name}</h2>
        <p className={`mt-5 max-w-md ${dark ? "text-background/60" : "text-muted-foreground"}`}>{c.line}</p>
      </div>
      <Link
        to="/collections/$slug"
        params={{ slug: c.slug }}
        className={`hidden shrink-0 rounded-full border px-4 py-2 text-sm transition-colors sm:inline-flex ${dark ? "border-background/20 text-background hover:bg-background/10" : "border-border text-foreground hover:bg-muted"}`}
      >
        View collection →
      </Link>
    </div>
  );
}

function CollectionBlock({ collection: c }: { collection: Collection }) {
  const items = projectsIn(c.slug);
  const first = items[0];
  if (!first) return null;

  if (c.slug === "ai") {
    return (
      <section className={`${c.theme} bg-tint`}>
        <div className="mx-auto max-w-7xl px-6 py-28 md:py-40">
          <Reveal>
            <CollectionHeader c={c} dark />
          </Reveal>
          <Reveal delay={100} className="mt-16 grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
            <Link to="/work/$slug" params={{ slug: first.slug }} className="group block">
              <Screen shot={first.cover} className="transition-transform duration-700 group-hover:-translate-y-1" />
            </Link>
            <div>
              <h3 className="font-display text-4xl text-background">{first.name}</h3>
              <p className="mt-4 text-background/65">{first.summary}</p>
              <Link to="/work/$slug" params={{ slug: first.slug }} className="mt-8 inline-flex rounded-full bg-tint-ink px-5 py-2.5 text-sm text-foreground transition-opacity hover:opacity-85">
                Explore {first.name} →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  if (c.slug === "wordpress") {
    return (
      <section className={`${c.theme} mx-auto max-w-7xl px-6 py-28 md:py-40`}>
        <Reveal>
          <CollectionHeader c={c} />
        </Reveal>
        <Reveal delay={100} className="mt-16 grid items-start gap-10 md:grid-cols-[1fr_1.6fr]">
          <div className="order-2 md:order-1 md:pt-24">
            <p className="font-display text-3xl italic text-tint-ink">"{first.tagline}"</p>
            <h3 className="mt-8 text-lg font-medium text-foreground">{first.name}</h3>
            <p className="mt-2 text-muted-foreground">{first.summary}</p>
            <Link to="/work/$slug" params={{ slug: first.slug }} className="mt-6 inline-flex text-sm text-foreground underline underline-offset-4">
              View project
            </Link>
          </div>
          <Link to="/work/$slug" params={{ slug: first.slug }} className="group order-1 block rounded-2xl bg-tint p-4 md:order-2 md:p-10">
            <Screen shot={first.cover} className="transition-transform duration-700 group-hover:scale-[1.01]" />
          </Link>
        </Reveal>
      </section>
    );
  }

  return (
    <section className={`${c.theme} ${c.slug === "platforms" ? "border-y border-border bg-card" : ""}`}>
      <div className="mx-auto max-w-7xl px-6 py-28 md:py-40">
        <Reveal>
          <CollectionHeader c={c} />
        </Reveal>
        <Reveal delay={100} className="mt-16">
          <ProjectCard project={first} />
        </Reveal>
      </div>
    </section>
  );
}
