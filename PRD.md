# PRD: Landing Page Kursus Bahasa Inggris Pare

**PRD: Landing Page Kursus Bahasa Inggris Pare (Proyek Demo dan Template)**  
Versi 1.0, Desember 2026. Pemilik: Irfan. Dipakai untuk: OpenCode (vibe coding).

## 0. Cara memakai dokumen ini di OpenCode

Simpan dokumen ini sebagai `PRD.md` di root proyek. Instruksi awal ke agent:

> Baca `PRD.md` sampai habis. Kerjakan per fase sesuai bagian 12, satu fase per sesi. Berhenti di akhir tiap fase dan tunggu saya cek.

### Aturan keras untuk agent

- Jangan menambah backend, database, login, pembayaran, atau CMS. Semua statis.
- Semua teks, harga, program, kontak, dan testimoni harus dibaca dari satu file data (`src/data/site.config.ts`). Dilarang menulis konten langsung di komponen.
- Jangan menambah library di luar daftar bagian 10 tanpa bertanya.
- Jangan memakai foto stok atau klaim yang tidak bisa dibuktikan (contoh: "terbaik di Pare").
- Kerjakan mobile-first. Cek tampilan 360 px dulu, baru desktop.

## 1. Ringkasan produk

Landing page satu halaman untuk sebuah kursus bahasa Inggris fiktif di Pare (Kampung Inggris), Kediri. Fungsinya ganda:

1. Demo yang ditunjukkan ke pemilik kursus asli sebagai contoh hasil kerja.
2. Template yang bisa dipakai ulang. Untuk klien baru, cukup mengganti isi file data dan aset gambar, bukan membongkar desain.

Nama kursus di demo: **Lingkar English** (nama fiktif/placeholder, ganti sesuai klien).

## 2. Tujuan dan metrik keberhasilan

| Tujuan | Ukuran berhasil |
| --- | --- |
| Demo meyakinkan pemilik kursus | Pemilik paham nilainya dalam 30 detik pertama melihat di HP |
| Menghasilkan prospek yang berkualitas | Pesan WA masuk sudah berisi tujuan, level, durasi, dan program |
| Mudah dipakai ulang | Ganti klien dalam kurang dari 1 jam (data + gambar + warna) |
| Cepat dan ringan | Lighthouse mobile: Performance 90+, Accessibility 95+, SEO 95+ |

## 3. Target pengguna

- Calon siswa: anak muda dan dewasa muda dari luar kota (SMA akhir, mahasiswa, fresh graduate, pekerja) yang belum pernah ke Pare. Datang dari IG/TikTok/Google Maps lewat HP.
- Kebingungan utama mereka: program mana yang cocok, total biaya sebenarnya, seperti apa kesehariannya, dan bagaimana cara ke sana.
- Pembeli jasa (pemilik kursus): butuh bukti bahwa halaman ini mengurangi chat berulang dan mendatangkan pendaftar.

## 4. Konsep pembeda

Halaman kursus lain umumnya berisi banner foto siswa, daftar program, tabel harga, dan tombol daftar. Kita menjawab pertanyaan nyata calon siswa:

1. Kuis "Program mana yang cocok buat aku?" dengan hasil rekomendasi dan tombol WA berisi pesan otomatis.
2. Kalkulator biaya total (program + kos + makan) dengan rincian dan tombol WA.
3. "Sehari di sini", timeline visual keseharian siswa.
4. Identitas visual khas Pare: tipografi editorial, palet hijau sawah dan krem, motif sepeda dan daun padi. Tanpa banner foto stok.

## 5. Lingkup

**Termasuk (v1):** satu halaman dengan 9 section (bagian 6), kuis, kalkulator, tombol WA melayang, SEO dasar, deploy.

**Tidak termasuk (v1):** backend, database, login, pembayaran, CMS, blog, multi-bahasa, form pendaftaran dengan penyimpanan data, chat widget.

## 6. Susunan halaman dan spesifikasi section

Urutan dari atas ke bawah:

| # | Section | Isi dan perilaku |
| --- | --- | --- |
| 1 | Navbar | Logo teks, 4 tautan anchor (Program, Biaya, Lokasi, FAQ), tombol "Tanya via WA". Menempel di atas, ringkas di mobile (menu sheet). |
| 2 | Hero | Headline satu kalimat, subjudul satu kalimat, dua tombol: "Cari program yang cocok" (scroll ke kuis) dan "Chat WA". Ilustrasi SVG sepeda/sawah. Tanpa foto stok. |
| 3 | Kuis | Komponen interaktif (bagian 7.1). |
| 4 | Program dan harga | Kartu per program: nama, untuk siapa, isi singkat, harga per minggu. Program hasil kuis ditandai "Cocok buat kamu" jika kuis sudah diisi. |
| 5 | Kalkulator biaya | Komponen interaktif (bagian 7.2). |
| 6 | Sehari di sini | Timeline vertikal 6-8 momen dari pagi sampai malam, tiap momen ada jam, judul, deskripsi satu kalimat, ikon. |
| 7 | Testimoni dan hasil | 3 kartu: kutipan, nama, asal kota, durasi belajar, hasil (misal skor sebelum/sesudah). Slot untuk video pendek (embed berat dihindari, pakai thumbnail yang membuka tautan). |
| 8 | Lokasi dan persiapan | Alamat, tautan Google Maps, langkah menuju lokasi (dari Surabaya, Malang, Kediri), checklist bawaan. |
| 9 | FAQ dan CTA penutup | 6-8 pertanyaan (accordion), lalu blok ajakan terakhir dengan tombol WA. Footer: kontak, IG, TikTok. |

Tombol WA melayang di pojok kanan bawah (mobile), muncul setelah scroll melewati hero.

## 7. Spesifikasi fitur andalan

### 7.1 Kuis rekomendasi program

Tiga pertanyaan, satu per layar, dengan indikator langkah (1/3) dan tombol kembali.

**P1. Tujuan utama belajar?**

- Ngobrol lancar (speaking)
- Skor TOEFL/IELTS
- Kuliah atau kerja (akademik dan profesional)
- Memperbaiki dasar (grammar)

**P2. Level kamu sekarang?** Pemula, Menengah, Lanjut.

**P3. Mau belajar berapa lama?** 2 minggu, 1 bulan, 2 bulan atau lebih.

#### Skor (tambahkan poin ke program)

| Jawaban | speaking-intensif | grammar-fondasi | toefl-ielts-prep | paket-lengkap |
| --- | ---: | ---: | ---: | ---: |
| Ngobrol lancar | +3 | 0 | 0 | +1 |
| Skor TOEFL/IELTS | 0 | +1 | +3 | 0 |
| Kuliah atau kerja | +1 | 0 | +1 | +2 |
| Memperbaiki dasar | 0 | +3 | 0 | +1 |
| Level pemula | 0 | +2 | 0 | +1 |
| Level menengah | +1 | 0 | +1 | +1 |
| Level lanjut | +1 | 0 | +2 | 0 |
| Durasi 2 minggu | +1 | 0 | 0 | 0 |
| Durasi 1 bulan | 0 | 0 | 0 | +1 |
| Durasi 2 bulan atau lebih | 0 | 0 | +1 | +2 |

**Hasil:** program dengan skor tertinggi jadi rekomendasi utama, skor tertinggi kedua jadi alternatif. Jika seri, urutan prioritas mengikuti urutan program di file data.

**Layar hasil:** nama program, alasan satu kalimat (dirangkai dari jawaban), harga per minggu, tombol "Tanya program ini via WA" dan tombol "Ulangi kuis". Hasil disimpan di state klien agar section Program bisa menandai kartu yang cocok. Tanpa penyimpanan permanen.

### 7.2 Kalkulator biaya total

**Input:**

- program (dropdown)
- durasi dalam minggu (2, 4, 8, 12)
- tipe kos (Hemat, Standar, Nyaman)
- pilihan makan (Masak sendiri, Warung, Catering)

**Rumus:**

```text
biayaProgram = hargaPerMinggu * minggu
biayaKos     = kosPerBulan[tipe] * (minggu / 4)
biayaMakan   = makanPerHari[pilihan] * 7 * minggu
total        = biayaProgram + biayaKos + biayaMakan
```

**Output:** total besar dengan format rupiah, rincian tiga baris, catatan kecil "Estimasi, bisa berbeda sesuai pilihan", dan tombol "Kirim estimasi ini via WA". Hitungan langsung berubah saat input diganti (tanpa tombol hitung).

**Angka dummy (ganti dengan data klien nyata):**

- kosPerBulan: Hemat 350.000, Standar 600.000, Nyaman 900.000
- makanPerHari: Masak sendiri 25.000, Warung 40.000, Catering 55.000

### 7.3 Tautan WhatsApp

Format:

```text
https://wa.me/<nomor>?text=<pesan di-encodeURIComponent>
```

Nomor dari config, format internasional tanpa plus (contoh: `62812xxxxxxx`).

#### Template pesan

- **Umum:** `Halo [Nama Kursus], saya mau tanya program yang cocok buat saya.`
- **Dari kuis:** `Halo [Nama Kursus], hasil kuis saya: tujuan [..], level [..], durasi [..]. Rekomendasi: [program]. Boleh dijelaskan lebih lanjut?`
- **Dari kalkulator:** `Halo [Nama Kursus], saya tertarik program [..] selama [..] minggu. Estimasi di web sekitar Rp[..] (termasuk kos [..] dan makan [..]). Boleh minta info jadwal dan cara daftar?`

Semua pembuatan tautan lewat satu fungsi `buildWaLink()` di `src/lib/whatsapp.ts`.

## 8. Model data (satu sumber kebenaran)

Semua konten ada di `src/data/site.config.ts` dengan tipe berikut (ringkas):

```ts
export interface Program {
  id: string;
  name: string;
  forWho: string;
  highlights: string[];
  pricePerWeek: number;
}

export interface SiteConfig {
  brand: {
    name: string;
    tagline: string;
    whatsapp: string;
    address: string;
    mapsUrl: string;
    instagram?: string;
    tiktok?: string;
  };
  programs: Program[];
  costs: {
    kosPerMonth: Record<string, number>;
    mealPerDay: Record<string, number>;
  };
  dayInLife: {
    time: string;
    title: string;
    text: string;
    icon: string;
  }[];
  testimonials: {
    quote: string;
    name: string;
    city: string;
    duration: string;
    result?: string;
  }[];
  howToGetThere: {
    from: string;
    steps: string[];
  }[];
  checklist: string[];
  faqs: {
    q: string;
    a: string;
  }[];
  theme: {
    primary: string;
    accent: string;
    background: string;
    ink: string;
  };
}
```

Program dummy:

- `speaking-intensif`: Rp350.000/minggu
- `grammar-fondasi`: Rp250.000/minggu
- `toefl-ielts-prep`: Rp400.000/minggu
- `paket-lengkap`: Rp500.000/minggu

Semua angka dummy, ganti dengan data klien.

## 9. Desain visual

Rasa: hangat, editorial, bersahabat. Seperti poster kecil kampung belajar, bukan brosur korporat.

### Token

| Token | Nilai awal |
| --- | --- |
| Hijau sawah (primary) | `#2F5D3A` |
| Hijau tua | `#1F3D27` |
| Krem (background) | `#F7F1E3` |
| Kuning padi (aksen/CTA) | `#E4B23A` |
| Tinta (teks) | `#1C2420` |

- Tipografi: judul memakai Fraunces (serif ekspresif), isi memakai Plus Jakarta Sans. Dimuat lewat `next/font`.
- Bentuk: sudut membulat besar, label seperti stiker, garis ilustrasi sepeda dan daun padi dari SVG inline, tekstur grain halus (opsional, ringan).
- Gerak: Framer Motion halus (reveal saat scroll, transisi antar langkah kuis, angka kalkulator berganti mulus). Wajib menghormati `prefers-reduced-motion`.
- Tema dari config: warna dibaca dari theme dan dipetakan ke CSS variables, supaya ganti klien tinggal ganti nilai.

## 10. Teknis

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui
- Framer Motion
- Deploy statis ke Vercel (tanpa server function yang dibutuhkan)
- State kuis dan kalkulator lewat `useState`/`useReducer` di komponen klien
- Fungsi hitung dipisah sebagai fungsi murni (`src/lib/quiz.ts`, `src/lib/calculator.ts`) supaya mudah diuji
- Gambar lewat `next/image`, format WebP, lazy load di bawah lipatan

### Struktur folder

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    sections/
      Hero
      Quiz
      Programs
      CostCalculator
      DayInLife
      Testimonials
      Location
      Faq
      FinalCta
    ui/
      komponen shadcn
    WhatsAppFloat.tsx
  data/
    site.config.ts
  lib/
    whatsapp.ts
    quiz.ts
    calculator.ts
    format.ts
public/
  images/
```

## 11. SEO, performa, aksesibilitas

- Metadata lengkap (title, description, Open Graph), satu h1, hierarki heading rapi.
- JSON-LD tipe organisasi pendidikan/bisnis lokal dengan alamat dan kontak dari config.
- LCP di bawah 2,5 detik pada 4G, tanpa layout shift besar.
- Kontras teks minimal 4,5:1, area ketuk minimal 44 px.
- Kuis memakai grup radio yang bisa dioperasikan keyboard, hasil diumumkan dengan `aria-live`.
- Semua gambar punya alt yang bermakna.

## 12. Fase pengerjaan (satu fase per sesi OpenCode)

| Fase | Pekerjaan | Selesai bila |
| --- | --- | --- |
| 0 | Setup proyek, tema, font, `site.config.ts` dengan data dummy, fungsi `buildWaLink()` | Proyek jalan, config terbaca, link WA benar |
| 1 | Layout, navbar, Hero, ilustrasi SVG | Tampilan mobile 360 px rapi |
| 2 | Program dan harga, Sehari di sini, Testimoni | Semua konten berasal dari config |
| 3 | Kuis (logika di `quiz.ts` + UI) | Skor sesuai tabel bagian 7.1, WA berisi hasil |
| 4 | Kalkulator biaya | Hitungan sesuai rumus, WA berisi estimasi |
| 5 | Lokasi dan persiapan, FAQ, CTA penutup, tombol WA melayang | Semua section lengkap |
| 6 | SEO, performa, aksesibilitas, QA, deploy | Skor Lighthouse tercapai, demo online |

## 13. Kriteria penerimaan

- Mengganti isi `site.config.ts` dan warna theme mengubah seluruh halaman tanpa menyentuh komponen.
- Kuis menghasilkan rekomendasi yang benar untuk minimal 5 kombinasi jawaban yang diuji manual.
- Kalkulator menghasilkan total yang sama dengan hitungan manual dari rumus.
- Semua tombol WA membuka WhatsApp dengan pesan yang sesuai konteks.
- Halaman nyaman dipakai di layar 360 px tanpa scroll horizontal.
- Skor Lighthouse mobile memenuhi target bagian 2.

## 14. Catatan dan risiko

- Semua nama, harga, testimoni, dan hasil di demo adalah dummy. Jangan tampilkan ke publik seolah-olah nyata.
- Saat dipakai untuk klien asli, foto, testimoni, dan angka harus berasal dari klien dan seizin mereka.
- Estimasi biaya harus selalu diberi label "estimasi" agar tidak menimbulkan salah paham.
- Jika waktu mepet, fase 3 dan 4 (kuis dan kalkulator) adalah prioritas utama karena itulah pembeda demo ini. Section lain boleh disederhanakan dulu.
