"use client";

import { useEffect } from "react";

/**
 * Marks the section being read in the table of contents (aria-current="true" on its link).
 * Required on every article (Syauqi 2026-12-25). Styles: `.article-toc` in globals.css.
 */
export default function ActiveTocLink({ pilih, batas = 140 }: { pilih: string; batas?: number }) {
  useEffect(() => {
    const kotak = document.querySelector<HTMLElement>(pilih);
    if (!kotak) return;
    const pasangan = [...kotak.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')].flatMap((tautan) => {
      const judul = document.getElementById(decodeURIComponent(tautan.hash.slice(1)));
      return judul ? [{ tautan, judul }] : [];
    });
    if (!pasangan.length) return;

    let raf = 0;
    let aktif: HTMLAnchorElement | null = null;
    const tandai = () => {
      raf = 0;
      let kini = pasangan[0];
      for (const p of pasangan) if (p.judul.getBoundingClientRect().top <= batas) kini = p;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) kini = pasangan[pasangan.length - 1];
      if (kini.tautan === aktif) return;
      aktif?.removeAttribute("aria-current");
      aktif = kini.tautan;
      aktif.setAttribute("aria-current", "true");
      // Scroll the contents list only, never the page.
      let wadah: HTMLElement | null = aktif.parentElement;
      while (wadah && wadah !== document.body && !/(auto|scroll)/.test(getComputedStyle(wadah).overflowY)) wadah = wadah.parentElement;
      if (wadah && wadah !== document.body && wadah.scrollHeight > wadah.clientHeight) {
        const a = aktif.getBoundingClientRect();
        const w = wadah.getBoundingClientRect();
        if (a.top < w.top + 40 || a.bottom > w.bottom - 40) wadah.scrollTop += a.top - w.top - w.height / 2;
      }
    };
    const jadwalkan = () => {
      if (!raf) raf = requestAnimationFrame(tandai);
    };
    tandai();
    window.addEventListener("scroll", jadwalkan, { passive: true });
    window.addEventListener("resize", jadwalkan, { passive: true });
    return () => {
      window.removeEventListener("scroll", jadwalkan);
      window.removeEventListener("resize", jadwalkan);
      if (raf) cancelAnimationFrame(raf);
      aktif?.removeAttribute("aria-current");
    };
  }, [pilih, batas]);

  return null;
}
