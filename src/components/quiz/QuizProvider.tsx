"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/**
 * Hasil kuis disimpan di state klien (PRD 7.1) supaya section Program bisa
 * menandai kartu yang cocok. Tidak ada penyimpanan permanen: begitu halaman
 * dimuat ulang, penandaannya hilang.
 */
interface QuizResultContext {
  recommendedId: string | null;
  setRecommendedId: (id: string | null) => void;
}

const QuizResult = createContext<QuizResultContext | null>(null);

export function QuizProvider({ children }: { children: ReactNode }) {
  const [recommendedId, setRecommendedId] = useState<string | null>(null);

  const value = useMemo(
    () => ({ recommendedId, setRecommendedId }),
    [recommendedId],
  );

  return <QuizResult.Provider value={value}>{children}</QuizResult.Provider>;
}

/** Null di luar provider — komponen tetap aman dirender sendiri-sendiri. */
export function useQuizRecommendation(): QuizResultContext | null {
  return useContext(QuizResult);
}
