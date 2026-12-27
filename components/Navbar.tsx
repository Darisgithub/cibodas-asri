import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Clock, Menu, X } from "lucide-react";
import { NAV_ITEMS, waLink } from "../data/site";
import { useFocusTrap, useLockBodyScroll, useScrolled } from "../hooks";
import { anchorTo } from "../lib/scroll";
import { cn } from "../utils/cn";
import { LogoMark, WhatsAppIcon } from "./icons";

function Brand() {
  return (
    <>
      <LogoMark className="size-10 shrink-0" />
      <span className="leading-none">
        <span className="block text-[10px] font-bold tracking-[0.18em] text-brand-ink uppercase">Desa Wisata</span>
        <span className="mt-1 block font-display text-[17px] font-bold text-forest">Cibodas Asri</span>
      </span>
    </>
  );
}

export function Navbar({ activeId }: { activeId: string }) {
  const scrolled = useScrolled(12);
  const [open, setOpen] = useState(false);
  const drawerRef = useFocusTrap<HTMLDivElement>(open);
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
          scrolled
            ? "border-line bg-sand/90 shadow-[0_10px_30px_-22px_rgb(20_38_29/0.5)] backdrop-blur-md"
            : "border-transparent bg-sand",
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <a
            href="#beranda"
            onClick={anchorTo("beranda")}
            aria-label="Desa Wisata Cibodas Asri — kembali ke Home"
            className="flex items-center gap-2.5 rounded-full pr-2"
          >
            <Brand />
          </a>

          <nav aria-label="Navigasi utama" className="hidden lg:block">
            <ul className="flex items-center gap-0.5 xl:gap-2">
              {NAV_ITEMS.map((item) => {
                const active = item.id === activeId;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={anchorTo(item.id)}
                      aria-current={active ? "location" : undefined}
                      className={cn(
                        "relative block rounded-full px-3.5 py-2.5 text-sm font-medium transition-colors",
                        active ? "text-forest" : "text-ink-soft hover:text-forest",
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-3.5 bottom-1 h-0.5 origin-left rounded-full bg-brand transition-transform duration-300",
                          active ? "scale-x-100" : "scale-x-0",
                        )}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary hidden min-h-11 px-5 text-sm sm:inline-flex"
            >
              <WhatsAppIcon className="size-4" />
              Hubungi Kami
            </a>
            {/* Di layar kecil: tombol WhatsApp ringkas agar kontak tetap satu ketukan */}
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hubungi pengelola lewat WhatsApp"
              className="grid size-11 place-items-center rounded-full bg-forest text-white transition hover:bg-forest-deep sm:hidden"
            >
              <WhatsAppIcon className="size-5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Buka menu navigasi"
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls="menu-seluler"
              className="grid size-11 place-items-center rounded-full bg-white text-forest ring-1 ring-line transition hover:bg-sage lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Drawer seluler — di-portal ke <body> agar tidak terpengaruh backdrop-filter navbar */}
      {createPortal(
        <div
          className={cn(
            "fixed inset-0 z-[90] overflow-hidden transition-[visibility] duration-300 lg:hidden",
            open ? "visible" : "pointer-events-none invisible",
          )}
          inert={!open}
        >
          <div
            aria-hidden="true"
            onClick={close}
            className={cn(
              "absolute inset-0 bg-forest-night/55 backdrop-blur-[2px] transition-opacity duration-300",
              open ? "opacity-100" : "opacity-0",
            )}
          />
          <div
            ref={drawerRef}
            id="menu-seluler"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
            className={cn(
              "absolute inset-y-0 right-0 flex w-[86%] max-w-[360px] flex-col overflow-y-auto bg-sand shadow-2xl transition-transform duration-300 ease-out",
              open ? "translate-x-0" : "translate-x-full",
            )}
          >
            <div className="flex items-center justify-between px-5 pt-3">
              <span className="flex items-center gap-2.5">
                <Brand />
              </span>
              <button
                type="button"
                onClick={close}
                data-autofocus
                aria-label="Tutup menu navigasi"
                className="grid size-11 place-items-center rounded-full bg-white text-forest ring-1 ring-line transition hover:bg-sage"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Navigasi seluler" className="mt-6 px-3">
              <ul className="space-y-1">
                {NAV_ITEMS.map((item, index) => {
                  const active = item.id === activeId;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={anchorTo(item.id, close)}
                        aria-current={active ? "location" : undefined}
                        className={cn(
                          "flex min-h-14 items-center justify-between rounded-2xl px-4 font-display text-xl font-bold transition-colors",
                          active ? "bg-sage text-forest" : "text-ink hover:bg-sage",
                        )}
                      >
                        {item.label}
                        <span className="font-sans text-xs font-semibold text-brand-ink">0{index + 1}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-auto space-y-3 p-5">
              <p className="flex items-start gap-3 rounded-2xl bg-sage p-4 text-sm leading-relaxed text-ink-soft">
                <Clock className="mt-0.5 size-5 shrink-0 text-forest" aria-hidden="true" />
                <span>
                  <strong className="block font-semibold text-ink">Buka setiap hari</strong>
                  Wisata 07.00–17.00 WIB · Camping 24 jam
                </span>
              </p>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
                <WhatsAppIcon className="size-5" />
                Chat WhatsApp Pengelola
              </a>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
