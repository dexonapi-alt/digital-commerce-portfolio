import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  collections,
  owner,
  portraitImage,
  projects,
  projectsIn,
  type Collection,
  type Project,
} from "@/lib/portfolio";
import { buildPageHead, toAbsoluteUrl } from "@/lib/seo";
import { Reveal } from "@/components/site/Reveal";
import { Screen } from "@/components/site/Screen";
import { ScrollShowcase } from "@/components/site/ScrollShowcase";
import { ProjectCard } from "@/components/site/ProjectCard";
import { RepoHoverBubble } from "@/components/site/RepoHoverBubble";
import { ExperienceSection } from "@/components/site/ExperienceSection";
import { SelectedWorksSection } from "@/components/site/SelectedWorksSection";
import { CapabilitiesSection } from "@/components/site/CapabilitiesSection";
import { TrustVideoSection } from "@/components/site/TrustVideoSection";
import { ContactSection } from "@/components/site/ContactSection";

export const Route = createFileRoute("/")({
  head: () => {
    const showcaseCoverSrcs = collections
      .map((c) => projectsIn(c.slug)[0]?.cover.src)
      .filter((src): src is string => Boolean(src));

    return buildPageHead({
      title: "Dexon Cabreros — Full-Stack Engineer & Commerce Builder",
      description:
        "Portfolio of Dexon Cabreros: Shopify storefronts, WordPress & WooCommerce websites, role-scoped SaaS operations platforms, and AI finance software.",
      path: "/",
      ogType: "website",
      image: portraitImage.src,
      imageAlt: portraitImage.alt,
      preloadImages: [portraitImage.src, ...showcaseCoverSrcs],
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: `${owner.name} — Portfolio`,
          url: toAbsoluteUrl("/"),
          description:
            "Storefronts, websites, business platforms, and AI software built by Dexon Cabreros.",
        },
        {
          "@context": "https://schema.org",
          "@type": "Person",
          name: owner.name,
          url: toAbsoluteUrl("/"),
          email: `mailto:${owner.email}`,
          image: toAbsoluteUrl(portraitImage.src),
          jobTitle: "Full-Stack Software Engineer",
          sameAs: [owner.github, owner.linkedin],
        },
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Featured Projects",
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.name,
            url: toAbsoluteUrl(`/work/${project.slug}`),
          })),
        },
      ],
    });
  },
  component: Index,
});

function Index() {
  return (
    <>
      <section className="pt-16 md:pt-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal immediate className="grid items-center gap-12 md:grid-cols-[320px_1fr] md:gap-20">
            <img
              src={portraitImage.src}
              alt={portraitImage.alt}
              width={portraitImage.width}
              height={portraitImage.height}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="aspect-[4/5] w-full max-w-[320px] rounded-2xl object-cover"
            />
            <p className="font-display text-4xl leading-tight tracking-tight text-foreground md:text-5xl">
              I'm Dexon. I build storefronts, websites and software —{" "}
              <em className="text-muted-foreground">from first screen to connected system.</em>
            </p>
          </Reveal>
          <Reveal immediate className="hidden md:block">
            <div className="mt-20 grid items-end gap-8 md:mt-28 md:grid-cols-[minmax(0,1fr)_auto]">
              <div className="min-w-0 max-w-4xl">
                <h1 className="font-display text-6xl leading-[0.95] tracking-tight text-foreground md:text-8xl">
                  Digital products,{" "}
                  <em className="text-muted-foreground">and the systems that connect them.</em>
                </h1>
                <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                  Storefronts, operational platforms, and AI-assisted software — built from UI to
                  database and API integration.
                </p>
              </div>
              <a
                href="#showcase"
                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm text-background transition-opacity hover:opacity-85"
              >
                Explore the work ↓
              </a>
            </div>
          </Reveal>
        </div>
        <div id="showcase" className="mt-8 md:mt-4">
          <ScrollShowcase />
        </div>
      </section>

      <section id="collections" className="scroll-mt-20 border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <Reveal>
            <p className="eyebrow">Four collections</p>
            <div className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-border sm:grid-cols-2 lg:grid-cols-4">
              {collections.map((c) => (
                <Link
                  key={c.slug}
                  to="/collections/$slug"
                  params={{ slug: c.slug }}
                  className={`${c.theme} group bg-background p-6 transition-colors hover:bg-tint/50`}
                >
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

      <ExperienceSection />

      <SelectedWorksSection />

      <CapabilitiesSection />

      <TrustVideoSection />

      <ContactSection />
    </>
  );
}

function CollectionHeader({ c, dark }: { c: Collection; dark?: boolean }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
      <div className="min-w-0">
        <p
          className={`text-xs tracking-[0.14em] uppercase ${dark ? "text-tint-ink" : "text-tint-ink"}`}
        >
          {c.index} — {c.short}
        </p>
        <h2
          className={`mt-4 font-display text-5xl leading-none tracking-tight md:text-7xl ${dark ? "text-background" : "text-foreground"}`}
        >
          {c.name}
        </h2>
        <p className={`mt-5 max-w-md ${dark ? "text-background/60" : "text-muted-foreground"}`}>
          {c.line}
        </p>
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
            <Link
              to="/work/$slug"
              params={{ slug: first.slug }}
              className="group group/image relative block"
            >
              <Screen
                shot={first.cover}
                className="transition-transform duration-700 group-hover:-translate-y-1"
              />
              {first.repoUrl && <RepoHoverBubble />}
            </Link>
            <div>
              <h3 className="font-display text-4xl text-background">{first.name}</h3>
              <p className="mt-4 text-background/65">{first.summary}</p>
              <ul className="mt-5 flex flex-wrap items-center gap-2" aria-label="Technologies used">
                {first.stack.map((tool) => (
                  <li
                    key={tool.name}
                    className="inline-flex size-7 items-center justify-center rounded-md bg-background/90 p-1"
                    title={tool.name}
                  >
                    <img
                      src={tool.icon}
                      alt={tool.name}
                      loading="lazy"
                      className="size-4 shrink-0"
                    />
                  </li>
                ))}
              </ul>
              <Link
                to="/work/$slug"
                params={{ slug: first.slug }}
                className="mt-8 inline-flex rounded-full bg-tint-ink px-5 py-2.5 text-sm text-foreground transition-opacity hover:opacity-85"
              >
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
            <ul className="mt-4 flex flex-wrap items-center gap-2.5" aria-label="Technologies used">
              {first.stack.map((tool) => (
                <li key={tool.name}>
                  <img
                    src={tool.icon}
                    alt={tool.name}
                    title={tool.name}
                    loading="lazy"
                    className="size-4.5 shrink-0 opacity-85 transition-opacity hover:opacity-100"
                  />
                </li>
              ))}
            </ul>
            <Link
              to="/work/$slug"
              params={{ slug: first.slug }}
              className="mt-6 inline-flex text-sm text-foreground underline underline-offset-4"
            >
              View project
            </Link>
          </div>
          <Link
            to="/work/$slug"
            params={{ slug: first.slug }}
            className="group group/image relative order-1 block rounded-2xl bg-tint p-4 md:order-2 md:p-10"
          >
            <Screen
              shot={first.cover}
              className="transition-transform duration-700 group-hover:scale-[1.01]"
            />
            {first.repoUrl && <RepoHoverBubble />}
          </Link>
        </Reveal>
      </section>
    );
  }

  return (
    <section
      className={`${c.theme} ${c.slug === "platforms" ? "border-y border-border bg-card" : ""}`}
    >
      <div className="mx-auto max-w-7xl px-6 py-28 md:py-40">
        <Reveal>
          <CollectionHeader c={c} />
        </Reveal>
        <Reveal delay={100} className="mt-16">
          {c.slug === "commerce" && items.length > 1 ? (
            <CommerceShowcaseSlider items={items} />
          ) : items.length > 1 ? (
            <div className="grid gap-12 lg:grid-cols-2">
              {items.map((item) => (
                <ProjectCard key={item.slug} project={item} />
              ))}
            </div>
          ) : (
            <ProjectCard project={first} />
          )}
        </Reveal>
      </div>
    </section>
  );
}

function CommerceShowcaseSlider({ items }: { items: Project[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length <= 1) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused, items.length]);

  const current = items[active] ?? items[0]!;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="overflow-hidden rounded-2xl bg-tint">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {items.map((item) => {
            const isActive = item.slug === current.slug;
            return (
              <Link
                key={item.slug}
                to="/work/$slug"
                params={{ slug: item.slug }}
                tabIndex={isActive ? 0 : -1}
                aria-hidden={!isActive}
                className="group group/image relative block w-full shrink-0 p-4 md:p-8"
              >
                <Screen
                  shot={item.cover}
                  priority
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.01]"
                />
                {item.repoUrl && <RepoHoverBubble />}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/work/$slug"
              params={{ slug: current.slug }}
              className="text-lg font-medium text-foreground underline-offset-4 hover:underline"
            >
              {current.name}
            </Link>
            <ul className="flex flex-wrap items-center gap-2.5" aria-label="Technologies used">
              {current.stack.map((tool) => (
                <li key={tool.name}>
                  <img
                    src={tool.icon}
                    alt={tool.name}
                    title={tool.name}
                    loading="eager"
                    className="size-4.5 shrink-0 opacity-85 transition-opacity hover:opacity-100"
                  />
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-1.5 text-sm text-muted-foreground">{current.summary}</p>
          <div className="mt-4 flex items-center gap-3">
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Shopify and E-commerce projects"
            >
              {items.map((item, i) => (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  aria-label={`Show ${item.name}`}
                  onClick={() => setActive(i)}
                  className={`h-1 cursor-pointer rounded-full transition-all duration-500 ${
                    active === i
                      ? "w-8 bg-foreground"
                      : "w-3 bg-foreground/20 hover:bg-foreground/40"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground tabular-nums">
              {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
          </div>
        </div>
        <Link
          to="/work/$slug"
          params={{ slug: current.slug }}
          aria-label={`Open ${current.name}`}
          className="mt-1 shrink-0 text-sm text-muted-foreground transition-transform hover:translate-x-1 hover:text-foreground"
        >
          →
        </Link>
      </div>
    </div>
  );
}
