import { siteConfig } from "@/data/site.config";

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

export function programWaMessage(programName: string): string {
  return `Halo ${siteConfig.brand.name}, saya mau tanya program ${programName}. Apakah masih ada kelas yang bisa saya ikuti, dan kapan jadwal terdekatnya?`;
}

export function programWaLink(programName: string): string {
  return buildWaLink(programWaMessage(programName));
}
