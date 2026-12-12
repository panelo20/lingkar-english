"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Preferensi gerak dibaca oleh Framer Motion sendiri (lewat media query di
 * dalam efek), bukan saat render. Ini penting: memakai `useReducedMotion()`
 * langsung di komponen membuat HTML server dan klien berbeda lalu memicu
 * hydration mismatch saat pengguna mengaktifkan kurangi gerak.
 *
 * Dengan "user", transform dan skala dimatikan otomatis, sementara
 * perubahan opacity tetap ada supaya konten tidak pernah tak terlihat.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
