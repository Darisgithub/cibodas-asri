import type { MouseEvent } from "react";

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Gulir halus ke section, perbarui hash, dan pindahkan fokus agar ramah keyboard. */
export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });

  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });

  try {
    window.history.replaceState(null, "", `#${id}`);
  } catch {
    /* Pratinjau ber-sandbox bisa menolak perubahan URL — aman diabaikan. */
  }
}

/**
 * onClick untuk tautan `#id`. `before` dijalankan dulu (mis. menutup drawer),
 * lalu gulir ditunda satu frame supaya kunci scroll sempat dilepas.
 */
export function anchorTo(id: string, before?: () => void) {
  return (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    if (before) {
      before();
      requestAnimationFrame(() => scrollToId(id));
    } else {
      scrollToId(id);
    }
  };
}
