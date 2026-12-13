import { siteConfig } from "@/data/site.config";
import { formatRupiah } from "@/lib/format";

/**
 * Satu-satunya jalan membuat tautan WhatsApp.
 * Nomor diambil dari config, dinormalkan ke format internasional tanpa plus,
 * lalu pesan di-encode supaya aman untuk spasi, baris baru, dan tanda baca.
 */
export function buildWaLink(message: string): string {
  const digits = siteConfig.brand.whatsapp.replace(/\D/g, "");
  const international = digits.startsWith("0")
    ? `62${digits.slice(1)}`
    : digits;

  return `https://wa.me/${international}?text=${encodeURIComponent(message)}`;
}

export function generalWaMessage(): string {
  return `Halo ${siteConfig.brand.name}, saya mau tanya program yang cocok buat saya.`;
}

export function generalWaLink(): string {
  return buildWaLink(generalWaMessage());
}

/** Tombol "Daftar sekarang": niatnya mendaftar, bukan sekadar bertanya. */
export function enrollWaMessage(): string {
  return `Halo ${siteConfig.brand.name}, saya mau daftar kursus. Boleh dikirim info program, jadwal terdekat, dan cara pendaftarannya?`;
}

export function enrollWaLink(): string {
  return buildWaLink(enrollWaMessage());
}

export function programWaMessage(programName: string): string {
  return `Halo ${siteConfig.brand.name}, saya mau tanya program ${programName}. Apakah masih ada kelas yang bisa saya ikuti, dan kapan jadwal terdekatnya?`;
}

export function programWaLink(programName: string): string {
  return buildWaLink(programWaMessage(programName));
}

/**
 * Pesan dari hasil kuis (PRD 7.3): membawa tujuan, level, durasi, dan
 * rekomendasi program supaya pemilik kursus tidak perlu bertanya ulang.
 */
export function quizWaMessage({
  purpose,
  level,
  duration,
  programName,
}: {
  purpose: string;
  level: string;
  duration: string;
  programName: string;
}): string {
  return `Halo ${siteConfig.brand.name}, hasil kuis saya: tujuan ${purpose}, level ${level}, durasi ${duration}. Rekomendasi: ${programName}. Boleh dijelaskan lebih lanjut?`;
}

export function quizWaLink(args: {
  purpose: string;
  level: string;
  duration: string;
  programName: string;
}): string {
  return buildWaLink(quizWaMessage(args));
}

/**
 * Pesan dari kalkulator (PRD 7.3): membawa program, durasi, estimasi total,
 * tipe kos, dan pilihan makan supaya pemilik kursus tidak perlu menghitung ulang.
 */
export function calculatorWaMessage({
  programName,
  weeks,
  total,
  kos,
  meal,
}: {
  programName: string;
  weeks: number;
  total: number;
  kos: string;
  meal: string;
}): string {
  return `Halo ${siteConfig.brand.name}, saya tertarik program ${programName} selama ${weeks} minggu. Estimasi di web sekitar ${formatRupiah(total)} (termasuk kos ${kos} dan makan ${meal}). Boleh minta info jadwal dan cara daftar?`;
}

export function calculatorWaLink(args: {
  programName: string;
  weeks: number;
  total: number;
  kos: string;
  meal: string;
}): string {
  return buildWaLink(calculatorWaMessage(args));
}
