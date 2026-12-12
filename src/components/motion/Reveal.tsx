"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Muncul sekali saat elemen masuk viewport.
 *
 * Keadaan tersembunyi diatur CSS lewat kelas `.js` di <html>, jadi kalau
 * JavaScript tidak jalan, konten tetap tampil tanpa animasi apa pun.
 */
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

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      node.classList.add("is-in");
      return;
    }

    /*
      Cadangan untuk elemen yang sudah terlihat saat halaman dimuat
      (mis. pengguna membuka tautan #sehari): IntersectionObserver hanya
      memanggil callback saat status berubah, jadi kalau elemen sudah
      terlihat penuh sejak awal, tidak ada callback sama sekali.
    */
    const rect = node.getBoundingClientRect();
    const alreadyVisible =
      rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    if (alreadyVisible) {
      node.classList.add("is-in");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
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
