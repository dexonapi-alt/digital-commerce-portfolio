export const SITE_NAME = "Dexon Cabreros";

export function resolveSiteOrigin(): string {
  const viteSiteUrl = import.meta.env?.["VITE_SITE_URL"];
  if (typeof viteSiteUrl === "string" && viteSiteUrl.trim().length > 0) {
    return viteSiteUrl.trim().replace(/\/+$/, "");
  }

  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }

  if (typeof process !== "undefined" && process.env) {
    const appUrl = process.env["APP_URL"];
    if (appUrl && appUrl.trim().length > 0) {
      return appUrl.trim().replace(/\/+$/, "");
    }
    const vercelProd = process.env["VERCEL_PROJECT_PRODUCTION_URL"];
    if (vercelProd && vercelProd.trim().length > 0) {
      return `https://${vercelProd
        .trim()
        .replace(/^https?:\/\//, "")
        .replace(/\/+$/, "")}`;
    }
    const vercelUrl = process.env["VERCEL_URL"];
    if (vercelUrl && vercelUrl.trim().length > 0) {
      return `https://${vercelUrl
        .trim()
        .replace(/^https?:\/\//, "")
        .replace(/\/+$/, "")}`;
    }
  }

  const ssrOrigin = (globalThis as Record<string, unknown>)["__SEO_REQUEST_ORIGIN__"];
  if (typeof ssrOrigin === "string" && ssrOrigin.trim().length > 0) {
    return ssrOrigin.trim().replace(/\/+$/, "");
  }

  return "";
}

export function toAbsoluteUrl(pathOrUrl: string, origin = resolveSiteOrigin()): string {
  if (!pathOrUrl) return origin;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalized = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return origin ? `${origin}${normalized}` : normalized;
}

export interface PageHeadOptions {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "profile" | "article";
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
  preloadImages?: string[];
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function buildPageHead({
  title,
  description,
  path,
  ogType = "website",
  image,
  imageAlt,
  noindex = false,
  preloadImages = [],
  jsonLd,
}: PageHeadOptions) {
  const origin = resolveSiteOrigin();
  const canonicalUrl = toAbsoluteUrl(path, origin);
  const absoluteImage = image ? toAbsoluteUrl(image, origin) : undefined;

  const meta = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: ogType },
    { property: "og:url", content: canonicalUrl },
    ...(absoluteImage
      ? [
          { property: "og:image", content: absoluteImage },
          ...(imageAlt ? [{ property: "og:image:alt", content: imageAlt }] : []),
          { name: "twitter:image", content: absoluteImage },
        ]
      : []),
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    ...(noindex ? [{ name: "robots", content: "noindex, nofollow" }] : []),
  ];

  const links = [{ rel: "canonical", href: canonicalUrl }];

  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  const scripts = schemas.map((schema) => ({
    type: "application/ld+json",
    children: JSON.stringify(schema),
  }));

  return {
    meta,
    links,
    ...(scripts.length > 0 ? { scripts } : {}),
  };
}
