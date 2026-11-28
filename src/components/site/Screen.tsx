import { cn } from "@/lib/utils";
import type { Shot } from "@/lib/portfolio";

/** A screenshot in a quiet browser frame. */
export function Screen({
  shot,
  priority,
  className,
  tallHeight = "h-[640px]",
}: {
  shot: Shot;
  priority?: boolean | undefined;
  className?: string;
  tallHeight?: string;
}) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-xl bg-card shadow-frame ring-1 ring-border",
        className,
      )}
    >
      <div
        className="flex h-8 items-center gap-1.5 border-b border-border bg-muted px-3.5"
        aria-hidden
      >
        <span className="size-2.5 rounded-full bg-foreground/15" />
        <span className="size-2.5 rounded-full bg-foreground/15" />
        <span className="size-2.5 rounded-full bg-foreground/15" />
      </div>
      {shot.kind === "tall" ? (
        <div
          className={cn("overflow-y-auto overscroll-contain", tallHeight)}
          tabIndex={0}
          aria-label={`${shot.alt} — scroll to view`}
        >
          <img
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            loading={priority ? "eager" : "lazy"}
            decoding={priority ? "sync" : "async"}
            className="block h-auto w-full"
          />
        </div>
      ) : (
        <img
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          loading="eager"
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "sync" : "async"}
          className="block h-auto w-full"
        />
      )}
    </figure>
  );
}
