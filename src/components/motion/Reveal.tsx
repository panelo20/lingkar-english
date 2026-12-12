"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Muncul sekali saat elemen masuk viewport.
 *
 * Keadaan tersembunyi diatur CSS lewat kelas `.js` di <html>, jadi kalau
 * JavaScript tidak jalan, konten tetap tampil tanpa animasi apa pun.
 *
 * Satu IntersectionObserver dipakai bersama semua elemen (bukan satu per
 * elemen), dan tidak ada pembacaan `getBoundingClientRect` sama sekali:
 * observer sudah memanggil callback sekali saat `observe()` untuk elemen yang
 * memang sudah terlihat. Membaca layout di situ hanya memicu reflow berantai.
 */
let sharedObserver: IntersectionObserver | null = null;

function observer(): IntersectionObserver {
  sharedObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        sharedObserver?.unobserve(entry.target);
      }
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
  );

  return sharedObserver;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.add("is-in");
      return;
    }

    const io = observer();
    io.observe(node);
    return () => io.unobserve(node);
  }, []);

  return (
    <Tag
      ref={ref}
      className={cn("reveal", className)}
      style={
        {
          "--delay": `${delay}s`,
          "--rise-y": `${y}px`,
        } as React.CSSProperties
      }
    >
      {children}
    </Tag>
  );
}
