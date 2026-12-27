import { useEffect, useRef, useState } from "react";

/** true setelah halaman digulir melewati `threshold` px. */
export function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);

  return scrolled;
}

/** Mengembalikan id section yang sedang berada di bawah navbar. `ids` harus referensi stabil. */
export function useScrollSpy(ids: readonly string[], offset = 140) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top - offset <= 0) current = id;
      }
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) current = ids[ids.length - 1];
      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ids, offset]);

  return active;
}

/** Mengunci scroll halaman saat drawer / lightbox terbuka, tanpa layout bergeser. */
export function useLockBodyScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    const body = document.body;
    const scrollbar = window.innerWidth - root.clientWidth;
    const previousOverflow = root.style.overflow;
    const previousPadding = body.style.paddingRight;

    root.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    return () => {
      root.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
    };
  }, [locked]);
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Menjaga fokus keyboard tetap di dalam dialog selama `active`.
 * Fokus awal ke elemen ber-`data-autofocus`, lalu dikembalikan ke pemicu saat ditutup.
 */
export function useFocusTrap<T extends HTMLElement>(active: boolean) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!active || !node) return;

    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusable = () =>
      Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.getClientRects().length > 0);

    (node.querySelector<HTMLElement>("[data-autofocus]") ?? focusable()[0])?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const items = focusable();
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      if (event.shiftKey && (current === first || !node.contains(current))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (current === last || !node.contains(current))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      const current = document.activeElement;
      if (!current || current === document.body || node.contains(current)) {
        previous?.focus({ preventScroll: true });
      }
    };
  }, [active]);

  return ref;
}

/**
 * Animasi muncul saat scroll untuk elemen ber-`data-reveal`.
 *
 * Konten SELALU terlihat saat halaman dimuat. Elemen di bawah layar baru
 * disembunyikan ketika pengguna mulai menggulir, lalu dimunculkan saat masuk
 * layar. Dengan begitu halaman tetap utuh untuk tangkapan layar penuh,
 * mode cetak, atau bila JavaScript terlambat berjalan.
 */
export function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let armed = false;
    let pending: HTMLElement[] = [];
    let frame = 0;

    const show = (el: HTMLElement) => {
      const delay = Number(el.dataset.revealDelay ?? 0);
      if (delay) el.style.animationDelay = `${delay}ms`;
      el.classList.remove("reveal-pending");
      el.classList.add("reveal-in");
      el.addEventListener(
        "animationend",
        () => {
          el.classList.remove("reveal-in");
          el.style.animationDelay = "";
        },
        { once: true },
      );
    };

    /* Munculkan semua elemen tertunda yang sudah berada di atas garis 92% layar —
       termasuk yang terlewati saat lompat jauh, sehingga tidak ada konten tertinggal tersembunyi. */
    const pass = () => {
      frame = 0;
      const line = window.innerHeight * 0.92;
      pending = pending.filter((el) => {
        if (el.getBoundingClientRect().top < line) {
          show(el);
          return false;
        }
        return true;
      });
    };

    const schedule = () => {
      if (armed && pending.length > 0 && !frame) frame = requestAnimationFrame(pass);
    };

    /* Hanya gulir oleh pengguna yang "mengaktifkan" efek ini; resize saja tidak. */
    const onScroll = () => {
      if (!armed) {
        armed = true;
        const viewport = window.innerHeight;
        pending = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
          (el) => el.getBoundingClientRect().top > viewport,
        );
        pending.forEach((el) => el.classList.add("reveal-pending"));
      }
      schedule();
    };

    /* Layout bisa bergeser tanpa scroll (rotasi layar, galeri diciutkan) → periksa ulang. */
    const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(schedule) : undefined;
    resizeObserver?.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
      pending.forEach((el) => el.classList.remove("reveal-pending"));
    };
  }, []);
}
