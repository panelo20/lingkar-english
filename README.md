# Lingkar English — Landing Page Kursus Bahasa Inggris Pare

Landing page satu halaman, statis, tanpa backend. Dibuat sebagai demo dan
template yang bisa dipakai ulang untuk klien kursus lain.

Spesifikasi lengkap ada di [`PRD.md`](./PRD.md).

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi
npm run typecheck
```

Butuh Node 20+.

## Struktur

```text
src/
  app/            layout, halaman, dan globals.css (token tema)
  components/
    sections/     satu file per section halaman
    ui/           komponen shadcn/ui
  data/
    site.config.ts   ← SEMUA konten ada di sini
  lib/
    whatsapp.ts      buildWaLink() — satu-satunya pembuat tautan WA
    quiz.ts          skor dan rekomendasi kuis (fungsi murni)
    calculator.ts    hitungan biaya (fungsi murni)
    format.ts        format rupiah dan angka
```

## Memakai ulang untuk klien baru

Tidak perlu menyentuh komponen. Cukup:

1. **`src/data/site.config.ts`** — ganti `brand` (nama, tagline, nomor
   WhatsApp format `62812...` tanpa plus, alamat, tautan Maps, IG, TikTok),
   `programs`, `costs`, `dayInLife`, `testimonials`, `howToGetThere`,
   `checklist`, `faqs`, `copy`, dan `seo`.
2. **`theme`** — empat nilai warna: `primary`, `primaryDeep`, `accent`,
   `background`, `ink`. Nilainya dipetakan ke CSS variables di
   `src/app/layout.tsx`, jadi seluruh halaman ikut berubah.
3. **`public/images/`** — ganti aset gambar bila ada.
4. **`src/app/icon.svg`** — favicon.

## Catatan penting

- Semua nama, harga, testimoni, dan hasil di repo ini adalah **data dummy**
  untuk demo. Jangan tayangkan ke publik seolah-olah nyata.
- Untuk klien asli, foto, testimoni, dan angka harus berasal dari klien dan
  seizin mereka.
- Estimasi biaya selalu diberi label "estimasi".
