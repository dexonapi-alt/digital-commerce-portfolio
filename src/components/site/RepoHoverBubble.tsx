export function RepoHoverBubble() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex justify-center px-4 opacity-0 translate-y-1.5 transition-all duration-300 ease-out group-hover/image:translate-y-0 group-hover/image:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 md:bottom-6"
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/95 px-3.5 py-2 text-xs font-medium text-foreground shadow-[0_12px_32px_-8px_rgba(0,0,0,0.22)] backdrop-blur-md">
        <img src="/assets/social/github.svg" alt="" className="size-3.5 shrink-0" />
        <span>GitHub link inside — click to view</span>
        <span className="text-muted-foreground">→</span>
      </div>
    </div>
  );
}
