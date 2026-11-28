import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getCollection, getProject, owner, projects } from "@/lib/portfolio";
import { buildPageHead, toAbsoluteUrl } from "@/lib/seo";
import { Reveal } from "@/components/site/Reveal";
import { Screen } from "@/components/site/Screen";
import { BackNavigation } from "@/components/site/BackNavigation";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    const c = p ? getCollection(p.collection) : undefined;
    const title = p ? `${p.name} — Dexon Cabreros` : "Project — Dexon Cabreros";
    const description = p?.summary ?? "A project by Dexon Cabreros.";
    const path = p ? `/work/${p.slug}` : "/work";

    return buildPageHead({
      title,
      description,
      path,
      ogType: "article",
      ...(p
        ? {
            image: p.cover.src,
            imageAlt: p.cover.alt,
            preloadImages: [p.cover.src],
          }
        : {}),
      noindex: !p,
      ...(p
        ? {
            jsonLd: [
              {
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",
                name: p.name,
                applicationCategory: p.platform,
                description: p.summary,
                url: toAbsoluteUrl(path),
                image: toAbsoluteUrl(p.cover.src),
                author: {
                  "@type": "Person",
                  name: owner.name,
                  url: toAbsoluteUrl("/about"),
                },
                ...(p.repoUrl ? { codeRepository: p.repoUrl } : {}),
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
                  ...(c
                    ? [
                        {
                          "@type": "ListItem",
                          position: 2,
                          name: c.name,
                          item: toAbsoluteUrl(`/collections/${c.slug}`),
                        },
                      ]
                    : []),
                  {
                    "@type": "ListItem",
                    position: c ? 3 : 2,
                    name: p.name,
                    item: toAbsoluteUrl(path),
                  },
                ],
              },
            ],
          }
        : {}),
    });
  },
  component: ProjectPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-7xl px-6 py-40 text-center">
      <h1 className="font-display text-5xl">Project not found</h1>
      <Link to="/" className="mt-6 inline-flex text-sm underline">
        Back home
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-7xl px-6 py-40 text-center">This project didn't load.</div>
  ),
});

function ProjectPage() {
  const { project: p } = Route.useLoaderData();
  const c = getCollection(p.collection)!;
  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length]!;
  return (
    <article className={c.theme}>
      <header className="mx-auto max-w-7xl px-6 pb-16 pt-12 md:pt-20">
        <Reveal immediate>
          <BackNavigation collectionSlug={c.slug} collectionName={c.name} />
          <Link
            to="/collections/$slug"
            params={{ slug: c.slug }}
            className="text-xs uppercase tracking-[0.14em] text-tint-ink hover:underline"
          >
            {c.index} — {c.name}
          </Link>
          <h1 className="mt-6 font-display text-6xl leading-[0.95] tracking-tight text-foreground md:text-8xl">
            {p.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">{p.summary}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            {p.liveUrl && (
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm text-background transition-opacity hover:opacity-85"
              >
                Visit live site ↗
              </a>
            )}
            {p.repoUrl && (
              <a
                href={p.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm text-foreground transition-colors hover:bg-muted"
              >
                <img src="/assets/social/github.svg" alt="" className="size-4 shrink-0" />
                <span>View on GitHub ↗</span>
              </a>
            )}
          </div>
        </Reveal>
      </header>

      <section className="bg-tint">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-10 md:py-20">
          <Reveal immediate>
            <Screen shot={p.cover} priority />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <Reveal className="grid gap-16 md:grid-cols-[1fr_1.4fr]">
          <p className="font-display text-4xl italic leading-tight text-foreground md:text-5xl">
            "{p.tagline}"
          </p>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-8 text-sm">
            <div>
              <dt className="eyebrow">Collection</dt>
              <dd className="mt-2 text-foreground">{c.name}</dd>
            </div>
            <div>
              <dt className="eyebrow">Platform</dt>
              <dd className="mt-2 text-foreground">{p.platform}</dd>
            </div>
            {p.hosting && (
              <div>
                <dt className="eyebrow">Hosting</dt>
                <dd className="mt-2 text-foreground">{p.hosting}</dd>
              </div>
            )}
            {p.status && (
              <div>
                <dt className="eyebrow">Status</dt>
                <dd className="mt-2 text-tint-ink">{p.status}</dd>
              </div>
            )}
            <div className="col-span-2">
              <dt className="eyebrow">Stack</dt>
              <dd className="mt-3">
                <ul className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                  {p.stack.map((tool) => (
                    <li key={tool.name} className="inline-flex items-center gap-2 text-foreground">
                      <img src={tool.icon} alt="" loading="lazy" className="size-4 shrink-0" />
                      <span>{tool.name}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="eyebrow">Inside</dt>
              <dd className="mt-3">
                <ul className="space-y-2 text-foreground">
                  {p.notes.map((n) => (
                    <li key={n} className="border-b border-border pb-2">
                      {n}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </Reveal>
      </section>

      {p.workflows && p.workflows.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 pb-24">
          <Reveal>
            <p className="eyebrow">System workflow</p>
            <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {p.workflows.map((w) => (
                <div key={w.step} className="bg-background p-6">
                  <span className="text-xs text-tint-ink">{w.step}</span>
                  <p className="mt-6 text-base font-medium text-foreground">{w.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {p.gallery.length > 0 && (
        <section
          className={`mx-auto px-6 pb-28 ${p.gallery.some((g) => g.kind === "wide") ? "max-w-7xl" : "max-w-5xl"}`}
        >
          {p.gallery.every((g) => g.kind === "tall") ? (
            p.gallery.map((g) => (
              <Reveal key={g.src}>
                <p className="eyebrow mb-3 text-center">
                  {g.title ?? "The full page — scroll inside"}
                </p>
                {g.caption && (
                  <p className="mx-auto mb-6 max-w-2xl text-center text-sm text-muted-foreground">
                    {g.caption}
                  </p>
                )}
                <Screen shot={g} tallHeight="h-[70vh]" />
              </Reveal>
            ))
          ) : (
            <Reveal>
              <p className="eyebrow mb-8">Implemented screens</p>
              <div className="grid gap-12 md:grid-cols-2">
                {p.gallery.map((g) => (
                  <div key={g.src}>
                    <Screen shot={g} />
                    {g.title && (
                      <h2 className="mt-4 text-base font-medium text-foreground">{g.title}</h2>
                    )}
                    {g.caption && <p className="mt-1 text-sm text-muted-foreground">{g.caption}</p>}
                  </div>
                ))}
              </div>
            </Reveal>
          )}
        </section>
      )}

      <section className="border-t border-border">
        <Link
          to="/work/$slug"
          params={{ slug: next.slug }}
          className="group mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-16"
        >
          <div className="min-w-0">
            <p className="eyebrow">Next project</p>
            <p className="mt-3 font-display text-4xl text-foreground md:text-5xl">{next.name}</p>
          </div>
          <span className="shrink-0 text-2xl text-muted-foreground transition-transform group-hover:translate-x-2">
            →
          </span>
        </Link>
      </section>
    </article>
  );
}
