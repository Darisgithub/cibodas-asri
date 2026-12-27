import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Images, Maximize2, X } from "lucide-react";
import { GALLERY, GALLERY_FILTERS, px, type GalleryFilter, type GalleryPhoto } from "../data/site";
import { useFocusTrap, useLockBodyScroll } from "../hooks";
import { prefersReducedMotion } from "../lib/scroll";
import { cn } from "../utils/cn";

const INITIAL_COUNT = 6;

export function PhotoGallery({
  filter,
  onFilterChange,
}: {
  filter: GalleryFilter;
  onFilterChange: (filter: GalleryFilter) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const photos = useMemo(
    () => (filter === "Semua" ? GALLERY : GALLERY.filter((photo) => photo.category === filter)),
    [filter],
  );
  const visible = expanded ? photos : photos.slice(0, INITIAL_COUNT);
  const hiddenCount = photos.length - visible.length;

  return (
    <section id="galeri" aria-labelledby="galeri-title" className="shell pt-16 sm:pt-20 lg:pt-28">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between" data-reveal>
        <div>
          <h2 id="galeri-title" className="section-title">
            Foto Galeri
          </h2>
          <p className="section-lead">
            Cuplikan suasana desa dari kamera warga dan pengunjung. Ketuk foto untuk melihat lebih besar.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter kategori foto"
          className="no-scrollbar -mx-4 -my-1 flex gap-2 overflow-x-auto px-4 py-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {GALLERY_FILTERS.map((option) => {
            const active = option === filter;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => onFilterChange(option)}
                className={cn(
                  "min-h-11 shrink-0 rounded-full px-4.5 text-sm font-semibold transition duration-200",
                  active
                    ? "bg-forest text-white shadow-soft"
                    : "bg-white text-ink-soft ring-1 ring-line hover:text-forest hover:ring-forest/40",
                )}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" role="status">
        Menampilkan {photos.length} foto {filter === "Semua" ? "dari semua kategori" : `kategori ${filter}`}.
      </p>

      <ul
        key={filter}
        className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-3 lg:gap-x-6"
      >
        {visible.map((photo, index) => (
          <li key={photo.id} className="gallery-item" style={{ "--i": Math.min(index, 8) } as CSSProperties}>
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`Perbesar foto ${photo.title}, kategori ${photo.category}`}
              className="group block w-full rounded-2xl text-left sm:rounded-3xl"
            >
              <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-sage sm:rounded-3xl">
                <img
                  src={px(photo.id, 800, 600)}
                  alt={photo.alt}
                  className="size-full object-cover transition duration-700 ease-out group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-white/92 text-forest opacity-0 shadow-soft transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Maximize2 className="size-4" />
                </span>
              </span>
              <span className="mt-3 flex flex-col gap-0.5 px-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                <span className="text-sm font-semibold text-ink sm:text-[15px]">{photo.title}</span>
                <span className="shrink-0 text-xs text-ink-soft">{photo.category}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {photos.length > INITIAL_COUNT && (
        <div className="mt-8 flex justify-center sm:mt-10">
          <button
            type="button"
            onClick={() => {
              setExpanded((value) => !value);
              /* Saat diciutkan, kembali ke awal galeri supaya posisi baca tidak melompat. */
              if (expanded) {
                document
                  .getElementById("galeri")
                  ?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
              }
            }}
            aria-expanded={expanded}
            className="btn btn-outline"
          >
            <Images className="size-4" aria-hidden="true" />
            {expanded ? "Tampilkan lebih sedikit" : `Tampilkan ${hiddenCount} foto lainnya`}
          </button>
        </div>
      )}

      {lightboxIndex !== null && photos[lightboxIndex] && (
        <Lightbox photos={photos} index={lightboxIndex} onNavigate={setLightboxIndex} onClose={closeLightbox} />
      )}
    </section>
  );
}

/* ------------------------------ Lightbox ------------------------------ */

function Lightbox({
  photos,
  index,
  onNavigate,
  onClose,
}: {
  photos: GalleryPhoto[];
  index: number;
  onNavigate: (index: number) => void;
  onClose: () => void;
}) {
  const photo = photos[index];
  const total = photos.length;
  const dialogRef = useFocusTrap<HTMLDivElement>(true);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  useLockBodyScroll(true);

  const step = useCallback(
    (direction: 1 | -1) => onNavigate((index + direction + total) % total),
    [index, total, onNavigate],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") step(1);
      else if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, step]);

  /* Muat lebih dulu foto sebelum & sesudahnya agar perpindahan terasa instan. */
  useEffect(() => {
    if (total < 2) return;
    for (const direction of [1, -1]) {
      const neighbour = new Image();
      neighbour.src = px(photos[(index + direction + total) % total].id, 1600);
    }
  }, [index, photos, total]);

  const navButton =
    "absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-forest-night/60 text-white ring-1 ring-white/20 backdrop-blur-sm transition hover:bg-brand hover:text-ink sm:size-12";

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau foto: ${photo.title}`}
      className="animate-fade fixed inset-0 z-[100] flex flex-col bg-[#07130d]/95 text-white backdrop-blur-sm"
      onTouchStart={(event) => {
        const touch = event.touches[0];
        touchStart.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || total < 2) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - start.x;
        const dy = touch.clientY - start.y;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
      }}
    >
      <div className="flex items-center justify-between gap-4 px-4 pt-3 sm:px-6 sm:pt-4">
        <p className="text-sm font-medium text-white/75">
          <span className="font-semibold text-white">{index + 1}</span> / {total}
          <span className="mx-2 text-white/40" aria-hidden="true">
            ·
          </span>
          {photo.category}
        </p>
        <button
          type="button"
          onClick={onClose}
          data-autofocus
          aria-label="Tutup pratinjau foto"
          className="grid size-11 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-3 sm:px-20"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <LightboxImage key={photo.id} photo={photo} />

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Foto sebelumnya"
              className={cn(navButton, "left-2 sm:left-5")}
            >
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Foto berikutnya"
              className={cn(navButton, "right-2 sm:right-5")}
            >
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <div className="px-5 pt-1 pb-6 text-center sm:pb-8" aria-live="polite">
        <h3 className="font-display text-lg font-bold sm:text-xl">{photo.title}</h3>
        <p className="mx-auto mt-1 max-w-xl text-sm leading-relaxed text-white/75">{photo.desc}</p>
      </div>
    </div>,
    document.body,
  );
}

function LightboxImage({ photo }: { photo: GalleryPhoto }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn("relative max-w-full", !loaded && "min-h-48 min-w-48")}>
      {!loaded && (
        <span className="absolute inset-0 grid place-items-center" aria-hidden="true">
          <span className="size-8 animate-spin rounded-full border-2 border-white/25 border-t-white" />
        </span>
      )}
      <img
        src={px(photo.id, 1600)}
        alt={photo.alt}
        onLoad={() => setLoaded(true)}
        className={cn(
          "lightbox-image mx-auto block h-auto w-auto max-w-full rounded-2xl shadow-2xl transition-opacity duration-300",
          loaded ? "animate-pop opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
}
