import { Link, useCanGoBack, useRouter } from "@tanstack/react-router";
import type { CollectionSlug } from "@/lib/portfolio";

interface BackNavigationProps {
  collectionSlug?: CollectionSlug;
  collectionName?: string;
}

export function BackNavigation({ collectionSlug, collectionName }: BackNavigationProps) {
  const router = useRouter();
  const canGoBack = useCanGoBack();

  return (
    <nav aria-label="Back navigation" className="mb-10 flex flex-wrap items-center gap-3">
      {canGoBack ? (
        <button
          type="button"
          onClick={() => router.history.back()}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm text-foreground transition-colors hover:bg-muted"
        >
          ← Back
        </button>
      ) : collectionSlug ? (
        <Link
          to="/collections/$slug"
          params={{ slug: collectionSlug }}
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm text-foreground transition-colors hover:bg-muted"
        >
          ← {collectionName ?? "Collection"}
        </Link>
      ) : null}

      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        {!canGoBack && !collectionSlug ? "← Back to main page" : "Main page"}
      </Link>
    </nav>
  );
}
