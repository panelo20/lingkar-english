import { siteConfig } from "@/data/site.config";

export type QuizQuestionId = "purpose" | "level" | "duration";
export type QuizAnswers = Partial<Record<QuizQuestionId, string>>;

/** Poin per program, dikunci dengan id program (bukan urutan tampil). */
type ScoreRow = Record<string, number>;

/**
 * Tabel skor dari PRD bagian 7.1.
 *
 * Sengaja memakai id program, bukan posisi kolom: kalau nanti urutan
 * program diubah untuk klien lain, hasil kuis tidak ikut berubah diam-diam.
 * Jawaban yang tidak memberi poin tidak perlu ditulis (dianggap 0).
 */
const SCORES: Record<QuizQuestionId, Record<string, ScoreRow>> = {
  purpose: {
    speaking: { "speaking-intensif": 3, "paket-lengkap": 1 },
    toefl: { "grammar-fondasi": 1, "toefl-ielts-prep": 3 },
    career: {
      "speaking-intensif": 1,
      "toefl-ielts-prep": 1,
      "paket-lengkap": 2,
    },
    grammar: { "grammar-fondasi": 3, "paket-lengkap": 1 },
  },
  level: {
    beginner: { "grammar-fondasi": 2, "paket-lengkap": 1 },
    intermediate: {
      "speaking-intensif": 1,
      "toefl-ielts-prep": 1,
      "paket-lengkap": 1,
    },
    advanced: { "speaking-intensif": 1, "toefl-ielts-prep": 2 },
  },
  duration: {
    "2w": { "speaking-intensif": 1 },
    "1m": { "paket-lengkap": 1 },
    "2m": { "toefl-ielts-prep": 1, "paket-lengkap": 2 },
  },
};

export interface ScoredProgram {
  id: string;
  score: number;
}

export const QUIZ_QUESTION_IDS: QuizQuestionId[] = ["purpose", "level", "duration"];

/**
 * Hitung skor semua program lalu urutkan dari tertinggi.
 * Jika seri, urutan mengikuti urutan program di file data (PRD 7.1).
 */
export function scoreQuiz(answers: QuizAnswers): ScoredProgram[] {
  return siteConfig.programs
    .map((program, order) => {
      let score = 0;

      for (const questionId of QUIZ_QUESTION_IDS) {
        const answer = answers[questionId];
        if (!answer) continue;
        score += SCORES[questionId]?.[answer]?.[program.id] ?? 0;
      }

      return { id: program.id, score, order };
    })
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .map(({ id, score }) => ({ id, score }));
}

export function isQuizComplete(answers: QuizAnswers): boolean {
  return QUIZ_QUESTION_IDS.every((id) => Boolean(answers[id]));
}

export interface QuizRecommendation {
  best: ScoredProgram;
  alternative?: ScoredProgram;
}

export function getRecommendation(
  answers: QuizAnswers,
): QuizRecommendation | null {
  if (!isQuizComplete(answers)) return null;

  const ranked = scoreQuiz(answers);
  if (ranked.length === 0) return null;

  return { best: ranked[0], alternative: ranked[1] };
}

/** Label jawaban yang dipilih, untuk dirangkai jadi alasan dan pesan WA. */
export function getAnswerLabels(answers: QuizAnswers): Record<string, string> {
  const labels: Record<string, string> = {};

  for (const question of siteConfig.quiz.questions) {
    const chosen = answers[question.id];
    if (!chosen) continue;
    const option = question.options.find((item) => item.id === chosen);
    if (option) labels[question.id] = option.label;
  }

  return labels;
}

/**
 * Rangkai alasan satu kalimat dari jawaban.
 * Templatnya ada di config (`quiz.reasons`), jadi teksnya tetap bisa diganti
 * tanpa menyentuh komponen.
 */
export function buildQuizReason(
  programId: string,
  answers: QuizAnswers,
): string {
  // Anotasi eksplisit: tipe literal dari `satisfies` tidak punya index
  // signature, jadi id program di luar daftar akan gagal dikompilasi.
  const reasons: Record<string, string> = siteConfig.quiz.reasons;
  const template = reasons[programId] ?? "";
  const labels = getAnswerLabels(answers);

  return template.replace(/\{(\w+)\}/g, (whole: string, key: string) => {
    return labels[key] ?? whole;
  });
}
