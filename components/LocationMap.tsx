import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MapPin, Navigation, Route, SquareParking, Timer } from "lucide-react";
import {
  LOCATION_LEAD,
  MAPS_DIRECTIONS_URL,
  MAPS_EMBED_URL,
  MAPS_PLACE_URL,
  PARKING_TEXT,
  ROUTE_TEXT,
  SITE,
  TRAVEL_TIMES,
} from "../data/site";
import { cn } from "../utils/cn";

export function LocationMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);

  /* Peta dimuat saat mendekati layar, atau sesaat setelah halaman selesai dimuat —
     mana yang lebih dulu — supaya tidak berebut jaringan dengan foto di atasnya. */
  useEffect(() => {
    const node = mapRef.current;
    let timer = 0;
    const start = () => setShouldLoad(true);
    const schedule = () => {
      timer = window.setTimeout(start, 1200);
    };

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    let observer: IntersectionObserver | undefined;
    if (node && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            start();
            observer?.disconnect();
          }
        },
        { rootMargin: "600px 0px" },
      );
      observer.observe(node);
    }

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", schedule);
      observer?.disconnect();
    };
  }, []);

  return (
    <section id="lokasi" aria-labelledby="lokasi-title" className="shell pt-16 sm:pt-20 lg:pt-28">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4" data-reveal>
        <div>
          <h2 id="lokasi-title" className="section-title">
            Lokasi &amp; Rute Menuju Desa
          </h2>
          <p className="section-lead">{LOCATION_LEAD}</p>
        </div>
        <a
          href={MAPS_PLACE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline min-h-11 px-5 text-sm"
        >
          Buka di Google Maps
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-6">
        <div
          ref={mapRef}
          className="map-placeholder relative min-h-[320px] overflow-hidden rounded-3xl ring-1 ring-line sm:min-h-[400px] lg:min-h-[480px] lg:rounded-[28px]"
          data-reveal
        >
          {/* Penanda statis: tetap terlihat bila iframe peta lambat, diblokir, atau gagal dimuat */}
          <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
            <div className="flex flex-col items-center text-center">
              <span className="grid size-12 place-items-center rounded-full bg-forest text-white shadow-lift">
                <MapPin className="size-6" />
              </span>
              <span className="mt-3 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-forest shadow-soft">
                {SITE.name}
              </span>
              <span className="mt-2 text-xs font-medium text-ink-soft">{SITE.addressShort}</span>
            </div>
          </div>

          {shouldLoad && (
            <iframe
              title="Peta lokasi Desa Wisata Cibodas Asri di Google Maps"
              src={MAPS_EMBED_URL}
              onLoad={() => setLoaded(true)}
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className={cn(
                "absolute inset-0 size-full rounded-[inherit] border-0 transition-opacity duration-500 focus-visible:-outline-offset-4",
                loaded ? "opacity-100" : "opacity-0",
              )}
            />
          )}
        </div>

        <div className="card flex flex-col p-6 sm:p-7 lg:rounded-[28px]" data-reveal data-reveal-delay={80}>
          <div className="flex items-start gap-3.5">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand/15 text-brand-ink">
              <MapPin className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-lg leading-snug font-bold text-ink">Pos Informasi Cibodas Asri</h3>
              <address className="mt-1 text-sm leading-relaxed text-ink-soft not-italic">{SITE.address}</address>
            </div>
          </div>

          <ul className="mt-5 divide-y divide-line border-t border-line">
            <li className="flex gap-3.5 py-4">
              <Route className="mt-0.5 size-5 shrink-0 text-forest" aria-hidden="true" />
              <div>
                <h4 className="text-sm font-semibold text-ink">Rute</h4>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{ROUTE_TEXT}</p>
              </div>
            </li>

            <li className="flex gap-3.5 py-4">
              <Timer className="mt-0.5 size-5 shrink-0 text-forest" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-semibold text-ink">Estimasi waktu tempuh</h4>
                <div className="mt-1.5">
                  <ul className="space-y-1.5 text-sm">
                    {TRAVEL_TIMES.map((item) => (
                      <li key={item.from} className="flex items-baseline justify-between gap-3">
                        <span className="text-ink-soft">{item.from}</span>
                        <span className="shrink-0 font-semibold text-ink">{item.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>

            <li className="flex gap-3.5 py-4">
              <SquareParking className="mt-0.5 size-5 shrink-0 text-forest" aria-hidden="true" />
              <div>
                <h4 className="text-sm font-semibold text-ink">Area parkir</h4>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{PARKING_TEXT}</p>
              </div>
            </li>
          </ul>

          <a
            href={MAPS_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-auto w-full"
          >
            <Navigation className="size-4" aria-hidden="true" />
            Petunjuk Arah
          </a>
        </div>
      </div>
    </section>
  );
}
