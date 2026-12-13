/**
 * Satu-satunya sumber konten untuk seluruh halaman.
 *
 * Untuk memakai template ini pada klien baru: ganti nilai di file ini
 * (nama, nomor WA, program, harga, testimoni, FAQ, warna), lalu ganti
 * gambar di public/images. Komponen tidak perlu disentuh.
 *
 * PENTING: semua nama, harga, testimoni, dan hasil di bawah adalah data
 * dummy untuk demo. Jangan tayangkan ke publik seolah-olah nyata.
 */

export interface Program {
  id: string;
  name: string;
  forWho: string;
  highlights: string[];
  pricePerWeek: number;
}

export type DayInLifeIcon =
  | "sunrise"
  | "note"
  | "book"
  | "chat"
  | "bowl"
  | "bike"
  | "moon";

export interface SiteConfig {
  brand: {
    name: string;
    tagline: string;
    whatsapp: string;
    address: string;
    mapsUrl: string;
    instagram?: string;
    tiktok?: string;
    /**
     * Bagian alamat terstruktur untuk JSON-LD. `address` di atas tetap dipakai
     * untuk tampilan; kalau salah satunya diubah, ubah yang lain juga.
     */
    addressParts?: {
      locality: string;
      region: string;
      postalCode: string;
      country?: string;
    };
    /** Format schema.org, mis. "Mo-Su 08:00-20:00". */
    openingHours?: string;
  };
  programs: Program[];
  costs: {
    kosPerMonth: Record<string, number>;
    mealPerDay: Record<string, number>;
    /** Pilihan durasi di kalkulator, dalam minggu. Urutan tampil = urutan ini. */
    weeksOptions: number[];
  };
  dayInLife: {
    time: string;
    title: string;
    text: string;
    icon: DayInLifeIcon;
  }[];
  testimonials: {
    quote: string;
    name: string;
    city: string;
    duration: string;
    result?: string;
    /**
     * Tautan video pendek. Kosongkan kalau belum ada rekaman dari klien —
     * komponen tidak akan menampilkan slot kosong atau thumbnail palsu.
     */
    videoUrl?: string;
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
    primaryDeep: string;
    accent: string;
    background: string;
    ink: string;
  };
  quiz: {
    tag: string;
    title: string;
    sub: string;
    progressLabel: string;
    resultStepLabel: string;
    backLabel: string;
    nextLabel: string;
    seeResultLabel: string;
    selectHint: string;
    resultAnnounce: string;
    summaryLabel: string;
    questions: {
      id: "purpose" | "level" | "duration";
      prompt: string;
      options: {
        id: string;
        label: string;
      }[];
    }[];
    result: {
      kicker: string;
      alternativeLabel: string;
      cta: string;
      restart: string;
    };
    /**
     * Alasan satu kalimat per program. `{purpose}`, `{level}`, dan
     * `{duration}` diganti label jawaban yang dipilih pengguna.
     */
    reasons: Record<string, string>;
  };
  copy: {
    nav: {
      program: string;
      biaya: string;
      lokasi: string;
      faq: string;
      cta: string;
      menu: string;
      closeLabel: string;
      sheetTitle: string;
      sheetNote: string;
    };
    hero: {
      eyebrow: string;
      /** Pisahkan baris dengan \n supaya pemenggalan judul disengaja. */
      title: string;
      /** Satu kata di judul yang dimiringkan, harus ada di dalam title. */
      accentWord: string;
      sub: string;
      primaryCta: string;
      secondaryCta: string;
      /**
       * Bukti sosial di bawah tombol. `avatars` hanya inisial; komponen yang
       * menggambar lingkarannya, jadi tidak butuh berkas foto.
       */
      rating: { score: string; count: string; avatars: string[] };
      /** Tiga janji singkat, ditampilkan dengan tanda centang. */
      benefits: string[];
      heroImageAlt: string;
    };
    programs: {
      tag: string;
      title: string;
      sub: string;
      badge: string;
      perWeek: string;
      priceNote: string;
      highlightsLabel: string;
      askCta: string;
      countLabel: string;
    };
    calculator: {
      tag: string;
      title: string;
      sub: string;
      programLabel: string;
      durationLabel: string;
      kosLabel: string;
      mealLabel: string;
      durationUnit: string;
      kosUnit: string;
      mealUnit: string;
      totalLabel: string;
      breakdownProgram: string;
      breakdownKos: string;
      breakdownMeal: string;
      note: string;
      cta: string;
    };
    dayInLife: {
      tag: string;
      title: string;
      sub: string;
      note: string;
    };
    testimonials: {
      tag: string;
      title: string;
      sub: string;
      durationLabel: string;
      resultLabel: string;
      videoLabel: string;
      videoNote: string;
      disclaimer: string;
    };
    location: {
      tag: string;
      title: string;
      sub: string;
      addressLabel: string;
      mapsCta: string;
      mapNote: string;
      routesTitle: string;
      fromPrefix: string;
      checklistTitle: string;
    };
    faq: {
      tag: string;
      title: string;
      sub: string;
      askCta: string;
    };
    finalCta: {
      eyebrow: string;
      title: string;
      sub: string;
      cta: string;
      note: string;
    };
    footer: {
      note: string;
      rights: string;
      contactLabel: string;
      whatsappLabel: string;
      instagramLabel: string;
      tiktokLabel: string;
    };
  };
  seo: {
    /** URL produksi tanpa garis miring di akhir. Ganti saat domain klien dipakai. */
    url: string;
    title: string;
    description: string;
    keywords: string[];
    ogAlt: string;
    /** Teks kecil di bawah judul pada gambar Open Graph. */
    ogKicker: string;
  };
}

export const siteConfig = {
  brand: {
    name: "Lingkar English",
    tagline: "Kursus bahasa Inggris di Pare, Kediri.",
    // Format internasional tanpa plus. Ganti dengan nomor klien.
    whatsapp: "6281234567890",
    address: "Jl. Anyelir No. 12, Tulungrejo, Pare, Kediri, Jawa Timur 64212",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tulungrejo+Pare+Kediri",
    instagram: "https://instagram.com/lingkarenglish",
    tiktok: "https://tiktok.com/@lingkarenglish",
    addressParts: {
      locality: "Pare, Kediri",
      region: "Jawa Timur",
      postalCode: "64212",
      country: "ID",
    },
    openingHours: "Mo-Su 08:00-20:00",
  },

  programs: [
    {
      id: "speaking-intensif",
      name: "Speaking Intensif",
      forWho:
        "Sudah paham grammar dasar, tapi lidahnya masih kaku begitu harus ngobrol.",
      highlights: [
        "Kelas maksimal 6 siswa",
        "Drill bicara dua kali sehari",
        "Rekaman suara untuk dievaluasi",
        "Simulasi percakapan harian",
      ],
      pricePerWeek: 350000,
    },
    {
      id: "grammar-fondasi",
      name: "Grammar Fondasi",
      forWho:
        "Sering bingung menyusun kalimat sendiri, ingin mulai dari dasar yang rapi.",
      highlights: [
        "Mulai dari nol, tanpa asumsi",
        "Latihan menulis kalimat pendek",
        "Kuis kecil tiap akhir pekan",
        "Buku kerja cetak disertakan",
      ],
      pricePerWeek: 250000,
    },
    {
      id: "toefl-ielts-prep",
      name: "TOEFL & IELTS Prep",
      forWho:
        "Butuh skor untuk syarat kuliah, beasiswa, atau lamaran kerja.",
      highlights: [
        "Strategi per jenis soal",
        "Try out resmi tiap dua minggu",
        "Pembahasan kesalahan per bagian",
        "Target skor ditentukan di awal",
      ],
      pricePerWeek: 400000,
    },
    {
      id: "paket-lengkap",
      name: "Paket Lengkap",
      forWho:
        "Mau semua sekaligus: grammar, speaking, dan persiapan tes dalam satu jadwal.",
      highlights: [
        "Gabungan tiga program",
        "Jadwal pagi dan sore",
        "Pendampingan tutor pribadi",
        "Evaluasi bulanan tertulis",
      ],
      pricePerWeek: 500000,
    },
  ],

  costs: {
    kosPerMonth: {
      Hemat: 350000,
      Standar: 600000,
      Nyaman: 900000,
    },
    mealPerDay: {
      "Masak sendiri": 25000,
      Warung: 40000,
      Catering: 55000,
    },
    weeksOptions: [2, 4, 8, 12],
  },

  dayInLife: [
    {
      time: "05.30",
      title: "Bangun dan sarapan",
      text: "Kos ada di radius jalan kaki, jadi pagi tidak perlu buru-buru.",
      icon: "sunrise",
    },
    {
      time: "06.30",
      title: "Setoran kosakata",
      text: "Sepuluh kata baru diuji berpasangan sebelum kelas dimulai.",
      icon: "note",
    },
    {
      time: "07.30",
      title: "Kelas inti",
      text: "Satu kelas maksimal enam orang, semua dapat giliran bicara.",
      icon: "book",
    },
    {
      time: "10.00",
      title: "Drill speaking",
      text: "Berpasangan di teras, topiknya diputar supaya tidak monoton.",
      icon: "chat",
    },
    {
      time: "12.00",
      title: "Makan siang",
      text: "Warung langganan siswa, rata-rata lima belas ribu sepiring.",
      icon: "bowl",
    },
    {
      time: "15.30",
      title: "Klub bahasa",
      text: "Nonton potongan film, lalu bedah ungkapan yang dipakai.",
      icon: "bike",
    },
    {
      time: "19.30",
      title: "Review harian",
      text: "Tutor mencatat kesalahan yang paling sering muncul hari itu.",
      icon: "moon",
    },
  ],

  testimonials: [
    {
      quote:
        "Awalnya saya cuma bisa baca teks Inggris. Minggu ketiga saya sudah berani pesan makan sendiri tanpa mikir panjang.",
      name: "Nadia P.",
      city: "Surabaya",
      duration: "1 bulan",
      result: "Speaking 4 → 6 (skala internal)",
    },
    {
      quote:
        "Yang paling kepakai itu drill-nya. Setiap hari dipaksa ngomong, jadi kesalahan saya kelihatan dan langsung dibenerin.",
      name: "Rizky A.",
      city: "Malang",
      duration: "6 minggu",
      result: "TOEFL ITP 487 → 553",
    },
    {
      quote:
        "Saya ambil paket lengkap karena mau kerja di kapal. Grammar saya masih amburadul, sekarang minimal tahu kenapa kalimat saya salah.",
      name: "Bagas W.",
      city: "Semarang",
      duration: "2 bulan",
      result: "Grammar test 42 → 78",
    },
  ],

  howToGetThere: [
    {
      from: "Surabaya",
      steps: [
        "Naik bus jurusan Kediri dari Terminal Purabaya, turun di Terminal Pare (±2,5 jam).",
        "Dari terminal, naik ojek atau angkudes ke Tulungrejo (±10 menit).",
        "Markas ada di sisi timur jalan, sebelah warung kopi, papan nama hijau.",
      ],
    },
    {
      from: "Malang",
      steps: [
        "Bus jurusan Kediri dari Terminal Arjosari, turun di Pare (±2 jam).",
        "Lanjut ojek ke Tulungrejo (±10 menit).",
        "Kalau berangkat pagi, travel Malang–Pare lebih cepat setengah jam.",
      ],
    },
    {
      from: "Kediri",
      steps: [
        "Dari Terminal Kediri naik bus kecil jurusan Pare (±45 menit).",
        "Turun di Pasar Pare, lanjut ojek lima menit ke Tulungrejo.",
      ],
    },
  ],

  checklist: [
    "KTP atau kartu identitas",
    "Uang tunai untuk biaya minggu pertama",
    "Buku tulis dan alat tulis",
    "Jaket tipis, malam di Pare cukup dingin",
    "Obat pribadi dan masker",
    "Adaptor dan power bank",
    "Baju secukupnya untuk 1–2 minggu",
    "Nomor kontak keluarga untuk keadaan darurat",
  ],

  faqs: [
    {
      q: "Saya belum pernah belajar bahasa Inggris sama sekali, masih bisa?",
      a: "Bisa. Grammar Fondasi dimulai dari nol: cara baca, lalu menyusun kalimat sederhana. Kalau masih ragu, ikut kuis di atas dulu untuk melihat titik awalnya.",
    },
    {
      q: "Kelasnya berapa orang?",
      a: "Maksimal enam siswa per kelas supaya semua dapat giliran bicara. Kelas dengan peserta lebih sedikit dibuka kalau kuota masih tersedia.",
    },
    {
      q: "Apakah harga sudah termasuk kos dan makan?",
      a: "Belum. Harga program hanya biaya belajar. Kos dan makan dihitung terpisah dan bisa diperkirakan lewat kalkulator biaya di halaman ini.",
    },
    {
      q: "Bisa mulai kapan saja?",
      a: "Kelas dibuka setiap Senin. Kalau datang di tengah minggu, biasanya digabung ke kelas yang sedang berjalan atau menunggu Senin berikutnya.",
    },
    {
      q: "Ada tes penempatan?",
      a: "Ada, gratis dan singkat sekitar dua puluh menit di hari pertama. Hasilnya menentukan kelas, bukan untuk menyaring peserta.",
    },
    {
      q: "Bisa bayar per minggu?",
      a: "Bisa. Pembayaran per minggu atau per bulan sama saja, tidak ada biaya tambahan.",
    },
    {
      q: "Bagaimana kalau saya sakit atau tidak bisa hadir?",
      a: "Kabari tutor di hari yang sama. Sesi yang terlewat bisa diganti di kelas lain dengan level yang sama, maksimal dua kali per bulan.",
    },
    {
      q: "Ada asrama atau kos putri?",
      a: "Markas tidak menyediakan asrama. Kami punya daftar kos terdekat, termasuk kos putri, yang bisa dikirim lewat WhatsApp.",
    },
  ],

  theme: {
    primary: "#2F5D3A",
    primaryDeep: "#1F3D27",
    accent: "#E4B23A",
    background: "#F7F1E3",
    ink: "#1C2420",
  },

  quiz: {
    tag: "Kuis",
    title: "Program mana yang cocok buat kamu?",
    sub: "Tiga pertanyaan singkat. Hasilnya berupa rekomendasi program dan alasan singkatnya.",
    progressLabel: "Pertanyaan {current} dari {total}",
    resultStepLabel: "Hasil",
    backLabel: "Kembali",
    nextLabel: "Lanjut",
    seeResultLabel: "Lihat hasil",
    selectHint: "Pilih satu jawaban dulu untuk lanjut.",
    resultAnnounce: "Rekomendasi program: {program}",
    summaryLabel: "Jawabanmu",
    questions: [
      {
        id: "purpose",
        prompt: "Tujuan utama belajar?",
        options: [
          { id: "speaking", label: "Ngobrol lancar" },
          { id: "toefl", label: "Skor TOEFL/IELTS" },
          { id: "career", label: "Kuliah atau kerja" },
          { id: "grammar", label: "Memperbaiki dasar" },
        ],
      },
      {
        id: "level",
        prompt: "Level kamu sekarang?",
        options: [
          { id: "beginner", label: "Pemula" },
          { id: "intermediate", label: "Menengah" },
          { id: "advanced", label: "Lanjut" },
        ],
      },
      {
        id: "duration",
        prompt: "Mau belajar berapa lama?",
        options: [
          { id: "2w", label: "2 minggu" },
          { id: "1m", label: "1 bulan" },
          { id: "2m", label: "2 bulan atau lebih" },
        ],
      },
    ],
    result: {
      kicker: "Rekomendasi untuk kamu",
      alternativeLabel: "Alternatif kedua",
      cta: "Tanya program ini via WA",
      restart: "Ulangi kuis",
    },
    reasons: {
      "speaking-intensif":
        "Karena tujuanmu {purpose} di level {level}, porsi latihan bicara dua kali sehari paling cepat terasa dalam {duration}.",
      "grammar-fondasi":
        "Kamu memilih {purpose} dengan level {level}. Merapikan fondasi lebih dulu membuat latihan berikutnya jauh lebih mudah, termasuk dalam {duration}.",
      "toefl-ielts-prep":
        "Tujuanmu {purpose} paling dekat dengan latihan format tes. Di level {level}, {duration} cukup untuk membiasakan jenis soal dan menaikkan skor.",
      "paket-lengkap":
        "Karena tujuanmu {purpose} dan levelmu {level}, menggabungkan grammar, speaking, dan persiapan tes dalam {duration} menghindari pindah-pindah program.",
    },
  },

  copy: {
    nav: {
      program: "Program",
      biaya: "Biaya",
      lokasi: "Lokasi",
      faq: "FAQ",
      cta: "Tanya via WA",
      menu: "Menu",
      closeLabel: "Tutup",
      sheetTitle: "Isi halaman",
      sheetNote: "Dibalas 08.00–20.00 WIB.",
    },
    hero: {
      eyebrow: "Kampung Inggris, Pare",
      title: "Belajar ngomong,\nbukan cuma hafal rumus.",
      accentWord: "ngomong",
      sub: "Kursus bahasa Inggris di Pare untuk yang ingin benar-benar lancar ngobrol. Kelas kecil, tutor yang mengejar kesalahanmu, dan jadwal yang jelas sejak hari pertama.",
      primaryCta: "Daftar sekarang",
      secondaryCta: "Cari program yang cocok",
      rating: {
        score: "4,9/5",
        count: "dari 1.200+ ulasan siswa",
        avatars: ["NP", "RA", "BW"],
      },
      benefits: [
        "Tutor bersertifikat",
        "Kelas maksimal 6 siswa",
        "Tes penempatan gratis",
      ],
      heroImageAlt:
        "Dua siswa tersenyum sambil mengacungkan jempol di depan laptop dan buku catatan, dengan balon percakapan berbahasa Inggris di sekitarnya.",
    },
    programs: {
      tag: "Program",
      title: "Program dan harga",
      sub: "Harga per minggu, tanpa biaya pendaftaran tersembunyi. Kos dan makan dihitung terpisah.",
      badge: "Cocok buat kamu",
      perWeek: "/minggu",
      priceNote: "Harga per minggu. Bisa dibayar mingguan atau bulanan.",
      highlightsLabel: "Yang kamu dapat",
      askCta: "Tanya program ini",
      countLabel: "program",
    },
    calculator: {
      tag: "Biaya",
      title: "Hitung biaya totalnya dulu",
      sub: "Program, kos, dan makan dijumlahkan supaya tidak ada kejutan di hari pertama.",
      programLabel: "Program",
      durationLabel: "Durasi",
      kosLabel: "Tipe kos",
      mealLabel: "Pilihan makan",
      durationUnit: "minggu",
      kosUnit: "/bulan",
      mealUnit: "/hari",
      totalLabel: "Perkiraan total",
      breakdownProgram: "Biaya program",
      breakdownKos: "Kos",
      breakdownMeal: "Makan",
      note: "Estimasi, bisa berbeda sesuai pilihan dan harga setempat.",
      cta: "Kirim estimasi ini via WA",
    },
    dayInLife: {
      tag: "Rutinitas",
      title: "Sehari di sini",
      sub: "Bukan brosur. Ini urutan hari yang benar-benar dijalani siswa, dari bangun sampai tidur.",
      note: "Jam bisa bergeser sedikit mengikuti jadwal kelas.",
    },
    testimonials: {
      tag: "Testimoni",
      title: "Kata yang sudah pulang",
      sub: "Kutipan dari siswa yang sudah menyelesaikan programnya. Nama disingkat sesuai izin mereka.",
      durationLabel: "Durasi",
      resultLabel: "Hasil",
      videoLabel: "Lihat cerita 60 detik",
      videoNote: "Video dibuka di tab baru, bukan diputar di halaman ini.",
      disclaimer: "Testimoni demo. Untuk klien asli, kutipan dan angka harus dari siswa yang bersangkutan.",
    },
    location: {
      tag: "Lokasi",
      title: "Lokasi dan persiapan",
      sub: "Alamat, cara sampai, dan barang yang sebaiknya dibawa sebelum berangkat.",
      addressLabel: "Alamat",
      mapsCta: "Buka di Google Maps",
      mapNote:
        "Patokan: sisi timur jalan, papan nama hijau. Kalau masih bingung, kirim lokasi lewat WhatsApp.",
      routesTitle: "Cara ke sini",
      fromPrefix: "Dari",
      checklistTitle: "Bawa ini",
    },
    faq: {
      tag: "FAQ",
      title: "Pertanyaan yang sering masuk",
      sub: "Kalau jawabannya belum ada di sini, tanya langsung lewat WhatsApp.",
      askCta: "Tanya lewat WA",
    },
    finalCta: {
      eyebrow: "Langkah terakhir",
      title: "Masih bingung mulai dari mana?",
      sub: "Kirim pesan singkat berisi tujuan dan durasi belajarmu. Kami balas dengan program yang paling masuk akal, bukan yang paling mahal.",
      cta: "Tanya via WA",
      note: "Dibalas pada jam kerja, 08.00–20.00 WIB.",
    },
    footer: {
      note: "Demo template. Nama, harga, dan testimoni di halaman ini adalah contoh.",
      rights: "Lingkar English",
      contactLabel: "Kontak",
      whatsappLabel: "WhatsApp",
      instagramLabel: "Instagram",
      tiktokLabel: "TikTok",
    },
  },

  seo: {
    // Placeholder: ganti dengan domain asli sebelum tayang.
    url: "https://lingkar-english.vercel.app",
    title: "Lingkar English — Kursus Bahasa Inggris di Pare, Kediri",
    description:
      "Kursus bahasa Inggris di Pare untuk speaking, grammar, dan persiapan TOEFL/IELTS. Cek program yang cocok dan hitung perkiraan biaya kos serta makan.",
    keywords: [
      "kursus bahasa inggris pare",
      "kampung inggris pare",
      "kursus speaking pare",
      "kursus toefl ielts kediri",
      "biaya kursus kampung inggris",
    ],
    ogAlt:
      "Lingkar English, kursus bahasa Inggris di Pare, Kediri. Ilustrasi sepeda di tepi sawah.",
    ogKicker: "Kampung Inggris, Pare · Kediri",
  },
} satisfies SiteConfig;
