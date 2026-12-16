import { createFileRoute } from "@tanstack/react-router";
import { collections, owner, portraitImage, projects, projectsIn } from "@/lib/portfolio";
import { buildPageHead, toAbsoluteUrl } from "@/lib/seo";
import { PortfolioHome } from "@/components/site/PortfolioHome";

export const Route = createFileRoute("/portfolio")({
  head: () => {
    const showcaseCoverSrcs = collections
      .map((c) => projectsIn(c.slug)[0]?.cover.src)
      .filter((src): src is string => Boolean(src));

    return buildPageHead({
      title: "Dexon Cabreros — Full-Stack Engineer & Commerce Builder",
      description:
        "Portfolio of Dexon Cabreros: Shopify storefronts, WordPress & WooCommerce websites, role-scoped SaaS operations platforms, and AI finance software.",
      path: "/portfolio",
      ogType: "website",
      image: portraitImage.src,
      imageAlt: portraitImage.alt,
      preloadImages: [portraitImage.src, ...showcaseCoverSrcs],
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: `${owner.name} — Portfolio`,
          url: toAbsoluteUrl("/portfolio"),
          description:
            "Storefronts, websites, business platforms, and AI software built by Dexon Cabreros.",
        },
        {
          "@context": "https://schema.org",
          "@type": "Person",
          name: owner.name,
          url: toAbsoluteUrl("/portfolio"),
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
  component: PortfolioPage,
});

function PortfolioPage() {
  return <PortfolioHome companyName="Doctor Studios" showSelectedWorks />;
}
