import { createFileRoute, Link } from "@tanstack/react-router";
import { collections, owner, portraitImage } from "@/lib/portfolio";
import { buildPageHead, toAbsoluteUrl } from "@/lib/seo";
import { Reveal } from "@/components/site/Reveal";
import { ContactForm, SocialLinks } from "@/components/site/ContactSection";
import { BackNavigation } from "@/components/site/BackNavigation";

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      title: "About & Contact — Dexon Cabreros",
      description:
        "Learn more about Dexon Cabreros and get in touch regarding Shopify storefronts, WordPress builds, SaaS platforms, or AI-powered software.",
      path: "/about",
      ogType: "profile",
      image: portraitImage.src,
      imageAlt: portraitImage.alt,
      preloadImages: [portraitImage.src],
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        mainEntity: {
          "@type": "Person",
          name: owner.name,
          url: toAbsoluteUrl("/about"),
          email: `mailto:${owner.email}`,
          image: toAbsoluteUrl(portraitImage.src),
          jobTitle: "Full-Stack Software Engineer",
          sameAs: [owner.github, owner.linkedin],
        },
      },
    }),
  component: About,
});

function About() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12 md:py-20">
      <BackNavigation />
      <div className="grid gap-16 md:grid-cols-[1fr_1.2fr]">
        <Reveal immediate>
          <img
            src={portraitImage.src}
            alt={portraitImage.alt}
            width={portraitImage.width}
            height={portraitImage.height}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="aspect-[4/5] w-full rounded-2xl object-cover"
          />
        </Reveal>
        <Reveal immediate className="md:pt-12">
          <p className="eyebrow">About</p>
          <h1 className="mt-6 font-display text-6xl leading-[0.95] tracking-tight text-foreground md:text-7xl">
            {owner.name}
          </h1>
          <p className="mt-8 max-w-md text-lg text-muted-foreground">
            I design and build digital products — storefronts, websites, business platforms and
            AI-powered software.
          </p>
          <ul className="mt-10 max-w-md divide-y divide-border border-y border-border">
            {collections.map((c) => (
              <li key={c.slug} className={c.theme}>
                <Link
                  to="/collections/$slug"
                  params={{ slug: c.slug }}
                  className="flex items-center justify-between py-3.5 text-sm text-foreground hover:text-tint-ink"
                >
                  <span>
                    <span className="mr-4 text-tint-ink">{c.index}</span>
                    {c.name}
                  </span>
                  <span>→</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-14">
            <p className="eyebrow">Contact</p>
            <a
              href={`mailto:${owner.email}`}
              className="mt-4 inline-flex items-center gap-3 font-display text-3xl text-foreground underline-offset-4 hover:underline md:text-4xl"
            >
              <img src="/assets/social/gmail.svg" alt="" className="size-7 shrink-0" />
              <span>{owner.email}</span>
            </a>
            <SocialLinks className="mt-5" />
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
