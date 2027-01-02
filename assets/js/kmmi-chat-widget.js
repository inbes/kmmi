/**
 * KMMI AI Online Chat Widget — Tampilan Persis Midiatama (Hijau "Online" + Biru #00579e)
 * - Batas maksimum 3 pertanyaan AI per sesi -> rangkuman otomatis ke WhatsApp Admin.
 * - Terhubung langsung ke window.KMMI_SITE_DATA (activeTrainings, pjk3Groups, serviceCategories).
 */
(function () {
  "use strict";

  const STORAGE_KEY = "kmmi_coid_chat_v1";

  function norm(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }
  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function waUrl(phone, msg) {
    return "https://wa.me/" + encodeURIComponent(phone) + "?text=" + encodeURIComponent(msg);
  }
  function isGreetingOnly(raw) {
    const t = norm(raw).split(" ").filter(Boolean);
    const set = new Set(["hai", "hi", "halo", "hello", "pagi", "siang", "sore", "malam", "assalamualaikum", "permisi", "tes", "ping"]);
    return t.length > 0 && t.length <= 4 && t.every((w) => set.has(w));
  }

  function buildReply(query, data, ctx) {
    const q = norm(query);
    const defAdm = (data.admins && data.admins[0]) || { name: "Sales 1", phone: "628132158622" };

    if (isGreetingOnly(query)) {
      return {
        isGreeting: true,
        text: "Halo! Saya asisten AI <strong>KMMI Academy</strong>. Ada pelatihan atau sertifikasi apa yang sedang Anda cari? (Contoh: <em>Pelatihan Operator Excavator</em> atau <em>PJK3 Kemnaker RI</em>).",
        followUps: data.chat.quickPrompts
      };
    }

    const asksPrice = /(harga|biaya|tarif|bayar|berapa|investasi|promo)/.test(q);
    const asksReq = /(syarat|persyaratan|ijazah|dokumen|usia|umur|foto|ktp|pengalaman)/.test(q);
    const asksSched = /(jadwal|kapan|tanggal|durasi|hari|lokasi|tempat|jam)/.test(q);
    const asksExcavator = /(excavator|ekskavator|beko|alat berat|paa|sio)/.test(q) || (ctx.lastTopic === "excavator" && (asksPrice || asksReq || asksSched));
    const asksPjk3 = /(pjk3|kemnaker|bidang|kategori|materi|apa saja|ptp|pubt|listrik|crane|forklift|loader|boiler|welder)/.test(q);
    const asksContact = /(alamat|kantor|telepon|telp|email|kontak|wa|whatsapp|jam kerja|hubungi)/.test(q);

    // 1. Konten aktif utama: Operator Excavator (diambil asli dari kmmigroup.com!)
    if (asksExcavator) {
      const tr = data.activeTrainings[0];
      let intro = "✅ <strong>Ya, tersedia!</strong> Saat ini konten & jadwal lengkap <strong>" + esc(tr.title) + "</strong> sudah aktif di website:";
      if (asksReq && !/(excavator|ekskavator|beko)/.test(q)) {
        intro = "Berikut <strong>persyaratan peserta</strong> untuk <strong>" + esc(tr.title) + "</strong>:";
      } else if (asksPrice && !/(excavator|ekskavator|beko)/.test(q)) {
        intro = "Berikut informasi <strong>harga & jadwal</strong> untuk <strong>" + esc(tr.title) + "</strong>:";
      }
      return {
        isGreeting: false,
        topic: "excavator",
        text: intro,
        training: tr,
        mode: asksReq ? "requirements" : "default",
        followUps: asksReq
          ? ["Bagaimana jadwal & cara daftar?", "Apa saja bidang PJK3 Kemnaker RI?"]
          : ["Berapa harga & syarat Operator Excavator?", "Apa saja bidang PJK3 Kemnaker RI?"]
      };
    }

    // 2. Pertanyaan bidang PJK3 / daftar layanan
    if (asksPjk3) {
      return {
        isGreeting: false,
        text:
          "<strong>Layanan PJK3 Kemnakertrans R.I. di KMMI mencakup 4 bidang:</strong><br>" +
          "1. <strong>PAA / Alat-Alat Berat</strong> (Excavator, Wheel Loader, Crane, Forklift, Bulldozer, dll.)<br>" +
          "2. <strong>PTP</strong> (Mesin Bubut, Press, Bor, Potong, Tanur)<br>" +
          "3. <strong>PUBT</strong> (Boiler, Juru Las / Welder)<br>" +
          "4. <strong>K3 Listrik</strong> (Pembangkitan, Penyaluran, Distribusi)<br><br>" +
          "Saat ini artikel lengkap yang sudah tersedia di website baru <strong>Operator Excavator</strong>. Bidang lain dapat langsung ditanyakan ke admin WA!",
        link: { label: "🛡️ Buka Daftar PJK3 Kemnaker RI", href: "pjk3-kemnaker-ri.html" },
        waMsg: "Halo Admin KMMI, saya ingin menanyakan jadwal & harga untuk: " + query,
        followUps: ["Apakah ada pelatihan Operator Excavator?", "Bagaimana jadwal & cara daftar?"]
      };
    }

    // 3. Pertanyaan alamat / kontak
    if (asksContact) {
      return {
        isGreeting: false,
        text:
          "Kontak resmi <strong>" + esc(data.brand.name) + "</strong>:<br>" +
          "📍 " + esc(data.brand.address) + "<br>" +
          "📞 " + esc(data.brand.phone) + " | Fax: " + esc(data.brand.fax) + "<br>" +
          "✉️ " + esc(data.brand.email) + "<br>" +
          "🕒 " + esc(data.brand.officeHours),
        waMsg: "Halo Admin KMMI, saya ingin bertanya tentang pendaftaran pelatihan."
      };
    }

    // 4. Fallback ke Jadwal & WA Admin
    return {
      isGreeting: false,
      text:
        "Untuk pertanyaan <em>\"" + esc(query) + "\"</em>, artikel lengkapnya sedang dalam proses migrasi ke <strong>kmmi.co.id</strong>. " +
        "Silakan cek menu Pelatihan / Jadwal atau langsung hubungi Admin WhatsApp kami agar dibantu lebih cepat!",
      link: { label: "📚 Buka Menu Pelatihan KMMI", href: "pelatihan.html" },
      waMsg: "Halo Admin KMMI (" + defAdm.name + "), saya ingin menanyakan: \"" + query + "\". Mohon info jadwal & biayanya."
    };
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { buildReply, isGreetingOnly, waUrl };
  }
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const CSS = `
    :host { all: initial; font-family: 'Segoe UI', system-ui, -apple-system, Roboto, sans-serif; }
    *, *::before, *::after { box-sizing: border-box; }
    .launcher-wrap { position: fixed; right: 18px; bottom: 0; z-index: 999999; display: flex; flex-direction: column; align-items: flex-end; gap: 10px; }
    .greet-bubble { background: #fff; color: #1f2937; font-size: 12.5px; line-height: 1.45; padding: 12px 14px; border-radius: 14px; width: 255px; box-shadow: 0 12px 30px rgba(15,23,42,0.18); border: 1px solid #e5e7eb; position: relative; }
    .greet-bubble.hidden { display: none; }
    .greet-close { position: absolute; top: 6px; right: 8px; background: none; border: none; color: #9ca3af; cursor: pointer; font-size: 13px; }
    .online-bar { width: 220px; background: #4cae4f; color: #fff; border: none; border-radius: 10px 10px 0 0; padding: 11px 16px; display: flex; align-items: center; justify-content: space-between; font-weight: 700; font-size: 14px; cursor: pointer; box-shadow: 0 -4px 18px rgba(76,174,79,0.28); position: relative; }
    .online-bar:hover { background: #439d46; }
    .unread-badge { position: absolute; top: -8px; right: -8px; width: 22px; height: 22px; border-radius: 999px; background: #e40000; color: #fff; font-size: 11px; font-weight: 800; display: grid; place-items: center; border: 2px solid #fff; }
    .unread-badge.hidden { display: none; }

    .panel { position: fixed; right: 18px; bottom: 52px; width: 375px; max-width: calc(100vw - 20px); height: 540px; max-height: calc(100vh - 76px); background: #fff; border-radius: 14px; box-shadow: 0 20px 48px rgba(15,23,42,0.24); border: 1px solid #cbd5e1; display: flex; flex-direction: column; overflow: hidden; z-index: 999999; transition: opacity 0.2s ease, transform 0.2s ease; transform-origin: bottom right; }
    .panel.closed { opacity: 0; pointer-events: none; transform: translateY(12px) scale(0.96); }
    .head { background: #00579e; color: #fff; padding: 12px 15px; flex-shrink: 0; }
    .head-top { display: flex; justify-content: space-between; align-items: center; }
    .head h3 { margin: 0; font-size: 14.5px; }
    .head p { margin: 2px 0 0; font-size: 11px; color: #dbeafe; }
    .xbtn { background: rgba(255,255,255,0.18); border: none; color: #fff; width: 28px; height: 28px; border-radius: 7px; cursor: pointer; }
    .quota { margin-top: 8px; background: rgba(255,255,255,0.14); border-radius: 8px; padding: 5px 9px; font-size: 11.2px; display: flex; justify-content: space-between; align-items: center; }
    .dots { display: flex; gap: 4px; }
    .dot { width: 16px; height: 5px; border-radius: 999px; background: rgba(255,255,255,0.3); }
    .dot.used { background: #fbbc05; }
    .dot.exhausted { background: #f87171; }

    .body { flex: 1; overflow-y: auto; padding: 13px; background: #f4f6f9; display: flex; flex-direction: column; gap: 10px; }
    .row { display: flex; flex-direction: column; max-width: 92%; }
    .row.user { align-self: flex-end; align-items: flex-end; }
    .row.bot { align-self: flex-start; }
    .bubble { padding: 10px 12px; border-radius: 12px; font-size: 12.8px; line-height: 1.48; }
    .row.user .bubble { background: #00579e; color: #fff; border-bottom-right-radius: 4px; }
    .row.bot .bubble { background: #fff; color: #1f2937; border: 1px solid #e5e7eb; border-bottom-left-radius: 4px; }

    .tcard { border: 1px solid #86efac; border-left: 4px solid #166534; background: #f0fdf4; border-radius: 10px; padding: 10px; margin-top: 8px; }
    .tcard h4 { margin: 0 0 4px; color: #00579e; font-size: 13px; }
    .tline { font-size: 11.6px; color: #374151; margin: 2px 0; }
    .tprice { font-size: 13px; font-weight: 800; color: #166534; margin: 6px 0; }
    .tactions { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 7px; }
    .btn { display: inline-flex; justify-content: center; align-items: center; text-decoration: none; font-size: 11.3px; font-weight: 700; padding: 7px 9px; border-radius: 7px; text-align: center; cursor: pointer; }
    .btn-blue { background: #00579e; color: #fff; }
    .btn-green { background: #166534; color: #fff; }
    .btn-outline { background: #fff; color: #00579e; border: 1px solid #00579e; }
    .btn-full { width: 100%; margin-top: 7px; }

    .chips { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 8px; }
    .chip { background: #fff; color: #00579e; border: 1px solid #93c5fd; border-radius: 999px; padding: 5px 9px; font-size: 11px; cursor: pointer; }
    .handoff { background: #fff7ed; border: 1.5px solid #fdba74; border-radius: 12px; padding: 11px; }
    .handoff h4 { margin: 0 0 4px; font-size: 13px; color: #9a3412; }
    .handoff p { margin: 0 0 8px; font-size: 11.6px; color: #475569; }
    .warn { background: #fef3c7; color: #92400e; border: 1px solid #fcd34d; padding: 6px 8px; border-radius: 8px; font-size: 11px; margin-top: 7px; }

    .foot { border-top: 1px solid #e5e7eb; background: #fff; padding: 9px 11px; flex-shrink: 0; }
    .form { display: flex; gap: 6px; }
    .input { flex: 1; border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 10px; font-size: 12.8px; outline: none; font-family: inherit; }
    .input:disabled { background: #f1f5f9; color: #64748b; }
    .send { background: #4cae4f; color: #fff; border: none; border-radius: 8px; padding: 8px 13px; font-weight: 700; cursor: pointer; }
    .send:disabled { background: #cbd5e1; }
    .fmeta { display: flex; justify-content: space-between; font-size: 10.5px; color: #6b7280; margin-top: 5px; }
    .reset { background: none; border: none; color: #00579e; font-size: 10.5px; font-weight: 700; cursor: pointer; text-decoration: underline; padding: 0; }
    @media (max-width: 480px) {
      .greet-bubble { display: none; }
      .online-bar { width: 150px; padding: 9px 12px; font-size: 13px; }
      .tactions { grid-template-columns: 1fr; }
    }
  `;

  function init() {
    const data = window.KMMI_SITE_DATA;
    if (!data || document.getElementById("kmmi-online-chat-host")) return;

    const maxQ = Number(data.chat.maxQuestions || 3);
    const defAdm = (data.admins && data.admins[0]) || { name: "Sales 1", phone: "628132158622" };
    let isOpen = false;
    let isBusy = false;
    let state = loadState();

    function defState() {
      return {
        used: 0,
        questions: [],
        lastTopic: null,
        messages: [{ role: "bot", payload: { isGreeting: true, text: esc(data.chat.greeting), followUps: data.chat.quickPrompts } }]
      };
    }
    function loadState() {
      try {
        const s = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
        if (s && Array.isArray(s.messages)) return s;
      } catch (e) {}
      return defState();
    }
    function save() {
      try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    }

    const host = document.createElement("div");
    host.id = "kmmi-online-chat-host";
    document.body.appendChild(host);
    const sh = host.attachShadow({ mode: "open" });

    sh.innerHTML = `
      <style>${CSS}</style>
      <div class="panel closed" id="panel">
        <div class="head">
          <div class="head-top">
            <div>
              <h3>${esc(data.chat.brandName)}</h3>
              <p>Tanya Pelatihan, Jadwal &amp; Harga (${esc(data.brand.domain)})</p>
            </div>
            <button class="xbtn" id="closeBtn">✕</button>
          </div>
          <div class="quota">
            <div class="dots" id="dots"></div>
            <span id="qText"></span>
          </div>
        </div>
        <div class="body" id="body"></div>
        <div class="foot">
          <form class="form" id="form">
            <input class="input" id="input" autocomplete="off" placeholder="Ketik pertanyaan Anda..." />
            <button class="send" id="send" type="submit">Kirim</button>
          </form>
          <div class="fmeta">
            <span>Template AI • Maks ${maxQ} pertanyaan</span>
            ${data.chat.showResetButton ? '<button type="button" class="reset" id="resetBtn">↺ Reset Demo</button>' : ""}
          </div>
        </div>
      </div>

      <div class="launcher-wrap">
        <div class="greet-bubble" id="greet">
          <button class="greet-close" id="greetClose">✕</button>
          ${esc(data.chat.greeting)}
        </div>
        <button class="online-bar" id="launcher">
          <span>Online</span>
          <span class="unread-badge" id="badge">1</span>
        </button>
      </div>
    `;

    const el = {
      panel: sh.getElementById("panel"),
      body: sh.getElementById("body"),
      dots: sh.getElementById("dots"),
      qText: sh.getElementById("qText"),
      form: sh.getElementById("form"),
      input: sh.getElementById("input"),
      send: sh.getElementById("send"),
      closeBtn: sh.getElementById("closeBtn"),
      resetBtn: sh.getElementById("resetBtn"),
      launcher: sh.getElementById("launcher"),
      greet: sh.getElementById("greet"),
      greetClose: sh.getElementById("greetClose"),
      badge: sh.getElementById("badge")
    };

    function render() {
      const rem = Math.max(0, maxQ - state.used);
      el.dots.innerHTML = Array.from({ length: maxQ }, (_, i) => {
        let c = "dot";
        if (i < state.used) c += rem === 0 ? " exhausted" : " used";
        return `<span class="${c}"></span>`;
      }).join("");
      el.qText.textContent = rem > 0 ? `Sisa kuota AI: ${rem}/${maxQ}` : `Kuota habis • Lanjut Admin`;
      el.input.disabled = rem === 0;
      el.send.disabled = rem === 0;
      el.input.placeholder = rem > 0 ? "Contoh: harga Operator Excavator?" : "Batas 3 pertanyaan tercapai";

      let html = "";
      state.messages.forEach((m, idx) => {
        if (m.role === "user") {
          html += `<div class="row user"><div class="bubble">${esc(m.text)}</div></div>`;
        } else {
          const p = m.payload || {};
          let extra = "";
          if (p.training) {
            const tr = p.training;
            const wa = waUrl(defAdm.phone, "Halo Admin KMMI, saya ingin mendaftar " + tr.title + " (" + tr.price + "). Mohon info jadwal batch terdekat.");
            extra += `
              <div class="tcard">
                <h4>${esc(tr.title)}</h4>
                <div class="tline">📅 <strong>Durasi:</strong> ${esc(tr.duration)}</div>
                <div class="tline">📍 <strong>Lokasi:</strong> ${esc(tr.location)}</div>
                <div class="tprice">💰 ${esc(tr.price)}</div>
                ${p.mode === "requirements" ? `<div class="tline"><strong>Syarat:</strong> ${esc(tr.requirements)}</div>` : `<div class="tline"><strong>Sertifikasi:</strong> ${esc(tr.certificates)}</div>`}
                <div class="tactions">
                  <a class="btn btn-blue" href="${esc(tr.detailUrl)}">Lihat Artikel</a>
                  <a class="btn btn-green" href="${esc(wa)}" target="_blank" rel="noopener noreferrer">Join via WA</a>
                </div>
                <a class="btn btn-outline btn-full" href="jadwal.html">Lihat di Menu Jadwal</a>
              </div>`;
          }
          if (p.link) {
            extra += `<a class="btn btn-outline btn-full" href="${esc(p.link.href)}">${esc(p.link.label)}</a>`;
          }
          if (p.waMsg) {
            extra += `<a class="btn btn-green btn-full" href="${esc(waUrl(defAdm.phone, p.waMsg))}" target="_blank" rel="noopener noreferrer">💬 Tanya Admin WhatsApp</a>`;
          }
          if (p.isLast) {
            extra += `<div class="warn">ℹ️ Ini adalah pertanyaan terakhir (${maxQ}/${maxQ}) dari AI. Selanjutnya silakan hubungi Admin WhatsApp di bawah.</div>`;
          }
          if (idx === state.messages.length - 1 && rem > 0 && p.followUps && !isBusy) {
            extra += `<div class="chips">${p.followUps.map((c) => `<button type="button" class="chip" data-c="${esc(c)}">${esc(c)}</button>`).join("")}</div>`;
          }
          html += `<div class="row bot"><div class="bubble">${p.text || ""}${extra}</div></div>`;
        }
      });

      if (isBusy) html += `<div class="row bot"><div class="bubble">Mengetik jawaban...</div></div>`;
      if (rem === 0 && !isBusy) {
        const sum = state.questions.map((q, i) => `${i + 1}. ${q}`).join("\n");
        const handoffMsg = "Halo Admin KMMI, saya sudah bertanya 3 kali di AI Chat kmmi.co.id:\n" + sum + "\n\nMohon dibantu info jadwal & pendaftaran.";
        html += `
          <div class="row bot"><div class="handoff">
            <h4>🤝 Lanjutkan ke Admin WhatsApp</h4>
            <p>Batas <strong>${maxQ} pertanyaan AI</strong> telah tercapai. Klik tombol di bawah — rangkuman pertanyaan Anda otomatis terisi!</p>
            <a class="btn btn-green btn-full" href="${esc(waUrl(defAdm.phone, handoffMsg))}" target="_blank" rel="noopener noreferrer">💬 Chat Admin WA Sekarang</a>
            <a class="btn btn-outline btn-full" href="jadwal.html">📅 Buka Menu Jadwal</a>
          </div></div>`;
      }
      el.body.innerHTML = html;
      el.body.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => send(b.getAttribute("data-c"))));
      el.body.scrollTop = el.body.scrollHeight;
    }

    function open() {
      isOpen = true;
      el.panel.classList.remove("closed");
      el.greet.classList.add("hidden");
      el.badge.classList.add("hidden");
      render();
      if (!el.input.disabled) setTimeout(() => el.input.focus(), 140);
    }
    function close() { isOpen = false; el.panel.classList.add("closed"); }

    async function send(raw) {
      const text = String(raw || "").trim();
      if (!text || isBusy || state.used >= maxQ) return;
      el.input.value = "";
      state.messages.push({ role: "user", text });
      isBusy = true;
      render();
      await new Promise((r) => setTimeout(r, 450));
      const reply = buildReply(text, data, { lastTopic: state.lastTopic });
      isBusy = false;
      if (!reply.isGreeting) {
        state.used = Math.min(maxQ, state.used + 1);
        state.questions.push(text);
        if (reply.topic) state.lastTopic = reply.topic;
        if (state.used >= maxQ) reply.isLast = true;
      }
      state.messages.push({ role: "bot", payload: reply });
      save();
      render();
    }

    el.launcher.addEventListener("click", () => (isOpen ? close() : open()));
    el.closeBtn.addEventListener("click", close);
    el.greetClose.addEventListener("click", () => el.greet.classList.add("hidden"));
    el.form.addEventListener("submit", (e) => { e.preventDefault(); send(el.input.value); });
    if (el.resetBtn) el.resetBtn.addEventListener("click", () => { state = defState(); save(); render(); });

    window.KMMIChat = { open, close, ask: (q) => { open(); if (q) send(q); } };
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
