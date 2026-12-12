# Lingkar English — Landing Page Kursus Bahasa Inggris Pare

Landing page satu halaman, statis, tanpa backend. Dibuat sebagai demo dan
template yang bisa dipakai ulang untuk klien kursus lain.

Spesifikasi lengkap ada di [`PRD.md`](./PRD.md).

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi
npm run start    # jalankan hasil build
npm run lint
npm run typecheck
```

Butuh Node 20+.

## Deploy

Deploy statis ke Vercel (tanpa server function). Dua hal yang perlu diganti
sebelum tayang:

1. **`seo.url`** di `src/data/site.config.ts` — domain asli. Nilai ini dipakai
   untuk canonical, Open Graph, `sitemap.xml`, `robots.txt`, dan JSON-LD.
2. **`brand.whatsapp`** — nomor asli klien.

Setelah deploy, `/robots.txt` dan `/sitemap.xml` otomatis tersedia, dan
`/opengraph-image` menghasilkan gambar 1200×630 dari config.

## SEO dan data terstruktur

- Metadata (title, description, canonical, Open Graph, Twitter card) ada di
  `src/app/layout.tsx`.
- JSON-LD (`EducationalOrganization`, `WebSite`, `FAQPage`) dirangkai dari
  config di `src/lib/seo.ts` — daftar program dan FAQ otomatis ikut berubah.
- Gambar OG dibuat saat build oleh `src/app/opengraph-image.tsx`; fontnya
  dibaca dari `src/app/_og/` supaya build tidak bergantung pada jaringan.

## Struktur

```text
src/
  app/            layout, halaman, globals.css (token tema), sitemap/robots/OG
  components/
    sections/     satu file per section halaman
    ui/           komponen shadcn/ui
  data/
    site.config.ts   ← SEMUA konten ada di sini
  lib/
    whatsapp.ts      buildWaLink() — satu-satunya pembuat tautan WA
    quiz.ts          skor dan rekomendasi kuis (fungsi murni)
    calculator.ts    hitungan biaya (fungsi murni)
    seo.ts           JSON-LD dan URL absolut
    format.ts        format rupiah dan angka
```

## Memakai ulang untuk klien baru

Tidak perlu menyentuh komponen. Cukup:

1. **`src/data/site.config.ts`** — ganti `brand` (nama, tagline, nomor
   WhatsApp format `62812...` tanpa plus, alamat, tautan Maps, IG, TikTok),
   `programs`, `costs`, `dayInLife`, `testimonials`, `howToGetThere`,
   `checklist`, `faqs`, `copy`, dan `seo`.
2. **`theme`** — lima nilai warna: `primary`, `primaryDeep`, `accent`,
   `background`, `ink`. Nilainya dipetakan ke CSS variables di
   `src/app/layout.tsx`, jadi seluruh halaman ikut berubah.
3. **`public/images/`** — ganti aset gambar bila ada.
4. **`src/app/icon.svg`** — favicon.
5. **`src/app/_og/`** — font untuk gambar Open Graph. Ganti hanya kalau
   tipografi template diganti.

## Catatan penting

- Semua nama, harga, testimoni, dan hasil di repo ini adalah **data dummy**
  untuk demo. Jangan tayangkan ke publik seolah-olah nyata.
- Untuk klien asli, foto, testimoni, dan angka harus berasal dari klien dan
  seizin mereka.
- Estimasi biaya selalu diberi label "estimasi".
