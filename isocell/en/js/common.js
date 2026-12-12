/* ==========================================================================
   Samsung S.LSI ISOCELL 200MP & E2E AI Remosaic Guidebook — Exact SensorBook Runtime
   ========================================================================== */
(function () {
  "use strict";

  const SB = (window.SB = window.SB || {});
  const DOC_LANG = document.documentElement.lang === "en" ? "en" : "ko";

  SB.CHAPTERS = [
  {
    "slug": "isocell_sensors",
    "num": "01",
    "title": "ISOCELL Remosaic Technology & Sensor Architecture (HP2 · HP3/HP9 · HP5)",
    "desc": "Samsung Semiconductor's adaptive pixel binning taxonomy (Tetrapixel 2×2 · Nonapixel 3×3 · Tetra²pixel 4×4), full-stack sensor ISP (DL BPC → DL QMSC), chronological history across HP2 (QMSC), HP3/HP9 (1st DL 16-cell), and HP5 (0.5µm 200MP Technical Leader), and 3 US patents.",
    "tags": [
      "Official Remosaic Tech",
      "Tetra²pixel · Nonapixel · Tetrapixel",
      "HP2 · HP3/HP9 · HP5",
      "DL BPC → DL QMSC",
      "3 US Patents"
    ]
  },
  {
    "slug": "e2e_remosaic",
    "num": "02",
    "title": "E2E AI Remosaic (Gen 1–4) & 2022–2026 Mass-Production Track Record",
    "desc": "Eliminating intermediate Remosaic–ISP memory buffers via parallel execution (<2s / up to 3× faster 200MP capture, Best Paper '26 Silver & SEC '23 Silver), Gen 1 → Gen 4 evolution, and 42 web-verified commercial 200MP smartphones (within 50+ shipped) plus the 100MP/50MP multi-AP ecosystem.",
    "tags": [
      "Zero-Buffer Parallel ISP",
      "CPU/GPU/NPU/ISP",
      "Gen 1–4 Timeline",
      "42 Verified 200MP (50+ Shipped)",
      "2022–2026 Ship Trend"
    ]
  }
];
  const PREBUILT_SEARCH = [{"type": "Section", "slug": "isocell_sensors", "num": "01", "chTitle": "ISOCELL Remosaic Technology & Sensor Architecture (HP2 · HP3/HP9 · HP5)", "title": "Samsung Official Remosaic Technology &amp; Adaptive Pixel Binning", "hash": "sec-samsung-remosaic-tech", "keywords": "ISOCELL Remosaic Technology & Sensor Architecture (HP2 · HP3/HP9 · HP5) Samsung Official Remosaic Technology &amp; Adaptive Pixel Binning sec-samsung-remosaic-tech"}, {"type": "Section", "slug": "isocell_sensors", "num": "01", "chTitle": "ISOCELL Remosaic Technology & Sensor Architecture (HP2 · HP3/HP9 · HP5)", "title": "What Is Remosaic? (CFA Structure &amp; Multi-Mode Operating Principle)", "hash": "sec-remosaic-principle", "keywords": "ISOCELL Remosaic Technology & Sensor Architecture (HP2 · HP3/HP9 · HP5) What Is Remosaic? (CFA Structure &amp; Multi-Mode Operating Principle) sec-remosaic-principle"}, {"type": "Section", "slug": "isocell_sensors", "num": "01", "chTitle": "ISOCELL Remosaic Technology & Sensor Architecture (HP2 · HP3/HP9 · HP5)", "title": "Chronological 200MP ISOCELL Sensor Development History (2021 – Present)", "hash": "sec-sensor-history", "keywords": "ISOCELL Remosaic Technology & Sensor Architecture (HP2 · HP3/HP9 · HP5) Chronological 200MP ISOCELL Sensor Development History (2021 – Present) sec-sensor-history"}, {"type": "Section", "slug": "isocell_sensors", "num": "01", "chTitle": "ISOCELL Remosaic Technology & Sensor Architecture (HP2 · HP3/HP9 · HP5)", "title": "200MP ISOCELL Sensor Lineup &amp; Commercial Smartphone Table", "hash": "sec-sensor-products", "keywords": "ISOCELL Remosaic Technology & Sensor Architecture (HP2 · HP3/HP9 · HP5) 200MP ISOCELL Sensor Lineup &amp; Commercial Smartphone Table sec-sensor-products"}, {"type": "Section", "slug": "isocell_sensors", "num": "01", "chTitle": "ISOCELL Remosaic Technology & Sensor Architecture (HP2 · HP3/HP9 · HP5)", "title": "Samsung Image Sensor &amp; ISP US Patents and Corporate Honors", "hash": "sec-isocell-patents", "keywords": "ISOCELL Remosaic Technology & Sensor Architecture (HP2 · HP3/HP9 · HP5) Samsung Image Sensor &amp; ISP US Patents and Corporate Honors sec-isocell-patents"}, {"type": "Section", "slug": "isocell_sensors", "num": "01", "chTitle": "ISOCELL Remosaic Technology & Sensor Architecture (HP2 · HP3/HP9 · HP5)", "title": "Chapter 01 Key Takeaways", "hash": "summary", "keywords": "ISOCELL Remosaic Technology & Sensor Architecture (HP2 · HP3/HP9 · HP5) Chapter 01 Key Takeaways summary"}, {"type": "Section", "slug": "e2e_remosaic", "num": "02", "chTitle": "E2E AI Remosaic (Gen 1–4) & 2022–2026 Mass-Production Track Record", "title": "How Zero-Buffer Heterogeneous (CPU / GPU / NPU / ISP) Parallelization Works", "hash": "sec-isp-parallelization", "keywords": "E2E AI Remosaic (Gen 1–4) & 2022–2026 Mass-Production Track Record How Zero-Buffer Heterogeneous (CPU / GPU / NPU / ISP) Parallelization Works sec-isp-parallelization"}, {"type": "Section", "slug": "e2e_remosaic", "num": "02", "chTitle": "E2E AI Remosaic (Gen 1–4) & 2022–2026 Mass-Production Track Record", "title": "Chronological Feature Evolution History (Gen 1 – Gen 4)", "hash": "sec-e2e-history", "keywords": "E2E AI Remosaic (Gen 1–4) & 2022–2026 Mass-Production Track Record Chronological Feature Evolution History (Gen 1 – Gen 4) sec-e2e-history"}, {"type": "Section", "slug": "e2e_remosaic", "num": "02", "chTitle": "E2E AI Remosaic (Gen 1–4) & 2022–2026 Mass-Production Track Record", "title": "Commercial Mass-Production Track Record (2022–2026 · 42 Verified 200MP Models)", "hash": "sec-commercial-products", "keywords": "E2E AI Remosaic (Gen 1–4) & 2022–2026 Mass-Production Track Record Commercial Mass-Production Track Record (2022–2026 · 42 Verified 200MP Models) sec-commercial-products"}, {"type": "Section", "slug": "e2e_remosaic", "num": "02", "chTitle": "E2E AI Remosaic (Gen 1–4) & 2022–2026 Mass-Production Track Record", "title": "Full-Stack Scope Across 200MP, 100MP+, and 50MP Sensor Families", "hash": "sec-ecosystem-summary", "keywords": "E2E AI Remosaic (Gen 1–4) & 2022–2026 Mass-Production Track Record Full-Stack Scope Across 200MP, 100MP+, and 50MP Sensor Families sec-ecosystem-summary"}, {"type": "Section", "slug": "e2e_remosaic", "num": "02", "chTitle": "E2E AI Remosaic (Gen 1–4) & 2022–2026 Mass-Production Track Record", "title": "Chapter 02 Key Takeaways", "hash": "summary", "keywords": "E2E AI Remosaic (Gen 1–4) & 2022–2026 Mass-Production Track Record Chapter 02 Key Takeaways summary"}, {"type": "Concept", "slug": "e2e_remosaic", "num": "02", "chTitle": "E2E AI Remosaic & Sensor Guidebook", "title": "Remosaic (Non-Bayer to Bayer Conversion) (Remosaic)", "hash": "sec-commercial-products", "keywords": "Remosaic (Non-Bayer to Bayer Conversion) Remosaic Algorithm Remosaic Algorithmic conversion of non-Bayer multi-cell color filter arrays (Tetrapixel 2×2 · Nonapixel 3×3 · Tetra²pixel 4×4) into a standard 2×2 Bayer (RGGB) pattern required by the Camera ISP for 200MP/108MP/50MP capture and 2×/4× lossless In-Sensor Zoom."}, {"type": "Concept", "slug": "e2e_remosaic", "num": "02", "chTitle": "E2E AI Remosaic & Sensor Guidebook", "title": "Tetrapixel (2×2 4-Cell CFA) (Tetrapixel)", "hash": "sec-commercial-products", "keywords": "Tetrapixel (2×2 4-Cell CFA) 4-Cell Adaptive Pixel Binning Tetrapixel Samsung ISOCELL adaptive pixel technology supporting both 4-pixel binning and 2×2 remosaic modes, deployed across 50MP sensor families including ISOCELL JN1, JN5, JNP, and GN9."}, {"type": "Concept", "slug": "e2e_remosaic", "num": "02", "chTitle": "E2E AI Remosaic & Sensor Guidebook", "title": "Nonapixel (3×3 9-Cell CFA) (Nonapixel)", "hash": "sec-commercial-products", "keywords": "Nonapixel (3×3 9-Cell CFA) 9-Cell Adaptive Pixel Binning Nonapixel 9-cell adaptive pixel architecture switching between 3×3 pixel binning and 3×3 remosaic modes across multiple resolution targets, featured on 108MP sensors such as ISOCELL HM6."}, {"type": "Concept", "slug": "e2e_remosaic", "num": "02", "chTitle": "E2E AI Remosaic & Sensor Guidebook", "title": "Tetra²pixel (4×4 Hexadeca CFA) (Tetra²pixel)", "hash": "sec-commercial-products", "keywords": "Tetra²pixel (4×4 Hexadeca CFA) 16-Cell Adaptive Pixel Binning Tetra²pixel Samsung's 16-cell (4×4) non-Bayer architecture supporting three modes: 4×4 binning (12.5MP low-light), 2×2 remosaic (50MP / 8K video), and 4×4 remosaic (200MP full-res & 2×/4× In-Sensor Zoom) across HP2, HP3, HP9, and HP5."}, {"type": "Concept", "slug": "e2e_remosaic", "num": "02", "chTitle": "E2E AI Remosaic & Sensor Guidebook", "title": "In-Sensor Zoom (2× / 4× Lossless Crop) (ISZ)", "hash": "sec-commercial-products", "keywords": "In-Sensor Zoom (2× / 4× Lossless Crop) Optical-Quality Sensor-Crop Zoom ISZ Sensor-center high-resolution crop paired with remosaicing to deliver 2× and 4× lossless zoom clarity far sharper than conventional digital crop zoom (up to 12× when combined with a 3× telephoto lens)."}, {"type": "Concept", "slug": "e2e_remosaic", "num": "02", "chTitle": "E2E AI Remosaic & Sensor Guidebook", "title": "QMSC (AI 4×4 Q-Cell Remosaic) (QMSC)", "hash": "sec-commercial-products", "keywords": "QMSC (AI 4×4 Q-Cell Remosaic) In-Sensor AI 4×4 Q-Cell Remosaic QMSC AI-based 4×4 Q-cell Remosaic algorithm deployed in-sensor on ISOCELL HP2 (0.6µm, 200MP), enabling 200MP full-res capture and lossless 12MP 4× In-Sensor Zoom on Samsung Galaxy S23 Ultra."}, {"type": "Concept", "slug": "e2e_remosaic", "num": "02", "chTitle": "E2E AI Remosaic & Sensor Guidebook", "title": "DL BPC → DL QMSC Full-Stack Sensor ISP (DL BPC–QMSC)", "hash": "sec-commercial-products", "keywords": "DL BPC → DL QMSC Full-Stack Sensor ISP Deep Learning BPC to QMSC Stack DL BPC–QMSC Full-stack deep-learning sensor ISP algorithms spanning sub-micron defect compensation (DL BPC) through non-Bayer array reconstruction (DL QMSC) across 50MP, 100MP+, and 200MP sensors."}, {"type": "Concept", "slug": "e2e_remosaic", "num": "02", "chTitle": "E2E AI Remosaic & Sensor Guidebook", "title": "E2E AI Remosaic (E2E AI RMSC)", "hash": "sec-commercial-products", "keywords": "E2E AI Remosaic End-to-End 200MP S/W ISP Turn-Key Platform E2E AI RMSC Samsung's parallelized E2E S/W ISP solution that executes Remosaic and Camera ISP concurrently across CPU/GPU/NPU/ISP, eliminating intermediate memory buffer access and accelerating 200MP cfa2yuv capture by up to 3× (3s → 1s @ SM8550, <2s)."}, {"type": "Concept", "slug": "e2e_remosaic", "num": "02", "chTitle": "E2E AI Remosaic & Sensor Guidebook", "title": "Heterogeneous SoC Parallelization (HetSoC)", "hash": "sec-commercial-products", "keywords": "Heterogeneous SoC Parallelization CPU / GPU / NPU / ISP Pipeline Distribution HetSoC Partitioning and scheduling DL Remosaic and S/W ISP stages concurrently across mobile CPU, GPU, NPU, and H/W ISP engines across Qualcomm Snapdragon, MediaTek Dimensity, and Samsung Exynos platforms."}];

  const LOGO = `<svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="11" height="11" rx="3" fill="#e0443e"/>
    <rect x="15" y="2" width="11" height="11" rx="3" fill="#2da44e"/>
    <rect x="2" y="15" width="11" height="11" rx="3" fill="#2da44e" opacity=".82"/>
    <rect x="15" y="15" width="11" height="11" rx="3" fill="#2f6fe0"/>
  </svg>`;

  function rootPrefix() {
    const b = document.body;
    if (b && b.dataset.root) return b.dataset.root;
    return location.pathname.includes("/chapters/") ? "../" : "";
  }
  function currentSlug() {
    const b = document.body;
    if (b && b.dataset.chapter) return b.dataset.chapter;
    const m = location.pathname.match(/\/chapters\/([^\/]+)\.html/);
    return m ? m[1] : "index";
  }

  function otherLangHref() {
    const fromChapter = location.pathname.includes("/chapters/") || (document.body && document.body.dataset.root === "../");
    const slug = currentSlug();
    if (DOC_LANG === "ko") {
      return (fromChapter ? "../en/chapters/" + slug + ".html" : "en/index.html") + location.hash;
    } else {
      return (fromChapter ? "../../chapters/" + slug + ".html" : "../index.html") + location.hash;
    }
  }

  try {
    const urlLang = new URLSearchParams(location.search).get("lang");
    if (urlLang === "ko" || urlLang === "en") localStorage.setItem("sb-lang", urlLang);
    const savedLang = localStorage.getItem("sb-lang");
    if ((savedLang === "en" && DOC_LANG === "ko") || (savedLang === "ko" && DOC_LANG === "en")) {
      if (document.body) {
        location.replace(otherLangHref());
      } else {
        document.addEventListener("DOMContentLoaded", () => location.replace(otherLangHref()), { once: true });
      }
    }
  } catch (e) {}

  // ---------- Theme ----------
  const THEME_KEY = "kaist-grad-works-book-theme";
  function getSavedTheme() { try { return localStorage.getItem(THEME_KEY); } catch { return null; } }
  function applyTheme(t) {
    if (t === "light" || t === "dark") {
      document.documentElement.setAttribute("data-theme", t);
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    window.dispatchEvent(new CustomEvent("sb:theme"));
  }
  const saved = getSavedTheme();
  if (saved) applyTheme(saved);

  SB.isDark = function () {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark") return true;
    if (attr === "light") return false;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  };

  // ---------- Mount Topbar + Drawer (Exact SensorBook DOM) ----------
  function mountTopbar() {
    const root = rootPrefix();
    const slug = currentSlug();
    const cur = SB.CHAPTERS.find(c => c.slug === slug);

    const bar = document.createElement("header");
    bar.className = "sb-topbar";
    bar.innerHTML = `
      <button class="sb-iconbtn" id="sb-open-drawer" aria-label="Open Navigation">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h12"/></svg>
        <span>${cur ? ("Ch." + cur.num) : "Chapters"}</span>
      </button>
      <a class="sb-brand" href="${root}index.html">
        ${LOGO}
        <span>ISOCELL 200MP &amp; E2E AI REMOSAIC <small>Samsung S.LSI Project Guidebook</small></span>
      </a>
      <div class="sp"></div>
      <div class="book-search" id="book-search">
        <input type="search" class="book-search-input" id="book-search-input" placeholder="Search sensors, E2E Gen 1–4, OEM models…" autocomplete="off" aria-label="Search guidebook">
        <div class="book-search-results" id="book-search-results" hidden></div>
      </div>
      <a class="sb-iconbtn series-link" href="https://yjqkrtk-ux.github.io/" target="_blank" rel="noopener" title="Yongjoon Song — Executive Web Resume / CV">
        <span>📄 Resume</span>
      </a>
      <a class="sb-iconbtn series-link" href="https://www.linkedin.com/in/yongjoon-song-52b03a208/" target="_blank" rel="noopener" title="LinkedIn Profile">
        <span>💼 LinkedIn</span>
      </a>
      <button class="sb-iconbtn sb-lang-toggle" id="sb-lang-btn" aria-label="Switch Language to Korean (KO)" title="Switch Language to Korean (KO)">
        <span class="lg-dim">KO</span><span class="lg-dim">/</span><span class="lg-on">EN</span>
      </button>
      <button class="sb-iconbtn" id="sb-theme" aria-label="Toggle Theme" title="Switch Light / Dark Theme">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z"/></svg>
      </button>
      <div class="sb-progress" id="sb-progress"></div>
    `;
    document.body.prepend(bar);

    const backdrop = document.createElement("div");
    backdrop.className = "sb-drawer-backdrop";
    const drawer = document.createElement("aside");
    drawer.className = "sb-drawer";
    drawer.innerHTML = `
      <div class="sb-drawer-head">
        <span>Samsung S.LSI Project Guidebook</span>
        <button class="sb-iconbtn" id="sb-close-drawer">Close</button>
      </div>
      <nav class="sb-drawer-list">
        <a href="${root}index.html" class="${slug === "index" ? "active" : ""}">
          <span class="num">HOME</span>
          <span>Overview &amp; Commercial Product Summary</span>
        </a>
        ${SB.CHAPTERS.map(c => `
          <a href="${root}chapters/${c.slug}.html" class="${c.slug === slug ? "active" : ""}">
            <span class="num">CH.${c.num}</span>
            <span>${c.title}<div class="sub">${c.desc}</div></span>
          </a>
        `).join("")}
        <div style="margin:14px 10px 6px;padding-top:12px;border-top:1px solid var(--border);font-family:var(--mono);font-size:11px;font-weight:700;color:var(--accent);letter-spacing:.04em;">AUTHOR PROFILES &amp; OTHER GUIDEBOOKS ↗</div>
        <a href="https://yjqkrtk-ux.github.io/" target="_blank" rel="noopener">
          <span class="num">CV</span>
          <span>Executive Web Resume<div class="sub">yjqkrtk-ux.github.io · Print-ready CV</div></span>
        </a>
        <a href="https://www.linkedin.com/in/yongjoon-song-52b03a208/" target="_blank" rel="noopener">
          <span class="num">IN</span>
          <span>LinkedIn Profile<div class="sub">linkedin.com/in/yongjoon-song-52b03a208</div></span>
        </a>
        <a href="https://yjqkrtk-ux.github.io/aicamera/" target="_blank" rel="noopener">
          <span class="num">LSP</span>
          <span>AICAMERA (Edge LSP) Guidebook<div class="sub">Sony IMX500 + Hailo-8 Split Inference &amp; Comp-LSP</div></span>
        </a>
        <a href="https://yjqkrtk-ux.github.io/papers/" target="_blank" rel="noopener">
          <span class="num">PAP</span>
          <span>Academic Paper Reader Hub<div class="sub">ICASSP · CVPR · TIP Interactive Manuscripts</div></span>
        </a>
        <a href="https://yjqkrtk-ux.github.io/gradworks/" target="_blank" rel="noopener">
          <span class="num">PHD</span>
          <span>KAIST Ph.D. Research Guidebook<div class="sub">DQNAlign · 3D WPT · ReverseFactory · Archive</div></span>
        </a>
      </nav>
    `;
    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    const close = () => document.body.classList.remove("drawer-open");
    document.getElementById("sb-open-drawer").addEventListener("click", () => document.body.classList.add("drawer-open"));
    document.getElementById("sb-close-drawer").addEventListener("click", close);
    backdrop.addEventListener("click", close);
    window.addEventListener("keydown", e => { if (e.key === "Escape") close(); });

    const langBtn = document.getElementById("sb-lang-btn");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        try {
          localStorage.setItem("sb-lang", DOC_LANG === "en" ? "ko" : "en");
          sessionStorage.setItem("sb-scroll-y", String(window.scrollY || 0));
        } catch (e) {}
        location.href = otherLangHref();
      });
    }

    document.getElementById("sb-theme").addEventListener("click", () => {
      const next = SB.isDark() ? "light" : "dark";
      try { localStorage.setItem(THEME_KEY, next); } catch {}
      applyTheme(next);
    });

    const prog = document.getElementById("sb-progress");
    const onScroll = () => {
      const h = document.documentElement;
      const max = Math.max(1, h.scrollHeight - h.clientHeight);
      prog.style.width = Math.min(100, (h.scrollTop / max) * 100).toFixed(1) + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ---------- Mount Right-hand TOC + Section Numbering ----------
  function mountToc() {
    document.querySelectorAll("main.chapter").forEach(main => {
      if (main.dataset.tocMounted) return;
      main.dataset.tocMounted = "1";
      const pageWrap = main.closest("[data-slug]");
      const slugPrefix = pageWrap ? pageWrap.dataset.slug + "-" : "";
      let layout = main.closest(".sb-layout");
      if (!layout) {
        layout = document.createElement("div");
        layout.className = "sb-layout";
        main.parentNode.insertBefore(layout, main);
        layout.appendChild(main);
      }
      const sections = Array.from(main.querySelectorAll(":scope > section"));
      if (!sections.length) return;

      const toc = document.createElement("aside");
      toc.className = "sb-toc";
      toc.innerHTML = `<h4>On this page</h4>`;
      const links = [];

      sections.forEach((sec, idx) => {
        const h2 = sec.querySelector("h2");
        if (!h2) return;
        if (!sec.id) sec.id = "sec-" + slugPrefix + (idx + 1);
        const rawTitle = h2.textContent.replace(/^\s*\d+(\.\d+)?\s*/, "").trim();
        if (!h2.querySelector(".h-num") && !sec.classList.contains("keypoints")) {
          const num = String(idx + 1).padStart(2, "0");
          h2.innerHTML = `<span class="h-num">${num}</span><span>${h2.innerHTML}</span>`;
        }
        const a = document.createElement("a");
        a.href = "#" + sec.id;
        a.textContent = rawTitle;
        toc.appendChild(a);
        links.push({ sec, a });
      });
      layout.appendChild(toc);

      const spy = () => {
        if (pageWrap && pageWrap.hidden) return;
        const y = window.scrollY + 110;
        let active = links[0];
        for (const item of links) {
          if (item.sec.offsetTop <= y) active = item;
        }
        links.forEach(item => item.a.classList.toggle("on", item === active));
      };
      window.addEventListener("scroll", spy, { passive: true });
      spy();
    });
  }

  // ---------- Mount Prev / Next Pager ----------
  function mountPager() {
    document.querySelectorAll("main.chapter").forEach(main => {
      if (main.dataset.pagerMounted) return;
      main.dataset.pagerMounted = "1";
      const pageWrap = main.closest("[data-slug]");
      const slug = (pageWrap && pageWrap.dataset.slug) || currentSlug();
      const idx = SB.CHAPTERS.findIndex(c => c.slug === slug);
      if (idx < 0) return;
      const prev = SB.CHAPTERS[idx - 1];
      const next = SB.CHAPTERS[idx + 1];
      const nav = document.createElement("nav");
      nav.className = "sb-pager";
      nav.innerHTML = `
        ${prev ? `<a class="prev" href="${prev.slug}.html"><span class="dir">← Previous Chapter · CH.${prev.num}</span><span class="t">${prev.title}</span></a>` : `<a class="prev" href="../index.html"><span class="dir">← HOME</span><span class="t">Overview &amp; Commercial Product Summary</span></a>`}
        ${next ? `<a class="next" href="${next.slug}.html"><span class="dir">Next Chapter · CH.${next.num} →</span><span class="t">${next.title}</span></a>` : `<a class="next" href="../index.html"><span class="dir">Completed 🎉</span><span class="t">Back to Guidebook Home</span></a>`}
      `;
      main.appendChild(nav);

      const foot = document.createElement("footer");
      foot.className = "sb-foot";
      foot.innerHTML = `Samsung Electronics · S.LSI Sensor Business Team — 200MP ISOCELL &amp; E2E AI Remosaic Project Guidebook · Yongjoon Song, Ph.D. · Build 2026-11-30 (<code>41354a2</code>)`;
      main.appendChild(foot);
    });
  }

  // ---------- Collapsible Details ----------
  function mountDetails() {
    document.querySelectorAll(".detail").forEach(box => {
      if (box.querySelector(".detail-toggle")) return;
      const title = box.dataset.title || box.querySelector(".detail-title")?.textContent || "Expand Technical Details";
      const tEl = box.querySelector(".detail-title");
      if (tEl) tEl.remove();
      const body = document.createElement("div");
      body.className = "detail-body";
      while (box.firstChild) body.appendChild(box.firstChild);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "detail-toggle";
      btn.textContent = title;
      btn.addEventListener("click", () => box.classList.toggle("open"));
      box.appendChild(btn);
      box.appendChild(body);
    });
  }

  // ---------- KaTeX Auto-render ----------
  function mountKaTeX() {
    const render = () => {
      if (window.renderMathInElement) {
        window.renderMathInElement(document.body, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "\\[", right: "\\]", display: true },
            { left: "\\(", right: "\\)", display: false },
            { left: "$", right: "$", display: false },
          ],
          ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "option", "svg", "text", "g"],
          throwOnError: false,
        });
      }
    };
    if (window.renderMathInElement) render();
    else window.addEventListener("load", render);
  }

  // ---------- Full-Book Instant Search ----------
  function mountSearch() {
    const input = document.getElementById("book-search-input");
    const box = document.getElementById("book-search-results");
    if (!input || !box) return;
    const root = rootPrefix();

    function itemHref(it) {
      const base = root + "chapters/" + it.slug + ".html";
      return it.hash ? base + "#" + it.hash : base;
    }

    let activeIdx = 0;
    let currentHits = [];

    function render(q) {
      const query = q.trim().toLowerCase();
      if (!query) { box.hidden = true; box.innerHTML = ""; currentHits = []; return; }
      const tokens = query.split(/\s+/).filter(Boolean);
      const scored = [];
      for (const it of PREBUILT_SEARCH) {
        const titleL = (it.title || "").toLowerCase();
        const kwL = (it.keywords || "").toLowerCase();
        let score = 0;
        let ok = true;
        for (const tk of tokens) {
          if (titleL.includes(tk)) score += titleL.startsWith(tk) ? 12 : 7;
          else if (kwL.includes(tk)) score += 3;
          else { ok = false; break; }
        }
        if (ok && score > 0) scored.push({ it, score });
      }
      scored.sort((a, b) => b.score - a.score);
      currentHits = scored.slice(0, 10).map(s => s.it);
      activeIdx = 0;

      if (!currentHits.length) {
        box.innerHTML = `<div class="sr-empty">No results for "${q}"</div>`;
        box.hidden = false;
        return;
      }
      box.innerHTML = currentHits.map((it, idx) => {
        const tc = (it.type === "Concept") ? "gl" : "";
        return `<a href="${itemHref(it)}" class="${idx === 0 ? "on" : ""}" data-idx="${idx}">
          <div class="sr-head"><span class="sr-type ${tc}">${it.type}</span><span>${it.title}</span></div>
          <div class="sr-sub">CH.${it.num} ${it.chTitle}</div>
        </a>`;
      }).join("");
      box.hidden = false;
    }

    input.addEventListener("input", () => render(input.value));
    input.addEventListener("focus", () => { if (input.value.trim()) render(input.value); });
    input.addEventListener("keydown", e => {
      if (box.hidden || !currentHits.length) return;
      const links = box.querySelectorAll("a");
      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % currentHits.length;
        links.forEach((a, i) => a.classList.toggle("on", i === activeIdx));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + currentHits.length) % currentHits.length;
        links.forEach((a, i) => a.classList.toggle("on", i === activeIdx));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (links[activeIdx]) links[activeIdx].click();
      } else if (e.key === "Escape") {
        box.hidden = true;
      }
    });
    document.addEventListener("click", e => {
      if (!e.target.closest("#book-search")) box.hidden = true;
    });
  }

  function boot() {
    mountTopbar();
    mountSearch();
    mountToc();
    mountDetails();
    mountPager();
    mountKaTeX();

    try {
      const sy = sessionStorage.getItem("sb-scroll-y");
      if (sy !== null) {
        sessionStorage.removeItem("sb-scroll-y");
        window.scrollTo(0, parseInt(sy, 10) || 0);
      }
    } catch (e) {}
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
