import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Clock, Play, X } from "lucide-react";
import { VIDEOS, px } from "../data/site";
import { prefersReducedMotion } from "../lib/scroll";

export function VideoGallery() {
  const [activeId, setActiveId] = useState(VIDEOS[0].id);
  const [playing, setPlaying] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);

  const active = VIDEOS.find((video) => video.id === activeId) ?? VIDEOS[0];
  const others = VIDEOS.filter((video) => video.id !== active.id);

  /* Jaga fokus keyboard: ke pemutar saat video dimulai, kembali ke sampul saat ditutup. */
  const previous = useRef({ playing, activeId });
  useEffect(() => {
    if (previous.current.playing === playing && previous.current.activeId === activeId) return;
    previous.current = { playing, activeId };
    playerRef.current
      ?.querySelector<HTMLElement>(playing ? "iframe" : "button")
      ?.focus({ preventScroll: true });
  }, [playing, activeId]);

  /* Memilih dari daftar langsung memutar video di pemutar utama. */
  const select = (id: string) => {
    setActiveId(id);
    setPlaying(true);
    const player = playerRef.current;
    if (!player) return;
    const rect = player.getBoundingClientRect();
    if (rect.top < 72 || rect.bottom > window.innerHeight) {
      player.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
    }
  };

  return (
    <section id="video" aria-labelledby="video-title" className="shell pt-16 sm:pt-20 lg:pt-28">
      <div data-reveal>
        <h2 id="video-title" className="section-title">
          Video Galeri
        </h2>
        <p className="section-lead">
          Dengar gemuruh curug, hangatnya api unggun, dan riuh dapur warga sebelum Anda berangkat.
        </p>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-6">
        {/* Pemutar utama */}
        <div data-reveal>
          <div
            ref={playerRef}
            className="relative aspect-video overflow-hidden rounded-3xl bg-forest-night shadow-soft lg:rounded-[28px]"
          >
            {playing ? (
              /* iframe hanya dibuat setelah pengguna menekan putar → tidak ada skrip pihak ketiga saat halaman dimuat */
              <>
                <span className="absolute inset-0 grid place-items-center" aria-hidden="true">
                  <span className="size-10 animate-spin rounded-full border-2 border-white/25 border-t-white" />
                </span>
                <iframe
                key={active.id}
                src={`https://www.youtube-nocookie.com/embed/${active.youtubeId}?autoplay=1&rel=0&playsinline=1`}
                title={`Video: ${active.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox"
                className="absolute inset-0 size-full rounded-[inherit] border-0 focus-visible:-outline-offset-4"
                />
              </>
            ) : (
              <button
                key={active.id}
                type="button"
                onClick={() => setPlaying(true)}
                aria-label={`Putar video ${active.title}, durasi ${active.duration}`}
                className="group animate-fade absolute inset-0 grid place-items-center rounded-[inherit] text-center focus-visible:-outline-offset-4"
              >
                <img
                  src={px(active.photoId, 1280, 720)}
                  alt=""
                  className="absolute inset-0 size-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 bg-forest/65 mix-blend-multiply" aria-hidden="true" />
                <span className="video-scrim absolute inset-0" aria-hidden="true" />

                <span className="relative flex flex-col items-center px-5">
                  <span className="grid size-14 place-items-center rounded-full bg-brand text-ink shadow-lift transition duration-300 group-hover:scale-110 group-hover:bg-brand-bright sm:size-20">
                    <Play className="size-6 translate-x-0.5 fill-current sm:size-8" aria-hidden="true" />
                  </span>
                  <span className="mt-3 font-display text-lg leading-tight font-bold text-white sm:mt-5 sm:text-[1.75rem]">
                    {active.title}
                  </span>
                  <span className="mt-1.5 inline-flex items-center gap-2 text-[13px] font-medium text-white/85 sm:mt-2 sm:text-sm">
                    {active.tag}
                    <span aria-hidden="true">·</span>
                    <Clock className="size-4" aria-hidden="true" />
                    {active.duration}
                  </span>
                </span>
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-col gap-3 px-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
            <p className="text-sm leading-relaxed text-ink-soft" aria-live="polite">
              {playing && <strong className="font-semibold text-ink">Sedang diputar: {active.title}. </strong>}
              {active.desc}
            </p>
            {playing && (
              <button
                type="button"
                onClick={() => setPlaying(false)}
                className="inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start rounded-full bg-white px-4 text-sm font-semibold text-forest ring-1 ring-line transition hover:bg-sage"
              >
                <X className="size-4" aria-hidden="true" />
                Tutup video
              </button>
            )}
          </div>
        </div>

        {/* Daftar video lainnya */}
        <ul className="flex flex-col gap-4" aria-label="Video lainnya" data-reveal data-reveal-delay={80}>
          {others.map((video, index) => (
            <li key={video.id} className="gallery-item flex-1" style={{ "--i": index } as CSSProperties}>
              <button
                type="button"
                onClick={() => select(video.id)}
                aria-label={`Putar video ${video.title}, durasi ${video.duration}`}
                className="card group flex h-full w-full items-stretch gap-4 p-3 text-left transition duration-300 hover:-translate-y-0.5 hover:shadow-lift"
              >
                <span className="relative block min-h-24 w-[7.5rem] shrink-0 overflow-hidden rounded-2xl bg-sage sm:w-44 lg:w-32 xl:w-36">
                  <img
                    src={px(video.photoId, 480, 360)}
                    alt=""
                    className="absolute inset-0 size-full object-cover transition duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute inset-0 grid place-items-center bg-forest-night/25" aria-hidden="true">
                    <span className="grid size-9 place-items-center rounded-full bg-white/95 text-forest shadow-soft transition duration-300 group-hover:bg-brand group-hover:text-ink">
                      <Play className="size-4 translate-x-px fill-current" />
                    </span>
                  </span>
                </span>
                <span className="flex min-w-0 flex-1 flex-col justify-center py-1 pr-2">
                  <span className="text-[11px] font-bold tracking-[0.12em] text-brand-ink uppercase">{video.tag}</span>
                  <span className="mt-1 font-display text-base leading-snug font-bold text-ink">{video.title}</span>
                  <span className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-ink-soft">{video.desc}</span>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft">
                    <Clock className="size-3.5" aria-hidden="true" />
                    {video.duration}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
