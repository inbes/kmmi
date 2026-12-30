(() => {
  const SLIDES = {
    id: [
      {
        badge: "Program Unggulan",
        title: "Pelatihan Penanggulangan Kebakaran (Damkar)",
        desc: "Pembekalan praktik lapangan dan sertifikasi K3 kebakaran kelas D–A sesuai standar Kemnaker RI untuk keamanan operasional perusahaan.",
        meta: "Sertifikat Resmi • Teori & Praktik",
      },
      {
        badge: "Sertifikasi K3",
        title: "Pesawat Angkat & Angkut (PAA)",
        desc: "Pembinaan operator forklift, crane, dan alat angkat-angkut lainnya agar aman, patuh regulasi, dan meningkatkan produktivitas kerja.",
        meta: "Kemnaker RI • Operator & Teknisi",
      },
      {
        badge: "Siap Kerja 2 Bulan",
        title: "AUTORUN Training Center",
        desc: "Program pelatihan mekanik otomotif R#2 dan R#4 berbasis praktik bengkel intensif untuk mencetak teknisi kompeten siap kerja.",
        meta: "Batch Intensif • Praktik Bengkel",
      },
    ],
    en: [
      {
        badge: "Featured Program",
        title: "Fire Safety & Emergency Response (Damkar)",
        desc: "Hands-on training and official K3 fire safety certification (Class D–A) aligned with Indonesia's Ministry of Manpower standards.",
        meta: "Official Certificate • Theory & Practice",
      },
      {
        badge: "K3 Certification",
        title: "Lifting & Transport Equipment (PAA)",
        desc: "Operator certification for forklifts, cranes, and material-handling equipment to ensure safety compliance and productivity.",
        meta: "Kemnaker RI • Operators & Technicians",
      },
      {
        badge: "2-Month Career Track",
        title: "AUTORUN Training Center",
        desc: "Intensive workshop-based automotive mechanic training (2-wheel & 4-wheel) preparing job-ready technicians.",
        meta: "Intensive Batch • Workshop Practice",
      },
    ],
  };

  const SERVICES = [
    {
      icon: "🏗️",
      title: { id: "Pesawat Angkat & Angkut (PAA)", en: "Lifting & Transport Equipment (PAA)" },
      short: {
        id: "Sertifikasi operator & teknisi forklift, crane, hoist, serta alat angkat-angkut.",
        en: "Certification for forklift, crane, hoist, and material-handling operators.",
      },
      bullets: {
        id: ["Operator Forklift, Overhead Crane, Mobile Crane", "Rigger / Juru Ikat Beban", "Evaluasi teori, praktik lapangan & sertifikat resmi"],
        en: ["Forklift, Overhead Crane & Mobile Crane Operators", "Qualified Rigger Training", "Theory, field assessment & official certification"],
      },
    },
    {
      icon: "⚡",
      title: { id: "Ketenagalistrikan", en: "Electrical Safety & Power" },
      short: {
        id: "Pembinaan Ahli & Teknisi K3 Listrik sesuai standar Kemnaker RI dan ESDM.",
        en: "Electrical safety specialist & technician certification per Kemnaker RI & ESDM.",
      },
      bullets: {
        id: ["Teknisi K3 Listrik & Ahli K3 Listrik", "Inspeksi panel, grounding, dan proteksi bahaya", "Sertifikat kompetensi nasional"],
        en: ["K3 Electrical Technicians & Specialists", "Panel inspection, grounding & hazard protection", "National competency certification"],
      },
    },
    {
      icon: "🔧",
      title: { id: "Mekanik R#2 & R#4", en: "Automotive Mechanics (2W & 4W)" },
      short: {
        id: "Pelatihan perawatan, diagnosa, dan servis kendaraan bermotor roda 2 & roda 4.",
        en: "Hands-on maintenance, diagnostics, and servicing for motorcycles & cars.",
      },
      bullets: {
        id: ["Perawatan mesin, kelistrikan bodi, dan sistem rem", "Praktik langsung pada unit kendaraan", "Terintegrasi dengan AUTORUN Training Center"],
        en: ["Engine tune-up, automotive electrical & braking systems", "Direct hands-on workshop training", "Integrated with AUTORUN Training Center"],
      },
    },
    {
      icon: "♨️",
      title: { id: "Pesawat Uap & Bejana Tekan (PUBT)", en: "Boilers & Pressure Vessels (PUBT)" },
      short: {
        id: "Sertifikasi operator boiler dan pengawasan bejana tekan untuk industri.",
        en: "Industrial boiler operator and pressure vessel safety certification.",
      },
      bullets: {
        id: ["Operator Pesawat Uap Kelas I & II", "Pengoperasian aman dan mitigasi risiko tekanan", "Kepatuhan regulasi keselamatan pabrik"],
        en: ["Class I & II Boiler Operators", "Safe operation & pressure hazard mitigation", "Plant regulatory compliance"],
      },
    },
    {
      icon: "⚙️",
      title: { id: "Pesawat Tenaga & Produksi (PTP)", en: "Power & Production Machinery (PTP)" },
      short: {
        id: "Pembinaan operator mesin produksi, genset, dan penggerak mula.",
        en: "Operator training for production machinery, generators, and prime movers.",
      },
      bullets: {
        id: ["Operator Motor Diesel / Genset & Mesin Produksi", "Pemeliharaan preventif dan keselamatan operasi", "Sertifikasi resmi Kemnaker RI"],
        en: ["Diesel/Generator & Production Machine Operators", "Preventive maintenance & safe operation", "Official Kemnaker RI certification"],
      },
    },
    {
      icon: "💻",
      title: { id: "IT & Multimedia", en: "IT & Multimedia" },
      short: {
        id: "Pelatihan keterampilan digital, desain komunikasi, dan operasional teknologi.",
        en: "Digital skills, multimedia communication, and modern office tech training.",
      },
      bullets: {
        id: ["Desain grafis, video, dan produksi konten", "Kompetensi aplikasi perkantoran & kolaborasi", "Pembelajaran terapan berbasis proyek"],
        en: ["Graphic design, video & content production", "Productivity & collaboration software", "Project-based practical learning"],
      },
    },
    {
      icon: "🔥",
      title: { id: "Pelatihan Damkar (Kebakaran)", en: "Fire Safety Training (Damkar)" },
      short: {
        id: "Simulasi pemadaman api dan sertifikasi petugas peran kebakaran kelas D–A.",
        en: "Fire-fighting drills and emergency brigade certification (Class D–A).",
      },
      bullets: {
        id: ["Kelas D, C, B, dan A sesuai kebutuhan perusahaan", "Praktik penggunaan APAR, hydran, dan evakuasi", "Meningkatkan kesiapsiagaan tim tanggap darurat"],
        en: ["Class D, C, B & A levels per company needs", "Live extinguisher, hydrant & evacuation drills", "Emergency response team readiness"],
      },
    },
    {
      icon: "📋",
      title: { id: "Jasa Riksa Uji K3", en: "K3 Inspection & Testing" },
      short: {
        id: "Layanan pemeriksaan dan pengujian peralatan kerja untuk kelayakan operasional.",
        en: "Certified inspection and testing services for industrial equipment compliance.",
      },
      bullets: {
        id: ["Pemeriksaan PAA, PUBT, PTP, Listrik & Proteksi Kebakaran", "Pelaporan teknis dan rekomendasi perbaikan jelas", "Mendukung pemenuhan izin & audit K3 perusahaan"],
        en: ["Inspection for PAA, PUBT, PTP, Electrical & Fire Systems", "Clear technical reports & actionable recommendations", "Supports permits and K3 compliance audits"],
      },
    },
  ];

  const I18N = {
    id: {
      brandSub: "Karya Master Mandiri Indonesia",
      navHome: "Beranda",
      navProfile: "Profil",
      navServices: "Layanan",
      navPartners: "Mitra",
      navContact: "Kontak",
      navWa: "WhatsApp",
      navRegister: "Daftar Sekarang",
      heroEyebrow: "PJK3 Kemnaker RI • BNSP • ESDM",
      heroTitle: "Pelatihan Kompetensi Teknik & Sertifikasi K3 Terpercaya",
      heroLead: "Membentuk tenaga kerja industri yang kompeten, tersertifikasi resmi, dan siap kerja melalui program pembinaan K3, teknik otomotif, kelistrikan, serta Jasa Riksa Uji.",
      heroCtaPrimary: "Daftar Pelatihan",
      heroCtaSecondary: "Lihat Semua Layanan",
      trust1: "Bidang Layanan",
      trust2: "Program Siap Kerja",
      trust3: "Sertifikasi Nasional",
      profileTag: "Tentang PT KMMI",
      profileTitle: "Mitra Strategis Pengembangan SDM Industri di Indonesia",
      profileP1: "PT Karya Master Mandiri Indonesia (PT KMMI) berdedikasi menyelenggarakan pembinaan, pelatihan kompetensi teknik, sertifikasi K3, serta layanan pemeriksaan dan pengujian (Riksa Uji) yang mengutamakan mutu, keselamatan, dan ketepatan waktu.",
      profileP2: "Seluruh program disusun mengikuti standar resmi Kementerian Ketenagakerjaan RI, BNSP, dan ESDM sehingga lulusan dan mitra perusahaan memperoleh legalitas kompetensi yang diakui secara nasional.",
      pillar1T: "Legalitas & Standar Resmi",
      pillar1D: "Mengacu pada regulasi Kemnaker RI, BNSP, dan ESDM dengan instruktur berpengalaman di industri.",
      pillar2T: "Praktik & Peralatan Lengkap",
      pillar2D: "Pembelajaran aplikatif menggunakan unit praktik, simulasi lapangan, dan studi kasus nyata.",
      pillar3T: "Fleksibel & Tepat Waktu",
      pillar3D: "Tersedia skema publik maupun in-house training yang disesuaikan jadwal perusahaan Anda.",
      pillar4T: "Siap Kerja & Kemitraan",
      pillar4D: "Terhubung dengan jaringan mitra industri dan politeknik untuk penyaluran kompetensi lulusan.",
      servicesTag: "Layanan Kami",
      servicesTitle: "Program Pelatihan, Sertifikasi & Jasa Teknis",
      servicesLead: "Pilih bidang layanan untuk melihat rincian singkat, ruang lingkup materi, dan cara pendaftaran.",
      autorunTitle: "Program Pelatihan & Sertifikasi Siap Kerja 2 Bulan",
      autorunLead: "Dirancang khusus bagi calon teknisi dan pencari kerja yang ingin menguasai keterampilan mekanik otomotif, perawatan kendaraan, serta budaya keselamatan kerja industri secara intensif dan terarah.",
      autoLi1: "Kurikulum intensif berbasis praktik bengkel & standar industri",
      autoLi2: "Dibimbing langsung instruktur praktisi berpengalaman",
      autoLi3: "Sertifikat kompetensi resmi sebagai bekal karier atau usaha bengkel",
      autoLi4: "Pendampingan kesiapan kerja dan disiplin K3",
      autoCta: "Daftar Program AUTORUN",
      autoWa: "Tanya Jadwal Batch",
      autoNote: "*Hubungi tim pendaftaran melalui WhatsApp atau formulir di bawah untuk jadwal gelombang terbaru.",
      partnersTag: "Jejaring Kemitraan",
      partnersTitle: "Dipercaya Mitra Industri & Institusi Pendidikan",
      partnersLead: "Mendukung peningkatan kompetensi SDM di sektor manufaktur, energi, konstruksi, otomotif, dan politeknik di Indonesia.",
      contactTag: "Hubungi & Daftar",
      contactTitle: "Siap Tingkatkan Kompetensi Tim atau Karier Anda?",
      contactLead: "Tim kami siap membantu informasi jadwal pelatihan terbaru, penawaran in-house training, maupun jasa riksa uji K3.",
      lblAddress: "Alamat Kantor",
      lblPhone: "Telepon / Fax / WhatsApp",
      lblHours: "Jam Operasional",
      formTitle: "Formulir Pendaftaran & Konsultasi",
      formSub: "Isi data singkat di bawah ini, lalu kirim langsung melalui WhatsApp resmi PT KMMI.",
      fName: "Nama Lengkap *",
      fOrg: "Perusahaan / Instansi (Opsional)",
      fPhone: "Nomor WhatsApp *",
      fService: "Pilih Program / Layanan *",
      fMsg: "Pesan / Jumlah Peserta",
      formBtn: "Kirim ke WhatsApp PT KMMI",
      footerDesc: "Penyelenggara pelatihan kompetensi teknik, sertifikasi K3 nasional, dan jasa riksa uji profesional.",
      ftNav: "Navigasi",
      ftSocial: "Media Sosial",
    },
    en: {
      brandSub: "Karya Master Mandiri Indonesia",
      navHome: "Home",
      navProfile: "Profile",
      navServices: "Services",
      navPartners: "Partners",
      navContact: "Contact",
      navWa: "WhatsApp",
      navRegister: "Register Now",
      heroEyebrow: "PJK3 Kemnaker RI • BNSP • ESDM",
      heroTitle: "Trusted Technical Competency & K3 Safety Certification",
      heroLead: "Developing certified, job-ready industrial professionals through K3 safety training, automotive & electrical programs, and certified inspection services.",
      heroCtaPrimary: "Register Training",
      heroCtaSecondary: "Explore Services",
      trust1: "Service Areas",
      trust2: "Job-Ready Track",
      trust3: "National License",
      profileTag: "About PT KMMI",
      profileTitle: "Your Strategic Partner for Industrial Workforce Excellence",
      profileP1: "PT Karya Master Mandiri Indonesia (PT KMMI) delivers technical competency training, K3 safety certifications, and industrial inspection & testing services focused on quality, safety, and timeliness.",
      profileP2: "All programs align with official standards from the Ministry of Manpower (Kemnaker RI), BNSP, and ESDM for nationally recognized competency credentials.",
      pillar1T: "Official Accreditation",
      pillar1D: "Aligned with Kemnaker RI, BNSP, and ESDM regulations led by experienced industry trainers.",
      pillar2T: "Practical Equipment",
      pillar2D: "Hands-on sessions using real equipment, field simulations, and practical case studies.",
      pillar3T: "Flexible Scheduling",
      pillar3D: "Public batches and customized in-house corporate training delivered on schedule.",
      pillar4T: "Industry Network",
      pillar4D: "Connected with industrial partners and polytechnics to support graduate readiness.",
      servicesTag: "Our Services",
      servicesTitle: "Training, Certification & Technical Inspection",
      servicesLead: "Select a service below to view key scope details and registration steps.",
      autorunTitle: "2-Month Job-Ready Training & Certification Program",
      autorunLead: "Designed for aspiring technicians seeking hands-on automotive mechanics, vehicle maintenance skills, and industrial safety discipline.",
      autoLi1: "Intensive workshop-based curriculum aligned with industry needs",
      autoLi2: "Guided directly by experienced practitioner instructors",
      autoLi3: "Official competency certificate for employment or entrepreneurship",
      autoLi4: "Career readiness coaching and K3 workplace discipline",
      autoCta: "Join AUTORUN Program",
      autoWa: "Ask Batch Schedule",
      autoNote: "*Contact our admissions team via WhatsApp or the form below for the latest batch dates.",
      partnersTag: "Partner Network",
      partnersTitle: "Trusted by Industrial Partners & Polytechnics",
      partnersLead: "Supporting workforce capability across manufacturing, energy, construction, automotive, and vocational education in Indonesia.",
      contactTag: "Contact & Registration",
      contactTitle: "Ready to Upgrade Your Team or Career?",
      contactLead: "Reach out for upcoming training schedules, in-house corporate proposals, or K3 inspection quotes.",
      lblAddress: "Office Address",
      lblPhone: "Phone / Fax / WhatsApp",
      lblHours: "Business Hours",
      formTitle: "Registration & Inquiry Form",
      formSub: "Fill in your details below and continue directly via PT KMMI's official WhatsApp.",
      fName: "Full Name *",
      fOrg: "Company / Institution (Optional)",
      fPhone: "WhatsApp Number *",
      fService: "Select Program / Service *",
      fMsg: "Message / Participant Count",
      formBtn: "Send to PT KMMI WhatsApp",
      footerDesc: "Accredited provider of technical competency training, national K3 certification, and inspection services.",
      ftNav: "Navigation",
      ftSocial: "Social Media",
    },
  };

  let lang = "id";
  let slideIdx = 0;

  const SLIDE_ICONS = [
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="32" height="32"><path d="M12 2c1.5 3.5 5 5.5 5 10a5 5 0 1 1-10 0c0-2.2 1-4.1 2.2-5.5C9.5 8.5 11 9.5 11 11c0-3 1-6 1-9z"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="32" height="32"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="32" height="32"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  ];

  const servicesGrid = document.getElementById("servicesGrid");
  const slideIcon = document.getElementById("slideIcon");
  const slideBadge = document.getElementById("slideBadge");
  const slideTitle = document.getElementById("slideTitle");
  const slideDesc = document.getElementById("slideDesc");
  const slideMeta = document.getElementById("slideMeta");
  const slideDots = document.getElementById("slideDots");

  function renderSlide() {
    const list = SLIDES[lang];
    const s = list[slideIdx % list.length];
    slideIcon.innerHTML = SLIDE_ICONS[slideIdx % SLIDE_ICONS.length];
    slideBadge.textContent = s.badge;
    slideTitle.textContent = s.title;
    slideDesc.textContent = s.desc;
    slideMeta.textContent = s.meta;
    slideDots.innerHTML = "";
    list.forEach((_, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = idx === slideIdx ? "active" : "";
      b.setAttribute("aria-label", `Slide ${idx + 1}`);
      b.addEventListener("click", () => {
        slideIdx = idx;
        renderSlide();
      });
      slideDots.appendChild(b);
    });
  }

  function renderServices() {
    servicesGrid.innerHTML = "";
    SERVICES.forEach((srv, idx) => {
      const card = document.createElement("article");
      card.className = "service-card";
      card.innerHTML = `
        <div class="service-icon" aria-hidden="true">${srv.icon}</div>
        <h3>${srv.title[lang]}</h3>
        <p>${srv.short[lang]}</p>
        <button type="button" class="service-link" data-idx="${idx}">
          ${lang === "id" ? "Lihat Detail →" : "View Details →"}
        </button>
      `;
      card.querySelector(".service-link").addEventListener("click", () => openModal(idx));
      servicesGrid.appendChild(card);
    });
  }

  function applyLang(nextLang) {
    lang = nextLang;
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    renderSlide();
    renderServices();
  }

  // Modal
  const modal = document.getElementById("serviceModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalBullets = document.getElementById("modalBullets");
  const modalWaBtn = document.getElementById("modalWaBtn");
  const modalRegisterBtn = document.getElementById("modalRegisterBtn");

  function openModal(idx) {
    const srv = SERVICES[idx];
    modalTitle.textContent = srv.title[lang];
    modalDesc.textContent = srv.short[lang];
    modalBullets.innerHTML = srv.bullets[lang].map((b) => `<li>${b}</li>`).join("");
    const msg = encodeURIComponent(`Halo PT KMMI, saya ingin informasi detail layanan: ${srv.title.id}.`);
    modalWaBtn.href = `https://wa.me/6281380676001?text=${msg}`;
    modalRegisterBtn.onclick = () => {
      closeModal();
      const sel = document.getElementById("fService");
      if (sel && sel.options[idx + 1]) sel.selectedIndex = idx + 1;
    };
    modal.hidden = false;
  }

  function closeModal() {
    modal.hidden = true;
  }

  document.getElementById("modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  // Slider arrows & gentle auto-advance
  document.getElementById("prevSlide").addEventListener("click", () => {
    slideIdx = (slideIdx - 1 + SLIDES[lang].length) % SLIDES[lang].length;
    renderSlide();
  });
  document.getElementById("nextSlide").addEventListener("click", () => {
    slideIdx = (slideIdx + 1) % SLIDES[lang].length;
    renderSlide();
  });
  setInterval(() => {
    slideIdx = (slideIdx + 1) % SLIDES[lang].length;
    renderSlide();
  }, 6500);

  // Language switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });

  // Mobile drawer
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  menuToggle.addEventListener("click", () => {
    const open = !mobileMenu.hidden;
    mobileMenu.hidden = open;
    menuToggle.setAttribute("aria-expanded", String(!open));
  });
  mobileMenu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileMenu.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Form submission -> WhatsApp handoff
  const form = document.getElementById("inquiryForm");
  const errEl = document.getElementById("formError");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fName").value.trim();
    const org = document.getElementById("fOrg").value.trim();
    const phone = document.getElementById("fPhone").value.trim();
    const service = document.getElementById("fService").value.trim();
    const msg = document.getElementById("fMsg").value.trim();

    if (!name || !phone || !service) {
      errEl.textContent = lang === "id"
        ? "Mohon lengkapi Nama Lengkap, Nomor WhatsApp, dan Layanan."
        : "Please complete Full Name, WhatsApp Number, and Service.";
      errEl.hidden = false;
      return;
    }
    errEl.hidden = true;
    const text = [
      "Halo PT KMMI, saya ingin mendaftar / konsultasi:",
      `• Nama: ${name}`,
      org ? `• Perusahaan/Instansi: ${org}` : null,
      `• WhatsApp: ${phone}`,
      `• Layanan: ${service}`,
      msg ? `• Pesan: ${msg}` : null,
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/6281380676001?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  });

  // Init
  applyLang("id");
})();
