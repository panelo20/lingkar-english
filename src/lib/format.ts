/**
 * Format angka rupiah tanpa spasi tak-putus (non-breaking space) supaya
 * hasilnya sama di layar maupun di dalam pesan WhatsApp.
 */
export function formatRupiah(value: number): string {
  const rounded = Math.round(value);
  return `Rp${rounded.toLocaleString("id-ID")}`;
}

/** Angka polos dengan pemisah ribuan, untuk label input dan rincian. */
export function formatNumber(value: number): string {
  return Math.round(value).toLocaleString("id-ID");
}

/** "2 minggu", "4 minggu" — dipakai di kalkulator dan pesan WA. */
export function formatWeeks(weeks: number): string {
  return `${weeks} minggu`;
}
