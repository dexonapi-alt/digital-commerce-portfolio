import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { collections, getCollection, projectsIn } from "@/lib/portfolio";
import { buildPageHead, toAbsoluteUrl } from "@/lib/seo";
import { Reveal } from "@/components/site/Reveal";
import { ProjectCard } from "@/components/site/ProjectCard";
import { BackNavigation } from "@/components/site/BackNavigation";

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    const collection = getCollection(params.slug);
    if (!collection) throw notFound();
    return { collection };
  },
  head: ({ loaderData }) => {
    const c = loaderData?.collection;
    const leadProject = c ? projectsIn(c.slug)[0] : undefined;
    const items = c ? projectsIn(c.slug) : [];
    const title = c ? `${c.name} — Dexon Cabreros` : "Collection — Dexon Cabreros";
    const description = c?.line ?? "A collection of work by Dexon Cabreros.";
    const path = c ? `/collections/${c.slug}` : "/collections";

    return buildPageHead({
      title,
      description,
      path,
      ogType: "website",
      ...(leadProject?.cover.src
        ? {
            image: leadProject.cover.src,
            imageAlt: leadProject.cover.alt,
            preloadImages: items.map((item) => item.cover.src),
          }
        : {}),
      noindex: !c,
      ...(c
        ? {
            jsonLd: [
              {
                "@context": "https://schema.org",
                "@type": "CollectionPage",
                name: c.name,
                description: c.line,
                url: toAbsoluteUrl(path),
              },
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: toAbsoluteUrl("/"),
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: c.name,
                    item: toAbsoluteUrl(path),
                  },
                ],
              },
            ],
          }
        : {}),
    });
  },
  component: CollectionPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-7xl px-6 py-40 text-center">
      <h1 className="font-display text-5xl">Collection not found</h1>
      <Link to="/" className="mt-6 inline-flex text-sm underline">
        Back home
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-7xl px-6 py-40 text-center">This collection didn't load.</div>
  ),
});

function CollectionPage() {
  const { collection: c } = Route.useLoaderData();
  const items = projectsIn(c.slug);
  const idx = collections.findIndex((x) => x.slug === c.slug);
  const next = collections[(idx + 1) % collections.length]!;
  return (
    <div className={c.theme}>
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-12 md:pt-20">
        <Reveal immediate>
          <BackNavigation />
          <p className="text-xs uppercase tracking-[0.14em] text-tint-ink">Collection {c.index}</p>
          <h1 className="mt-6 max-w-4xl font-display text-6xl leading-[0.95] tracking-tight text-foreground md:text-8xl">
            {c.name}
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">{c.line}</p>
        </Reveal>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-28">
        <div className={`grid gap-16 ${items.length > 1 ? "md:grid-cols-2" : ""}`}>
          {items.map((p, i) => (
            <Reveal key={p.slug} immediate={i < 2} delay={i * 80}>
              <ProjectCard project={p} priority={i < 2} />
            </Reveal>
          ))}
        </div>
        <p className="mt-16 text-sm text-muted-foreground">
          More projects are added to this collection as they ship.
        </p>
      </section>
      <section className="border-t border-border">
        <Link
          to="/collections/$slug"
          params={{ slug: next.slug }}
          className={`${next.theme} group mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-16`}
        >
          <div className="min-w-0">
            <p className="eyebrow">Next collection</p>
            <p className="mt-3 font-display text-4xl text-foreground md:text-5xl">{next.name}</p>
          </div>
          <span className="shrink-0 text-2xl text-tint-ink transition-transform group-hover:translate-x-2">
            →
          </span>
        </Link>
      </section>
    </div>
  );
}
