import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Play } from "lucide-react";
import thumbnailUrl from "@/assets/images/systems-trust-thumbnail.webp";
import { Reveal } from "./Reveal";

const videoUrl = "/assets/aistudio/systems-you-can-trust-final_713ba024.mp4";

export function TrustVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [videoUnavailable, setVideoUnavailable] = useState(false);

  const handleStart = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.error || video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
      setVideoUnavailable(true);
      return;
    }
    setHasStarted(true);
    void video.play().catch(() => {
      setHasStarted(false);
      setVideoUnavailable(true);
    });
  };

  return (
    <section id="systems-video" className="theme-ai scroll-mt-20 bg-tint">
      <div className="mx-auto max-w-7xl px-6 py-28 md:py-40">
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <p className="text-xs tracking-[0.14em] uppercase text-tint-ink">
                08 — Systems you can trust
              </p>
              <h2 className="mt-4 max-w-4xl font-display text-5xl leading-[0.98] tracking-tight text-background md:text-7xl">
                Numbers that match, <em className="text-background/60">without the guesswork.</em>
              </h2>
              <p className="mt-5 max-w-xl text-base text-background/65 md:text-lg">
                A 90-second look at how I connect sales, stock, and reporting so teams can trust
                their numbers.
              </p>
            </div>
            <Link
              to="/about"
              className="inline-flex w-fit shrink-0 rounded-full bg-tint-ink px-5 py-2.5 text-sm font-medium text-foreground transition-opacity hover:opacity-85"
            >
              Work together →
            </Link>
          </div>
        </Reveal>

        <Reveal delay={100} className="mt-14">
          <div className="relative mx-auto aspect-video w-full max-w-5xl overflow-hidden rounded-2xl border border-background/15 bg-foreground shadow-[var(--shadow-frame)]">
            <video
              ref={videoRef}
              src={videoUrl}
              poster={thumbnailUrl}
              controls={hasStarted && !videoUnavailable}
              playsInline
              preload="metadata"
              onPlay={() => setHasStarted(true)}
              onError={() => {
                setHasStarted(false);
                setVideoUnavailable(true);
              }}
              className="h-full w-full object-cover"
            />

            {(!hasStarted || videoUnavailable) && (
              <button
                type="button"
                onClick={handleStart}
                disabled={videoUnavailable}
                aria-label="Play Systems You Can Trust motion video"
                className="group absolute inset-0 cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tint-ink"
              >
                <img
                  src={thumbnailUrl}
                  alt="Systems you can trust — sales, stock, and reporting connected in one flow"
                  width={1376}
                  height={768}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.01]"
                />
                <span className="absolute bottom-5 left-5 inline-flex items-center gap-2.5 rounded-full bg-tint-ink px-5 py-2.5 text-sm font-medium text-foreground shadow-lg transition-transform duration-300 group-hover:scale-105 md:bottom-8 md:left-10 md:px-6 md:py-3">
                  <Play className="size-4 fill-current" />
                  {videoUnavailable
                    ? "Overview video unavailable in preview"
                    : "Watch overview (1:37)"}
                </span>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
