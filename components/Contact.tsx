import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AlertCircle, CheckCircle2, Clock, LoaderCircle, Mail, Send, X } from "lucide-react";
import { SITE, SOCIALS, waLink } from "../data/site";
import { cn } from "../utils/cn";
import { FacebookIcon, InstagramIcon, TiktokIcon, WhatsAppIcon, YoutubeIcon } from "./icons";

const FIELDS = ["nama", "whatsapp", "pesan"] as const;
type FieldName = (typeof FIELDS)[number];
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;

const EMPTY: Values = { nama: "", whatsapp: "", pesan: "" };
const MAX_MESSAGE = 500;

const SOCIAL_ICONS = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
  tiktok: TiktokIcon,
} as const;

function validate(values: Values): Errors {
  const errors: Errors = {};

  const nama = values.nama.trim();
  if (!nama) errors.nama = "Nama lengkap wajib diisi.";
  else if (nama.length < 3) errors.nama = "Nama minimal 3 karakter.";
  else if (!/^\p{L}[\p{L} .,'’-]*$/u.test(nama)) errors.nama = "Nama hanya boleh berisi huruf dan spasi.";

  const nomor = values.whatsapp.replace(/[\s().-]/g, "");
  if (!nomor) errors.whatsapp = "Nomor WhatsApp wajib diisi.";
  else if (!/^(?:\+?62|0)8\d{8,11}$/.test(nomor)) errors.whatsapp = "Format 08xx atau +62 8xx, 10–13 digit.";

  const pesan = values.pesan.trim();
  if (!pesan) errors.pesan = "Tulis pertanyaan Anda terlebih dahulu.";
  else if (pesan.length < 10) errors.pesan = "Pertanyaan minimal 10 karakter.";
  else if (pesan.length > MAX_MESSAGE) errors.pesan = `Pertanyaan maksimal ${MAX_MESSAGE} karakter.`;

  return errors;
}

const controlClass =
  "w-full rounded-2xl border border-line bg-sand/70 px-4 text-[15px] text-ink transition placeholder:text-[#64756b] hover:border-forest/40 focus:border-forest focus:bg-white focus:ring-4 focus:ring-forest/15 focus:outline-none aria-[invalid=true]:border-red-600 aria-[invalid=true]:bg-red-50 aria-[invalid=true]:focus:ring-red-600/15";

function Field({
  name,
  label,
  error,
  aside,
  children,
}: {
  name: FieldName;
  label: string;
  error?: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`field-${name}`} className="mb-2 block text-sm font-semibold text-ink">
        {label}{" "}
        <span className="text-brand-ink" aria-hidden="true">
          *
        </span>
      </label>
      {children}
      <div className="mt-1.5 flex min-h-5 items-start justify-between gap-3 text-[13px] leading-5">
        {error ? (
          <p id={`field-${name}-error`} className="flex items-start gap-1.5 font-medium text-red-700">
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {error}
          </p>
        ) : (
          <span />
        )}
        {aside}
      </div>
    </div>
  );
}

export function Contact() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [sent, setSent] = useState<Values | null>(null);
  const [toastOpen, setToastOpen] = useState(false);
  const [summary, setSummary] = useState("");
  const timer = useRef(0);
  const successRef = useRef<HTMLHeadingElement>(null);

  const errors = validate(values);
  const shown = (name: FieldName) => (touched[name] ? errors[name] : undefined);
  const describe = (name: FieldName) => (shown(name) ? `field-${name}-error` : undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  useEffect(() => {
    if (!toastOpen) return;
    const id = window.setTimeout(() => setToastOpen(false), 6500);
    return () => window.clearTimeout(id);
  }, [toastOpen]);

  const change = (name: FieldName) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((current) => ({ ...current, [name]: event.target.value }));
  const blur = (name: FieldName) => () => setTouched((current) => ({ ...current, [name]: true }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const invalid = FIELDS.filter((name) => errors[name]);
    if (invalid.length > 0) {
      setTouched({ nama: true, whatsapp: true, pesan: true });
      setSummary(`${invalid.length} kolom perlu diperbaiki sebelum pertanyaan dapat dikirim.`);
      document.getElementById(`field-${invalid[0]}`)?.focus();
      return;
    }

    const payload: Values = {
      nama: values.nama.trim(),
      whatsapp: values.whatsapp.trim(),
      pesan: values.pesan.trim(),
    };
    setSummary("");
    setStatus("sending");
    /* Belum ada backend: pengiriman disimulasikan. Sambungkan ke endpoint desa di sini. */
    timer.current = window.setTimeout(() => {
      setSent(payload);
      setValues(EMPTY);
      setTouched({});
      setStatus("success");
      setToastOpen(true);
    }, 900);
  };

  const askAgain = () => {
    setStatus("idle");
    setSent(null);
    requestAnimationFrame(() => document.getElementById("field-nama")?.focus());
  };

  const messageLength = values.pesan.trim().length;

  return (
    <section id="kontak" aria-labelledby="kontak-title" className="shell pt-16 sm:pt-20 lg:pt-28">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-14">
        {/* Info kontak */}
        <div data-reveal>
          <h2 id="kontak-title" className="section-title">
            Rencanakan Kunjungan Anda
          </h2>
          <p className="section-lead">
            Tanyakan ketersediaan lahan camping, paket rombongan, atau kondisi jalur curug. Pengelola membalas
            langsung pada jam layanan.
          </p>

          <ul className="card mt-7 divide-y divide-line px-5">
            <li className="flex items-start gap-3.5 py-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sage text-forest">
                <Clock className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-wide text-ink-soft uppercase">Jam layanan pengelola</p>
                <p className="mt-0.5 text-[15px] font-semibold text-ink">Setiap hari, 07.00–17.00 WIB</p>
                <p className="text-[13px] text-ink-soft">Pesan di luar jam layanan dibalas esok pagi.</p>
              </div>
            </li>
            <li className="flex items-start gap-3.5 py-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sage text-forest">
                <WhatsAppIcon className="size-5" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-wide text-ink-soft uppercase">WhatsApp pengelola</p>
                <p className="mt-0.5">
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="-my-3 inline-block py-3 text-[15px] font-semibold text-ink underline decoration-line decoration-2 underline-offset-4 transition-colors hover:text-forest hover:decoration-brand"
                  >
                    {SITE.whatsappDisplay}
                  </a>
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3.5 py-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sage text-forest">
                <Mail className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-wide text-ink-soft uppercase">Email</p>
                <p className="mt-0.5">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="-my-3 inline-block py-3 text-[15px] font-semibold text-ink underline decoration-line decoration-2 underline-offset-4 transition-colors hover:text-forest hover:decoration-brand"
                  >
                    {SITE.email}
                  </a>
                </p>
              </div>
            </li>
          </ul>

          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-5 w-full sm:w-auto"
          >
            <WhatsAppIcon className="size-5" />
            Chat via WhatsApp
          </a>

          <div className="mt-7">
            <h3 className="text-sm font-semibold text-ink">Ikuti kabar desa</h3>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {SOCIALS.map((social) => {
                const Icon = SOCIAL_ICONS[social.key];
                return (
                  <li key={social.key}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={social.label}
                      aria-label={`${social.label} Desa Wisata Cibodas Asri (membuka tab baru)`}
                      className="grid size-11 place-items-center rounded-full bg-white text-forest ring-1 ring-line transition hover:-translate-y-0.5 hover:bg-forest hover:text-white hover:ring-forest"
                    >
                      <Icon className="size-5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Formulir tanya jawab */}
        <div className="card p-6 sm:p-8 lg:rounded-[28px]" data-reveal data-reveal-delay={80}>
          {status === "success" && sent ? (
            <div className="animate-pop flex flex-col items-start">
              <span className="grid size-14 place-items-center rounded-full bg-sage text-forest">
                <CheckCircle2 className="size-7" aria-hidden="true" />
              </span>
              <h3
                ref={successRef}
                tabIndex={-1}
                className="mt-5 font-display text-2xl leading-tight font-bold text-ink outline-none"
              >
                Pertanyaan terkirim. Terima kasih, {sent.nama.split(" ")[0]}!
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                Pengelola akan membalas ke WhatsApp <strong className="font-semibold text-ink">{sent.whatsapp}</strong>{" "}
                pada jam layanan, 07.00–17.00 WIB.
              </p>
              <blockquote className="mt-5 w-full rounded-2xl bg-sage p-4 text-sm leading-relaxed text-ink">
                <span className="mb-1 block text-xs font-semibold tracking-wide text-ink-soft uppercase">
                  Pertanyaan Anda
                </span>
                {sent.pesan}
              </blockquote>
              <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row">
                <a
                  href={waLink(`Halo Pengelola Desa Wisata Cibodas Asri, saya ${sent.nama}. ${sent.pesan}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <WhatsAppIcon className="size-5" />
                  Lanjutkan di WhatsApp
                </a>
                <button type="button" onClick={askAgain} className="btn btn-outline">
                  Kirim pertanyaan lain
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate aria-labelledby="form-title">
              <h3 id="form-title" className="font-display text-xl font-bold text-ink">
                Formulir Tanya Jawab
              </h3>
              <p className="mt-1 text-sm text-ink-soft">
                Semua kolom bertanda <span className="font-semibold text-brand-ink">*</span> wajib diisi.
              </p>
              <p className="sr-only" role="alert">
                {summary}
              </p>

              <div className="mt-6 grid gap-x-5 gap-y-3 sm:grid-cols-2">
                <Field name="nama" label="Nama lengkap" error={shown("nama")}>
                  <input
                    id="field-nama"
                    name="nama"
                    type="text"
                    autoComplete="name"
                    placeholder="Mis. Sari Wulandari"
                    value={values.nama}
                    onChange={change("nama")}
                    onBlur={blur("nama")}
                    required
                    aria-invalid={Boolean(shown("nama"))}
                    aria-describedby={describe("nama")}
                    className={cn(controlClass, "h-12")}
                  />
                </Field>
                <Field name="whatsapp" label="Nomor WhatsApp" error={shown("whatsapp")}>
                  <input
                    id="field-whatsapp"
                    name="whatsapp"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="Mis. 0812-3456-7890"
                    value={values.whatsapp}
                    onChange={change("whatsapp")}
                    onBlur={blur("whatsapp")}
                    required
                    aria-invalid={Boolean(shown("whatsapp"))}
                    aria-describedby={describe("whatsapp")}
                    className={cn(controlClass, "h-12")}
                  />
                </Field>
              </div>

              <div className="mt-3">
                <Field
                  name="pesan"
                  label="Pertanyaan"
                  error={shown("pesan")}
                  aside={
                    <span
                      className={cn(
                        "shrink-0 tabular-nums",
                        messageLength > MAX_MESSAGE ? "font-semibold text-red-700" : "text-ink-soft",
                      )}
                    >
                      {messageLength}/{MAX_MESSAGE}
                    </span>
                  }
                >
                  <textarea
                    id="field-pesan"
                    name="pesan"
                    rows={5}
                    placeholder="Mis. Apakah lahan camping masih tersedia untuk 12 orang akhir pekan ini?"
                    value={values.pesan}
                    onChange={change("pesan")}
                    onBlur={blur("pesan")}
                    required
                    aria-invalid={Boolean(shown("pesan"))}
                    aria-describedby={describe("pesan")}
                    className={cn(controlClass, "min-h-32 resize-y py-3 leading-relaxed")}
                  />
                </Field>
              </div>

              <div className="mt-5 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[13px] leading-relaxed text-ink-soft sm:max-w-[17rem]">
                  Data Anda hanya dipakai untuk membalas pertanyaan ini.
                </p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn btn-primary w-full disabled:cursor-progress disabled:opacity-80 sm:w-auto"
                >
                  {status === "sending" ? (
                    <>
                      <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                      Mengirim…
                    </>
                  ) : (
                    <>
                      Kirim Pertanyaan
                      <Send className="size-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Notifikasi sukses */}
      {createPortal(
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed inset-x-4 bottom-4 z-[110] flex justify-center sm:inset-x-auto sm:right-6 sm:bottom-6"
        >
          {toastOpen && (
            <div className="animate-rise pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl bg-forest-night p-4 text-white shadow-lift ring-1 ring-white/10">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-bright" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">Pertanyaan berhasil dikirim</p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-white/80">
                  Pengelola akan membalas melalui WhatsApp pada jam layanan.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setToastOpen(false)}
                aria-label="Tutup notifikasi"
                className="-m-2 grid size-11 shrink-0 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>,
        document.body,
      )}
    </section>
  );
}
