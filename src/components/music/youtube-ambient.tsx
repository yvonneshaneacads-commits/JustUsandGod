import { ExternalLink, Music2, X } from "lucide-react";

export const AMBIENT_VIDEO_ID = "4OoIXTvaxOk";
export const AMBIENT_VIDEO_URL = "https://youtu.be/4OoIXTvaxOk?si=f9gKk5ZoYYrC1tkX";

/**
 * The couple's background song, played from YouTube in a small visible player.
 * Keeping the video visible is what the YouTube embed terms expect, and the
 * player's own controls let either of you start it even if autoplay is blocked.
 */
export function YouTubeAmbient({ onClose }: { onClose: () => void }) {
  return (
    <aside
      aria-label="Background music"
      className="fixed bottom-24 left-3 z-40 w-[252px] lg:bottom-4"
    >
      <div className="paper-card grain overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between gap-2 px-2.5 py-1.5">
          <span className="flex items-center gap-1.5 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-sage">
            <Music2 className="h-3 w-3" aria-hidden /> our song
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close the music player"
            className="grid h-5 w-5 place-items-center rounded-full text-ink-soft transition hover:bg-muted hover:text-ink"
          >
            <X className="h-3 w-3" />
          </button>
        </div>

        <div className="aspect-video w-full bg-[hsl(30_20%_14%)]">
          <iframe
            key={AMBIENT_VIDEO_ID}
            src={`https://www.youtube-nocookie.com/embed/${AMBIENT_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title="Our background song"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            loading="lazy"
            className="h-full w-full border-0"
          />
        </div>

        <a
          href={AMBIENT_VIDEO_URL}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between gap-2 px-2.5 py-1.5 text-[0.56rem] font-semibold text-muted-foreground transition hover:text-sage"
        >
          Open in YouTube
          <ExternalLink className="h-3 w-3" aria-hidden />
        </a>
      </div>
    </aside>
  );
}
