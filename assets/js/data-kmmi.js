/**
 * Database Pusat Website kmmi.co.id
 * ----------------------------------------------------------------------
 * Data menu pelatihan, sub-menu PJK3 Kemnakertrans R.I., dan 1 artikel
 * lengkap (Pelatihan dan Sertifikasi Operator Excavator) diambil langsung
 * dari website lama PT KMMI (https://www.kmmigroup.com/WEB001/).
 *
 * Untuk menambah konten pelatihan berikutnya:
 * 1. Tambahkan objek baru ke `activeTrainings` (otomatis masuk Jadwal & AI Chat).
 * 2. Hubungkan URL halaman artikelnya pada daftar `pjk3Groups`.
 */
window.KMMI_SITE_DATA = {
  brand: {
    name: "PT Karya Master Mandiri Indonesia",
    shortName: "KMMI",
    academyLabel: "KMMI Academy",
    subBrand: "Autorun Training Center",
    domain: "kmmi.co.id",
    email: "info@kmmi.co.id",
    emailAlt: "mukhsin08@gmail.com",
    phone: "(021) 8590 7367",
    fax: "(021) 8591 3470",
    officeHours: "08.00 – 17.00 WIB",
    officeDays: "Senin – Jumat (Minggu / Hari Besar Tutup)",
    address:
      "Jl. Cipinang Elok Blok J No. 147-148 (SPBU 34-13413), Cipinang Muara - Jatinegara, Jakarta Timur 13420"
  },

  admins: [
    { name: "Sales 1", label: "KMMI", phone: "628132158622", display: "0813-2158-622" },
    { name: "Sales 2", label: "KMMI", phone: "6281380676001", display: "0813-8067-6001" }
  ],

  chat: {
    brandName: "KMMI Online Assistant",
    maxQuestions: 3,
    showResetButton: true, // ubah ke false saat live produksi
    llmApiEndpoint: null,
    greeting:
      "Selamat Datang Sahabat! Jika ada yang ingin ditanyakan terkait Training, Konsultasi, Jadwal & Sertifikasi, AI kami siap membantu (maks. 3 pertanyaan).",
    quickPrompts: [
      "Apakah ada pelatihan Operator Excavator?",
      "Berapa harga & syarat Operator Excavator?",
      "Apa saja bidang PJK3 Kemnaker RI?",
      "Bagaimana jadwal & cara daftar?"
    ]
  },

  // -------------------------------------------------------------------
  // 1. MENU UTAMA PELATIHAN (Sumber: jasa-layanan-kami.html)
  // -------------------------------------------------------------------
  serviceCategories: [
    {
      id: "pjk3-kemnaker",
      title: "PJK3 Kemnakertrans R.I",
      icon: "🛡️",
      badge: "Aktif • 1 Konten Lengkap",
      desc: "Bidang Pesawat Angkat & Angkut (PAA), Pesawat Tenaga & Produksi (PTP), Pesawat Uap & Bejana Tekan (PUBT), dan K3 Listrik.",
      url: "pjk3-kemnaker-ri.html",
      oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri.html",
      active: true
    },
    {
      id: "alat-berat",
      title: "Training dan Sertifikasi Operator Alat-Alat Berat",
      icon: "🚜",
      badge: "Tersedia Operator Excavator",
      desc: "Program pembinaan & sertifikasi SIO resmi operator alat berat termasuk Excavator, Wheel Loader, Crane, Forklift & lainnya.",
      url: "pjk3-kemnaker-ri.html#bidang-paa",
      oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/bid-paa-pesawat-angkat-angkut.html",
      active: true
    },
    {
      id: "ketenagalistrikan",
      title: "Training dan Sertifikasi Kompetensi Teknik Ketenagalistrikan",
      icon: "⚡",
      badge: "Segera Dimigrasi",
      desc: "Pelatihan kompetensi teknik ketenagalistrikan bidang pembangkitan, penyaluran, dan pemanfaatan industri.",
      url: null,
      oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/component/sppagebuilder/?view=page&id=11",
      active: false
    },
    {
      id: "transmisi-listrik",
      title: "Jasa Perawatan dan Konstruksi Transmisi Ketenagalistrikan",
      icon: "🏗️",
      badge: "Layanan Jasa",
      desc: "Layanan perawatan dan pekerjaan konstruksi transmisi ketenagalistrikan sesuai standar keselamatan kerja.",
      url: null,
      oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami.html",
      active: false
    },
    {
      id: "mekanik",
      title: "Training dan Sertifikasi Mekanik R#2 / R#4",
      icon: "🔧",
      badge: "Segera Dimigrasi",
      desc: "Program pelatihan berbasis kompetensi mekanik sepeda motor (R#2) dan kendaraan ringan (R#4).",
      url: null,
      oldUrl: "http://mekanikmobil.com/",
      active: false
    },
    {
      id: "teknisi-ac",
      title: "Training dan Sertifikasi Teknisi AC Industri/Rumah",
      icon: "❄️",
      badge: "Segera Dimigrasi",
      desc: "Pembinaan teknis instalasi, perawatan, dan troubleshooting sistem pendingin AC industri maupun rumah tangga.",
      url: null,
      oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami.html",
      active: false
    },
    {
      id: "otomatisasi",
      title: "Training dan Sertifikasi Otomatisasi Industri",
      icon: "🤖",
      badge: "Segera Dimigrasi",
      desc: "Program pelatihan sistem kontrol dan otomatisasi industri untuk teknisi & engineer manufaktur.",
      url: null,
      oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami.html",
      active: false
    },
    {
      id: "it",
      title: "Training dan Sertifikasi IT",
      icon: "💻",
      badge: "Segera Dimigrasi",
      desc: "Program pelatihan dan sertifikasi keterampilan teknologi informasi & multimedia.",
      url: null,
      oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami.html",
      active: false
    }
  ],

  // -------------------------------------------------------------------
  // 2. SUB-MENU PJK3 KEMNAKERTRANS R.I. (Sumber: pjk3-kementrian-ri.html)
  // -------------------------------------------------------------------
  pjk3SidebarLinks: [
    { label: "K3 Bidang Pesawat Angkat & Angkut (PAA)", anchor: "#bidang-paa" },
    { label: "K3 Bidang Pesawat Uap & Bejana Tekan (PUBT)", anchor: "#bidang-pubt" },
    { label: "K3 Bidang Pesawat Tenaga & Produksi (PTP)", anchor: "#bidang-ptp" },
    { label: "K3 Bidang Listrik", anchor: "#bidang-listrik" }
  ],

  pjk3Groups: [
    {
      id: "bidang-paa",
      number: "1",
      title: "Pelatihan & Sertifikasi Bidang Pesawat Angkat dan Angkut (PAA) / Alat-Alat Berat",
      items: [
        {
          title: "Pelatihan dan Sertifikasi Operator Excavator",
          price: "Rp. 4.300.000",
          url: "pelatihan-operator-excavator.html",
          oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/100-pelatihan-dan-sertifikasi-operator-excavator.html",
          ready: true
        },
        { title: "Pelatihan dan Sertifikasi Operator Wheel Loader", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/101-pelatihan-dan-sertifikasi-operator-wheel-loader.html" },
        {
          title: "Pelatihan & Sertifikasi Operator Crane",
          isGroup: true,
          children: [
            { title: "Pelatihan dan Sertifikasi Operator Truck Crane", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/102-pelatihan-dan-sertifikasi-operator-truckcrane.html" },
            { title: "Pelatihan dan Sertifikasi Operator Mobile Crane", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/103-pelatihan-dan-sertifikasi-operator-mobile-crane.html" },
            { title: "Pelatihan dan Sertifikasi Operator Pedestal Crane", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/104-pelatihan-dan-sertifikasi-operator-pedestal-crane.html" },
            { title: "Pelatihan dan Sertifikasi Operator Hoisting Crane", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/105-pelatihan-dan-sertifikasi-operator-hoisting-crane.html" },
            { title: "Pelatihan dan Sertifikasi Operator Gantry Crane", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/106-pelatihan-dan-sertifikasi-operator-gantry-crane.html" },
            { title: "Pelatihan dan Sertifikasi Operator OverHead Crane", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/107-pelatihan-dan-sertifikasi-operator-overhead-crane.html" },
            { title: "Pelatihan dan Sertifikasi Operator Reach Stacker Crane", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/108-pelatihan-dan-sertifikasi-operator-reach-stacker-crane.html" },
            { title: "Pelatihan dan Sertifikasi Operator Crawler Crane", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/109-pelatihan-dan-sertifikasi-operator-crawler-crane.html" },
            { title: "Pelatihan & Sertifikasi Operator Railway Crane" },
            { title: "Pelatihan & Sertifikasi Operator RTG Crane" },
            { title: "Pelatihan dan Sertifikasi Operator Tower Crane", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/112-pelatihan-dan-sertifikasi-operator-tower-crane.html" },
            { title: "Pelatihan dan Sertifikasi Operator Floating Crane", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/113-pelatihan-dan-sertifikasi-operator-floating-crane.html" }
          ]
        },
        { title: "Pelatihan & Sertifikasi Operator Mobil Drill" },
        { title: "Pelatihan dan Sertifikasi Operator Slipform Paver", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/121-pelatihan-dan-sertifikasi-operator-slipform-paver.html" },
        { title: "Pelatihan dan Sertifikasi Operator Gondola", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/114-pelatihan-dan-sertifikasi-operator-gondola.html" },
        { title: "Pelatihan dan Sertifikasi Operator BullDozer", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/116-pelatihan-dan-sertifikasi-operator-bulldozer.html" },
        { title: "Pelatihan dan Sertifikasi Operator Forklift", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/115-pelatihan-dan-sertifikasi-operator-forklift.html" },
        { title: "Pelatihan dan Sertifikasi Operator Tractor", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/126-pelatihan-dan-sertifikasi-operator-tractor.html" },
        { title: "Pelatihan dan Sertifikasi Operator Backhoe Loader", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/120-pelatihan-dan-sertifikasi-operator-backhoe-loader.html" },
        { title: "Pelatihan dan Sertifikasi Operator Vibro Roller", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/119-pelatihan-dan-sertifikasi-operator-vibroroller.html" },
        { title: "Pelatihan dan Sertifikasi Operator Compactor", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/125-pelatihan-dan-sertifikasi-operator-compactor.html" },
        { title: "Pelatihan dan Sertifikasi Operator Motor Grader", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/117-pelatihan-dan-sertifikasi-operator-motor-grader.html" },
        { title: "Pelatihan dan Sertifikasi Operator Concrete Pump", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/123-pelatihan-dan-sertifikasi-operator-concrete-pump.html" },
        { title: "Pelatihan dan Sertifikasi Operator Front Shovel", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/124-pelatihan-dan-sertifikasi-operator-front-shovel.html" },
        { title: "Pelatihan & Sertifikasi Bobcat" },
        { title: "Pelatihan dan Sertifikasi Operator Batching Plant", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/122-pelatihan-dan-sertifikasi-operator-batching-plant.html" },
        {
          title: "Pelatihan & Sertifikasi Truck",
          isGroup: true,
          children: [
            { title: "Pelatihan dan Sertifikasi Operator Dump Truck", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/128-pelatihan-dan-sertifikasi-operator-dump-truk.html" },
            { title: "Pelatihan dan Sertifikasi Operator Mixer Truck", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/129-pelatihan-dan-sertifikasi-operator-mixer-truk.html" },
            { title: "Pelatihan dan Sertifikasi Operator Trailer Truk", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/127-pelatihan-dan-sertifikasi-operator-trailer-truk.html" }
          ]
        },
        { title: "Pelatihan dan Sertifikasi Operator Scaffolding", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/118-pelatihan-dan-sertifikasi-operator-scaffolding.html" },
        { title: "Pelatihan dan Sertifikasi Operator Lifting & Rigging", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/97-jasa-kami/pjk3/paa/130-pelatihan-dan-sertifikasi-operator-lifting-rigging.html" }
      ]
    },
    {
      id: "bidang-ptp",
      number: "2",
      title: "Pelatihan & Sertifikasi Bidang Pesawat Tenaga dan Produksi (PTP)",
      items: [
        {
          title: "Pelatihan & Sertifikasi Operator Mesin Produksi & Perkakas",
          isGroup: true,
          children: [
            { title: "Pelatihan dan Sertifikasi Operator Mesin Bubut", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/110-jasa-kami/pjk3/ptp/135-pelatihan-dan-sertifikasi-operator-mesin-bubut.html" },
            { title: "Pelatihan dan Sertifikasi Operator Mesin Press", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/110-jasa-kami/pjk3/ptp/137-pelatihan-dan-sertifikasi-operator-mesin-press.html" },
            { title: "Pelatihan dan Sertifikasi Operator Mesin Bor", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/110-jasa-kami/pjk3/ptp/140-pelatihan-dan-sertifikasi-operator-mesin-bor.html" },
            { title: "Pelatihan dan Sertifikasi Operator Mesin Potong", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/110-jasa-kami/pjk3/ptp/142-pelatihan-dan-sertifikasi-operator-mesin-potong.html" }
          ]
        },
        { title: "Pelatihan dan Sertifikasi Operator Mesin Tanur (Pelebur Logam)", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/110-jasa-kami/pjk3/ptp/144-pelatihan-dan-sertifikasi-operator-mesin-tanur.html" }
      ]
    },
    {
      id: "bidang-pubt",
      number: "3",
      title: "Pelatihan & Sertifikasi Bidang Pesawat Uap dan Bejana Tekan (PUBT)",
      items: [
        { title: "Pelatihan dan Sertifikasi Operator Boiler", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/108-jasa-kami/pjk3/pubt/131-pelatihan-dan-sertifikasi-operator-boiler.html" },
        { title: "Pelatihan dan Sertifikasi Operator Juru Las (Welder) GTAW dan SMAW (1G–6G)", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/108-jasa-kami/pjk3/pubt/133-pelatihan-dan-sertifikasi-operator-jurulas-welder-gtaw-smaw.html" },
        { title: "Pelatihan dan Sertifikasi Operator Juru Las (Welder) Listrik dan Gas", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/pjk3-kementrian-ri/108-jasa-kami/pjk3/pubt/134-pelatihan-dan-sertifikasi-operator-jurulas-welder-listrik-gas.html" }
      ]
    },
    {
      id: "bidang-listrik",
      number: "4",
      title: "Pelatihan & Sertifikasi K3 Listrik",
      items: [
        { title: "Bidang Pembangkitan", oldUrl: "https://www.kmmigroup.com/WEB001/index.php/id/jasa-layanan-kami/training-kompetensi-bidang-listrik/training-kompetensi-listrik-pembangkitan.html" },
        { title: "Bidang Penyaluran" },
        { title: "Bidang Distribusi" }
      ]
    }
  ],

  // -------------------------------------------------------------------
  // 3. KONTEN AKTIF & JADWAL TRAINING (1 Konten Lengkap Pertama!)
  // -------------------------------------------------------------------
  activeTrainings: [
    {
      id: "operator-excavator",
      title: "Pelatihan dan Sertifikasi Operator Excavator",
      category: "PJK3 Kemnakertrans R.I • PAA",
      certifier: "Kemnakertrans RI",
      method: "Teori & Praktek",
      duration: "5 Hari (2 Hari Teori, 3 Hari Praktek • 40 JP)",
      location: "Autorun Training Center / Site Customer (*)",
      schedule: "Tentatif — Jadwal Berjalan (Konfirmasi Batch)",
      price: "Rp 4.300.000",
      priceNote: "Harga tercantum pada halaman PJK3 Kemnaker R.I. web lama KMMI. Konfirmasi jadwal & promo terbaru ke admin.",
      detailUrl: "pelatihan-operator-excavator.html",
      requirements: "Minimal SLTP/Sederajat (bisa baca tulis), pengalaman min. 1 tahun, sehat jasmani (surat dokter), tidak buta warna, usia min. 19 tahun, FC KTP, FC Ijazah, foto 2x3 & 3x4 (bg merah) masing-masing 4 lembar.",
      certificates: "Surat Ijin Operator (SIO) unit Excavator dari Kemnakertrans RI (berlaku nasional), Sertifikat K3, dan Buku Kerja Operator.",
      keywords: [
        "excavator", "ekskavator", "beko", "alat berat", "operator excavator",
        "sio excavator", "paa", "pesawat angkat angkut", "kemnaker", "sertifikasi excavator"
      ]
    }
  ],

  // Banner Slider Beranda (UI Midiatama)
  heroSlides: [
    {
      kicker: "SERTIFIKASI KEMNAKERTRANS R.I. • PJK3",
      title: "PELATIHAN & SERTIFIKASI OPERATOR EXCAVATOR",
      subtitle: "40 JP (5 Hari: 2 Hari Teori, 3 Hari Praktek) • SIO Resmi Kemnakertrans RI • Rp 4.300.000",
      ctaLabel: "Lihat Detail Artikel",
      ctaUrl: "pelatihan-operator-excavator.html",
      bg: "linear-gradient(120deg, #00447c 0%, #00579e 58%, #134d66 100%)"
    },
    {
      kicker: "LAYANAN PJK3 & TRAINING CENTER",
      title: "PROGRAM PJK3 BIDANG PAA, PTP, PUBT & K3 LISTRIK",
      subtitle: "Seluruh daftar bidang pelatihan resmi dari layanan PT Karya Master Mandiri Indonesia (KMMI).",
      ctaLabel: "Buka Menu PJK3",
      ctaUrl: "pjk3-kemnaker-ri.html",
      bg: "linear-gradient(120deg, #134d66 0%, #00579e 65%, #1d5b72 100%)"
    },
    {
      kicker: "JADWAL TRAINING & IN-HOUSE",
      title: "CEK JADWAL & PENAWARAN KHUSUS PERUSAHAAN",
      subtitle: "Pelaksanaan di Autorun Training Center atau langsung di Site Customer di seluruh Indonesia.",
      ctaLabel: "Lihat Jadwal Training",
      ctaUrl: "jadwal.html",
      bg: "linear-gradient(120deg, #166534 0%, #134d66 60%, #00579e 100%)"
    }
  ],

  // Voucher Diskon (UI Midiatama — contoh placeholder)
  vouchers: [
    {
      amount: "Promo Early Bird",
      desc: "Operator Excavator & Program PJK3",
      code: "KMMI-EXCAVATOR",
      note: "Hubungi tim sales untuk cek ketersediaan promo aktif"
    },
    {
      amount: "Harga Korporat",
      desc: "In-House Training di Site Customer",
      code: "KMMI-INHOUSE",
      note: "Khusus pendaftaran rombongan perusahaan"
    }
  ],

  // Testimoni Alumni (UI Midiatama)
  testimonials: [
    {
      quote: "Materi teori dan praktik unit excavator sangat lengkap, mulai dari pengecekan harian hingga teknik digging dan loading yang aman sesuai K3.",
      program: "Operator Excavator (Kemnakertrans RI)",
      name: "Contoh Alumni 1",
      company: "Perusahaan Konstruksi"
    },
    {
      quote: "Instruktur komunikatif dan membantu peserta memahami peraturan Permenaker No. 8 Tahun 2020 dengan contoh nyata di lapangan.",
      program: "Bidang PAA — Alat Berat",
      name: "Contoh Alumni 2",
      company: "Sektor Pertambangan"
    },
    {
      quote: "Proses pendaftaran dan koordinasi jadwal In-House di lokasi site sangat responsif melalui tim admin WhatsApp KMMI.",
      program: "Training In-House Perusahaan",
      name: "Contoh Alumni 3",
      company: "Sektor Industri & Logistik"
    }
  ]
};
