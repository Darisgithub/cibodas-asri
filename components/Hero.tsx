import type { CSSProperties } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { HERO_PHOTO, HERO_SUMMARY, px } from "../data/site";
import { anchorTo } from "../lib/scroll";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section id="beranda" aria-labelledby="hero-title" className="shell pt-2 sm:pt-3">
      <div className="relative isolate flex min-h-[560px] items-end overflow-hidden rounded-[28px] bg-forest-deep sm:min-h-[580px] lg:min-h-[600px] lg:items-center lg:rounded-[36px]">
        <picture>
          <source media="(max-width: 639px)" srcSet={px(HERO_PHOTO, 800, 1100)} />
          <img
            src={px(HERO_PHOTO, 1920, 1080)}
            alt="Perbukitan hijau berselimut kabut saat matahari terbit"
            fetchPriority="high"
            className="hero-image absolute inset-0 -z-20 size-full object-cover"
          />
        </picture>
        <div className="hero-scrim absolute inset-0 -z-10" aria-hidden="true" />

        <div className="w-full max-w-[720px] px-6 pt-24 pb-8 sm:p-10 lg:p-16">
          <h1 id="hero-title">
            <span className="eyebrow animate-rise">Desa Wisata Cibodas Asri</span>
            <span
              className="animate-rise mt-5 block font-display text-[2.25rem] leading-[1.1] font-bold tracking-[-0.02em] text-white sm:text-5xl sm:leading-[1.08] lg:text-[3.5rem]"
              style={delay(90)}
            >
              Menyapa Alam&nbsp;Asri <span className="sm:block">di Kaki&nbsp;Gunung</span>
            </span>
          </h1>

          <p
            className="animate-rise mt-5 max-w-[34rem] text-base leading-relaxed text-white/90 sm:text-lg"
            style={delay(180)}
          >
            {HERO_SUMMARY}
          </p>

          <div className="animate-rise mt-8 flex flex-col gap-3 sm:flex-row" style={delay(270)}>
            <a href="#destinasi" onClick={anchorTo("destinasi")} className="btn btn-accent">
              Jelajahi Destinasi
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href="#kontak" onClick={anchorTo("kontak")} className="btn btn-light">
              <MessageCircle className="size-4" aria-hidden="true" />
              Hubungi Pengelola
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
