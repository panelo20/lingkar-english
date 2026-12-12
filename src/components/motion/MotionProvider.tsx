"use client";

import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Preferensi gerak dibaca oleh Framer Motion sendiri (lewat media query di
 * dalam efek), bukan saat render. Ini penting: memakai `useReducedMotion()`
 * langsung di komponen membuat HTML server dan klien berbeda lalu memicu
 * hydration mismatch saat pengguna mengaktifkan kurangi gerak.
 *
 * Dengan "user", transform dan skala dimatikan otomatis, sementara
 * perubahan opacity tetap ada supaya konten tidak pernah tak terlihat.
 *
 * `LazyMotion` + `domAnimation` memuat fitur animasi DOM saja (bukan seluruh
 * mesin gesture/drag/layout), jadi bundle awal jauh lebih kecil. Karena itu
 * komponen wajib memakai `m.*`, bukan `motion.*`; `strict` akan menegur
 * kalau ada yang keliru memakainya.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
