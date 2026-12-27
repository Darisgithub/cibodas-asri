import { ArrowRight } from "lucide-react";
import { HIGHLIGHTS, px, type GalleryFilter } from "../data/site";

/** `onSelect` membuka Foto Galeri dengan filter yang dipilih. */
export function Highlights({ onSelect }: { onSelect: (filter: GalleryFilter) => void }) {
  return (
    <section id="destinasi" aria-labelledby="destinasi-title" className="shell pt-14 lg:pt-16">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2" data-reveal>
        <div>
          <h2 id="destinasi-title" className="section-title">
            Empat Pengalaman Unggulan
          </h2>
          <p className="section-lead">
            Semuanya bisa dijangkau berjalan kaki dari pos informasi. Mulai dari yang paling Anda suka.
          </p>
        </div>
        <a
          href="#galeri"
          onClick={(event) => {
            event.preventDefault();
            onSelect("Semua");
          }}
          className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-ink transition-colors hover:text-forest"
        >
          Lihat semua foto
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </a>
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.map((item, index) => (
          <li key={item.title} className="flex" data-reveal data-reveal-delay={index * 70}>
            <article className="card group flex w-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift">
              <div className="aspect-[16/10] overflow-hidden bg-sage sm:aspect-[4/3]">
                <img
                  src={px(item.photoId, 800, 600)}
                  alt={item.alt}
                  className="size-full object-cover transition duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[11px] font-bold tracking-[0.14em] text-brand-ink uppercase">{item.label}</p>
                <h3 className="mt-2 font-display text-xl leading-snug font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.desc}</p>
                <button
                  type="button"
                  onClick={() => onSelect(item.category)}
                  aria-label={`Lihat foto ${item.label} di galeri`}
                  className="group/link mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-3 text-sm font-semibold text-forest transition-colors hover:text-brand-ink"
                >
                  Lihat foto
                  <ArrowRight
                    className="size-4 transition-transform group-hover/link:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
