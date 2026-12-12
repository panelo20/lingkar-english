"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site.config";
import { cn } from "@/lib/utils";
import { generalWaLink } from "@/lib/whatsapp";

/**
 * Tombol WA melayang (PRD bagian 6): hanya untuk layar kecil, karena di
 * desktop tombol yang sama sudah ada di navbar. Muncul setelah pengguna
 * melewati hero, supaya tidak menutupi dua tombol utama di awal halaman.
 *
 * Animasi masuk memakai transisi CSS, bukan Framer Motion: tombol ini selalu
 * ada di halaman, jadi tidak sepadan memuat mesin animasi hanya untuknya.
 */
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const frame = useRef(0);

  useEffect(() => {
    const hero = document.getElementById("atas");

    const update = () => {
      const threshold = hero ? hero.offsetHeight * 0.55 : 420;
      setVisible(window.scrollY > threshold);
    };

    // Scroll bisa memicu puluhan event per detik; satu pembacaan layout per
    // frame sudah cukup.
    const onScroll = () => {
      if (frame.current) return;
      frame.current = window.requestAnimationFrame(() => {
        frame.current = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame.current) window.cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 transition-[opacity,transform] duration-300 ease-out-soft motion-reduce:transition-none lg:hidden",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <a
        href={generalWaLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={siteConfig.copy.nav.cta}
        tabIndex={visible ? undefined : -1}
        aria-hidden={visible ? undefined : true}
        className="flex size-14 items-center justify-center rounded-full bg-paddy text-primary-foreground shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-paddy-deep active:translate-y-0"
      >
        <MessageCircle aria-hidden className="size-6" strokeWidth={1.8} />
      </a>
    </div>
  );
}
