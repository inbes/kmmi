/**
 * Shared Header, Footer & Utility Helper — kmmi.co.id (UI Midiatama)
 */
(function () {
  "use strict";

  const d = window.KMMI_SITE_DATA;
  if (!d) return;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function waUrl(message, adminIdx) {
    const adm = (d.admins && d.admins[adminIdx || 0]) || { phone: "628132158622" };
    return "https://wa.me/" + encodeURIComponent(adm.phone) + "?text=" + encodeURIComponent(message);
  }

  function pageName() {
    return (location.pathname || "").split("/").pop() || "index.html";
  }

  function isActive(files) {
    const cur = pageName();
    return (Array.isArray(files) ? files : [files]).includes(cur) ? "active" : "";
  }

  function renderHeader() {
    const slot = document.getElementById("header-slot");
    if (!slot) return;

    slot.innerHTML = `
      <header class="site-header">
        <div class="container header-inner">
          <a class="brand-logo" href="index.html">
            <div class="logo-mark">KMMI</div>
            <div class="logo-word">
              <strong>${esc(d.brand.academyLabel)}</strong>
              <span>kmmi.co.id</span>
            </div>
          </a>

          <form class="header-search" id="globalHeaderSearch">
            <span class="search-ico">🔍</span>
            <input type="text" id="globalSearchInput" placeholder="Cari Pelatihan, SKP &amp; Jadwal" />
            <button type="submit">Cari</button>
          </form>

          <ul class="nav-links" id="mainNavLinks">
            <li><a class="${isActive("index.html")}" href="index.html">Beranda</a></li>
            <li class="has-dd">
              <a class="${isActive(["pelatihan.html","pjk3-kemnaker-ri.html","pelatihan-operator-excavator.html"])}" href="pelatihan.html">Pelatihan ▾</a>
              <div class="dropdown">
                <a href="pelatihan.html">Semua Jasa &amp; Pelatihan KMMI<small>8 kategori dari web lama kmmigroup.com</small></a>
                <a href="pjk3-kemnaker-ri.html">PJK3 Kemnakertrans R.I<small>PAA, PTP, PUBT &amp; K3 Listrik</small></a>
                <a href="pelatihan-operator-excavator.html">Operator Excavator (Aktif)<small>Artikel lengkap 40 JP • Rp 4.300.000</small></a>
              </div>
            </li>
            <li><a class="${isActive("index.html") ? "" : ""}" href="index.html#kenali-kmmi">KMMI</a></li>
            <li><a class="${isActive("jadwal.html")}" href="jadwal.html">Jadwal</a></li>
            <li><a href="pjk3-kemnaker-ri.html#bidang-paa">PAA / Alat Berat</a></li>
            <li><a href="index.html#galeri">Galeri</a></li>
            <li><a href="index.html#artikel">Artikel</a></li>
          </ul>

          <div class="header-right">
            <button class="menu-toggle" id="menuToggleBtn" type="button">☰ Menu</button>
            <span class="v-divider"></span>
            <a class="login-btn" href="${esc(waUrl("Halo Admin KMMI, saya ingin mendaftar / menanyakan jadwal pelatihan."))}" target="_blank" rel="noopener noreferrer">
              <span class="user-circle">👤</span>
              <span>Daftar</span>
            </a>
          </div>
        </div>
      </header>
    `;

    const toggle = document.getElementById("menuToggleBtn");
    const menu = document.getElementById("mainNavLinks");
    if (toggle && menu) {
      toggle.addEventListener("click", () => {
        menu.classList.toggle("open");
        toggle.textContent = menu.classList.contains("open") ? "✕ Tutup" : "☰ Menu";
      });
    }

    const searchForm = document.getElementById("globalHeaderSearch");
    if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = document.getElementById("globalSearchInput").value.trim() || "Apakah ada pelatihan Operator Excavator?";
        if (window.KMMIChat) {
          window.KMMIChat.ask(q);
        } else {
          location.href = "jadwal.html";
        }
      });
    }
  }

  function renderFooter() {
    const slot = document.getElementById("footer-slot");
    if (!slot) return;

    const salesHtml = d.admins
      .map((a, idx) => `
        <a class="sales-pill" href="${esc(waUrl("Halo " + a.name + " KMMI, saya ingin menanyakan jadwal & harga pelatihan.", idx))}" target="_blank" rel="noopener noreferrer">
          <span>📞 ${esc(a.display)}</span>
          <span class="sales-tag">${esc(a.name)}</span>
        </a>
      `)
      .join("");

    slot.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a class="footer-logo-pill" href="index.html">
                <div class="logo-mark" style="width:34px;height:34px;font-size:11px;">KMMI</div>
                <div>
                  <strong style="display:block;font-size:14px;line-height:1.1;">${esc(d.brand.academyLabel)}</strong>
                  <span style="font-size:11px;color:#4a7a34;font-weight:700;">${esc(d.brand.name)}</span>
                </div>
              </a>
              <p style="margin:0 0 8px;color:#e0f2fe;max-width:440px;">${esc(d.brand.address)}</p>
              <div class="hours-badge">🕒 Jam Kerja: <strong>${esc(d.brand.officeHours)}</strong> • ${esc(d.brand.officeDays)}</div>
              <div style="font-size:12px;font-weight:800;letter-spacing:0.06em;margin-bottom:8px;">SOCIAL MEDIA</div>
              <div class="social-row">
                <a class="social-btn" href="https://www.kmmigroup.com/" target="_blank" rel="noopener noreferrer" title="Web Lama">W</a>
                <a class="social-btn" href="#" aria-label="Instagram">IG</a>
                <a class="social-btn" href="#" aria-label="Facebook">FB</a>
                <a class="social-btn" href="#" aria-label="YouTube">YT</a>
              </div>
              <div style="font-size:12px;font-weight:800;letter-spacing:0.06em;margin-bottom:6px;">BANTUAN</div>
              <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:13px;">
                <a href="pelatihan.html" style="text-decoration:none;color:#e0f2fe;">Menu Pelatihan</a>
                <a href="pjk3-kemnaker-ri.html" style="text-decoration:none;color:#e0f2fe;">PJK3 Kemnaker RI</a>
                <a href="jadwal.html" style="text-decoration:none;color:#e0f2fe;">Jadwal Training</a>
              </div>
            </div>

            <div>
              <div style="font-size:12px;font-weight:800;letter-spacing:0.06em;margin-bottom:6px;">HUBUNGI KAMI</div>
              <div style="font-size:11.5px;color:#bfdbfe;margin-bottom:4px;">FAST RESPON (SALES)</div>
              <div style="margin-bottom:14px;">${salesHtml}</div>

              <div style="font-size:11.5px;color:#bfdbfe;">TELEPHONE &amp; FAX (OFFICE)</div>
              <div style="font-weight:700;margin-bottom:12px;">${esc(d.brand.phone)} / Fax: ${esc(d.brand.fax)}</div>

              <div style="font-size:11.5px;color:#bfdbfe;">EMAIL</div>
              <div style="font-weight:700;margin-bottom:16px;">${esc(d.brand.email)} &nbsp;|&nbsp; ${esc(d.brand.emailAlt)}</div>

              <div style="font-size:11.5px;color:#bfdbfe;">BIDANG UTAMA</div>
              <div class="partner-grid">
                <div class="partner-tile">PJK3 PAA / Alat Berat</div>
                <div class="partner-tile">PJK3 PTP &amp; PUBT</div>
                <div class="partner-tile">K3 Listrik</div>
                <div class="partner-tile">Autorun Training</div>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© Copyright 2027 ${esc(d.brand.name)} (${esc(d.brand.domain)})</span>
            <span>Powered By ${esc(d.brand.shortName)}</span>
          </div>
        </div>
      </footer>

      <a class="wa-float-left" href="${esc(waUrl("Halo Admin KMMI, saya ingin bertanya tentang pelatihan & sertifikasi."))}" target="_blank" rel="noopener noreferrer">
        <span>💬</span><span>Hubungi Kami</span>
      </a>
    `;
  }

  window.KMMISite = { esc, waUrl };

  document.addEventListener("DOMContentLoaded", function () {
    renderHeader();
    renderFooter();
  });
})();
