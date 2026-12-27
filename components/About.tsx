import { Info, MoonStar, SquareParking, Toilet, Users } from "lucide-react";
import { ABOUT_PHOTO, ABOUT_STATS, RULES, SITE, px } from "../data/site";

const FACILITIES = [
  { icon: SquareParking, title: "Parkir", desc: "Motor, mobil, dan bus kecil. Dijaga petugas." },
  { icon: Toilet, title: "Toilet", desc: "Air bersih mengalir, dekat pos dan area kemah." },
  { icon: MoonStar, title: "Musala", desc: "Tempat wudu, mukena, dan sarung tersedia." },
  { icon: Info, title: "Pos Informasi", desc: "Tiket, peta jalur, pemandu, dan P3K." },
];

export function About() {
  return (
    <section id="tentang" aria-labelledby="tentang-title" className="shell pt-16 sm:pt-20 lg:pt-28">
      <div className="rounded-[28px] bg-sage p-4 sm:p-6 lg:rounded-[36px] lg:p-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12">
          <div
            className="relative min-h-[240px] overflow-hidden rounded-3xl bg-line sm:min-h-[320px] lg:min-h-[440px]"
            data-reveal
          >
            <img
              src={px(ABOUT_PHOTO.id, 1000, 900)}
              alt={ABOUT_PHOTO.alt}
              className="absolute inset-0 size-full object-cover"
            />
            <p className="absolute bottom-3 left-3 rounded-full bg-white/92 px-3.5 py-2 text-xs font-semibold text-forest shadow-soft backdrop-blur-sm">
              Dikelola warga sejak 2016
            </p>
          </div>

          <div className="flex flex-col justify-center px-1 pb-1 sm:px-2 lg:py-6 lg:pr-6 lg:pl-0" data-reveal>
            <p>
              <span className="eyebrow">Tentang Kami</span>
            </p>
            <h2 id="tentang-title" className="section-title mt-4 text-balance lg:text-[2rem]">
              Wisata Berbasis Komunitas yang Menjaga Kelestarian Alam
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft sm:text-base">
              Desa Wisata Cibodas Asri dikelola Kelompok Sadar Wisata (Pokdarwis) Cibodas Asri bersama BUMDes.
              Pemandu, juru masak, sampai petugas parkir adalah warga desa — dan sebagian pendapatan tiket kembali
              untuk merawat hutan, mata air, serta jalur curug.
            </p>
            <p className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
              <Users className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-ink">Pengelola: {SITE.manager}.</strong> Sekretariat di Pos
                Informasi, gerbang utama desa.
              </span>
            </p>

            <dl className="mt-7 flex flex-col gap-3 border-t border-forest/15 pt-6 sm:flex-row sm:gap-0 sm:divide-x sm:divide-forest/15">
              {ABOUT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-baseline justify-between gap-4 sm:flex-col-reverse sm:items-start sm:justify-start sm:gap-1 sm:px-5 sm:first:pl-0 sm:last:pr-0 xl:px-6"
                >
                  <dt className="text-sm text-ink-soft">{stat.label}</dt>
                  <dd className="font-display text-xl font-bold whitespace-nowrap text-forest sm:text-[1.375rem] xl:text-2xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:mt-6 lg:mt-8 lg:grid-cols-2 lg:gap-6">
          <div className="rounded-3xl bg-white p-5 sm:p-6" data-reveal>
            <h3 className="font-display text-lg font-bold text-ink">Fasilitas Dasar</h3>
            <ul className="mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-2">
              {FACILITIES.map((facility) => (
                <li key={facility.title} className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sage text-forest">
                    <facility.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">{facility.title}</span>
                    <span className="block text-[13px] leading-snug text-ink-soft">{facility.desc}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-white p-5 sm:p-6" data-reveal data-reveal-delay={80}>
            <h3 className="font-display text-lg font-bold text-ink">Aturan Kunjungan</h3>
            <ol className="mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-2">
              {RULES.map((rule, index) => (
                <li key={rule.lead} className="flex items-start gap-3">
                  <span
                    className="grid size-6 shrink-0 place-items-center rounded-full bg-forest text-[11px] font-bold text-white"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">{rule.lead}</span>
                    <span className="block text-[13px] leading-snug text-ink-soft">{rule.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
