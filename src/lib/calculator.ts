import { siteConfig } from "@/data/site.config";

/**
 * Perhitungan biaya total (PRD 7.2). Semua fungsi di file ini murni:
 * tidak menyentuh DOM dan hanya membaca `siteConfig`, jadi hasilnya sama
 * di server maupun di klien dan mudah diuji manual.
 */
export interface CostInput {
  programId: string;
  /** Durasi belajar dalam minggu. */
  weeks: number;
  /** Kunci tipe kos, mis. "Standar" — harus ada di `costs.kosPerMonth`. */
  kos: string;
  /** Kunci pilihan makan, mis. "Warung" — harus ada di `costs.mealPerDay`. */
  meal: string;
}

export interface CostBreakdown {
  program: number;
  kos: number;
  meal: number;
  total: number;
}

/** Pilihan durasi dari config, dipakai komponen untuk merender tombol. */
export const WEEKS_OPTIONS: number[] = siteConfig.costs.weeksOptions;

/**
 * Anotasi eksplisit: `satisfies` di config menyempitkan tipe ke kunci literal,
 * sehingga kunci dari luar daftar (mis. setelah klien mengganti nama tipe kos)
 * tidak bisa diindeks. Record<string, number> menjaga fungsi ini tetap umum.
 */
const kosPerMonth: Record<string, number> = siteConfig.costs.kosPerMonth;
const mealPerDay: Record<string, number> = siteConfig.costs.mealPerDay;

export const KOS_OPTIONS: string[] = Object.keys(kosPerMonth);
export const MEAL_OPTIONS: string[] = Object.keys(mealPerDay);
export const KOS_PRICES = kosPerMonth;
export const MEAL_PRICES = mealPerDay;

/**
 * Hitung rincian biaya. Mengembalikan `null` kalau input tidak dikenal
 * (mis. id program atau kunci kos yang salah), supaya komponen bisa
 * menampilkan keadaan kosong alih-alih angka palsu.
 */
export function calculateCost({
  programId,
  weeks,
  kos,
  meal,
}: CostInput): CostBreakdown | null {
  const program = siteConfig.programs.find((item) => item.id === programId);
  const kosMonthly = kosPerMonth[kos];
  const mealDaily = mealPerDay[meal];

  if (!program) return null;
  if (kosMonthly === undefined || mealDaily === undefined) return null;
  if (!Number.isFinite(weeks) || weeks <= 0) return null;

  const biayaProgram = program.pricePerWeek * weeks;
  const biayaKos = Math.round(kosMonthly * (weeks / 4));
  const biayaMakan = mealDaily * 7 * weeks;

  return {
    program: biayaProgram,
    kos: biayaKos,
    meal: biayaMakan,
    total: biayaProgram + biayaKos + biayaMakan,
  };
}

/**
 * Pilihan awal kalkulator: program pertama, durasi kedua (4 minggu),
 * tipe kos dan makan kedua (Standar, Warung). Diambil dari urutan config
 * supaya tetap masuk akal kalau daftar pilihan diganti untuk klien lain.
 */
export function defaultCostInput(): CostInput {
  const weeks = WEEKS_OPTIONS;
  const kos = KOS_OPTIONS;
  const meal = MEAL_OPTIONS;

  return {
    programId: siteConfig.programs[0]?.id ?? "",
    weeks: weeks[Math.min(1, weeks.length - 1)] ?? 4,
    kos: kos[Math.min(1, kos.length - 1)] ?? "",
    meal: meal[Math.min(1, meal.length - 1)] ?? "",
  };
}
