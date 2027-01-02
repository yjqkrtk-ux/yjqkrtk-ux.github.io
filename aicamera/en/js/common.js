/* ==========================================================================
   AICAMERA Guidebook Common Runtime — Global Object SB (SensorBook compatible)
   - Auto-mounts topbar, chapter drawer, live search, right-hand TOC, pager & theme
   - Simulator helpers: canvas, chart, range, seg, stat, loop, three.js scene
   ========================================================================== */
(function () {
  "use strict";

  const DOC_LANG = document.documentElement.lang === "en" ? "en" : "ko";
  const IS_PAPER_PATH = /\/papers\/(?:[a-z0-9_-]+\.html)?$/i.test(location.pathname);
  const PAPER_TO_CHAPTER = { lsp: "lsp", ucfa: "ucfa", comp_lsp: "comp_lsp", halide_sw_isp: "halide_sw_isp", learned_hybrid_isp: "learned_hybrid_isp", burst_mobile_isp: "burst_mobile_isp" };
  function getPrefLang() {
    try {
      const s = localStorage.getItem("sb-lang");
      if (s === "ko" || s === "en") return s;
    } catch (e) {}
    return DOC_LANG;
  }
  function otherLangHref() {
    if (IS_PAPER_PATH) {
      const curPaper = document.body ? (document.body.dataset.paper || "") : "";
      const slug = PAPER_TO_CHAPTER[curPaper];
      const nextLang = getPrefLang() === "en" ? "ko" : "en";
      const base = nextLang === "en" ? "../en/" : "../";
      return slug ? `${base}chapters/${slug}.html` : `${base}index.html`;
    }
    const fromChapter = document.body
      ? (document.body.getAttribute("data-root") || "") === "../"
      : /\/chapters\/[a-z0-9_-]+\.html$/i.test(location.pathname);
    const p = location.pathname;
    const m = p.match(/\/chapters\/([a-z0-9_-]+)\.html$/i);
    const slug = m ? m[1] : "index";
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
    if (!IS_PAPER_PATH && ((savedLang === "en" && DOC_LANG === "ko") || (savedLang === "ko" && DOC_LANG === "en"))) {
      location.replace(otherLangHref());
    }
  } catch (e) {}

  const CHAPTERS = [
  {
    "slug": "overview",
    "num": "01",
    "sub": "Intro",
    "short": "Overview",
    "stream": "intro",
    "title": "Heterogeneous Edge Camera & Dual-Stream Architecture",
    "desc": "MIPI CSI-2 serialization bottleneck (52.91→2.90 ms), IMX500/Hailo-8/RPi 5 topology, and 2-stream × 3-paper portfolio overview.",
    "tags": [
      "System",
      "Dual-Stream"
    ]
  },
  {
    "slug": "lsp",
    "num": "02",
    "sub": "I-1",
    "short": "Split-LSP",
    "stream": "lsp",
    "report": "Report I",
    "paper_file": "lsp.html",
    "title": "Split-LSP — Asymmetric Sensor–AP Split Inference",
    "desc": "IMX500 Stage A (64 KB FP32) and Hailo-8 Stage B (1.00 ms) split encoder, 30.0 FPS live preview, and ZSL generative capture.",
    "tags": [
      "Split-Inference",
      "HW-Measured"
    ]
  },
  {
    "slug": "ucfa",
    "num": "03",
    "sub": "I-2",
    "short": "Universal-CFA",
    "stream": "lsp",
    "report": "Report II",
    "paper_file": "universal_cfa.html",
    "title": "Universal-CFA LSP — 16-Ch Phase-Aware In-Sensor Compression",
    "desc": "Unifies Bayer (1×1), Tetracell (2×2), and Hexadecacell (4×4) into one 64.0 KB INT8 stream with 100% z-only decoding (BJDD 29.03/28.57/27.29 dB).",
    "tags": [
      "Sensor-CFA",
      "16Ch-INT8"
    ]
  },
  {
    "slug": "comp_lsp",
    "num": "04",
    "sub": "I-3",
    "short": "Comp-LSP",
    "stream": "lsp",
    "report": "Report III",
    "paper_file": "comp_lsp.html",
    "title": "White-Box Comp-LSP — Analytical 16-Ch Latent ISP",
    "desc": "1st-order Jet decomposition (1:4:1 quadrature & 3×3 secant Jacobians) plus Pure 1-Step Zero-Encode FluxSR on 0-Net z₄ (27.79 dB, 10/10 wins).",
    "tags": [
      "White-Box-ISP",
      "16Ch-Jet"
    ]
  },
  {
    "slug": "halide_sw_isp",
    "num": "05",
    "sub": "II-1",
    "short": "Compiled SW ISP",
    "stream": "e2e_isp",
    "report": "Report IV",
    "paper_file": "halide_sw_isp.html",
    "title": "Compiled SW ISP — 4-Tier Halide/Vulkan Lifting & Dual-NPU",
    "desc": "10-stage C99 OpenISP, Verified Lifting (149.80 dB), 4-Tier Halide/Vulkan fusion (128.78 ms · 13.8× DRAM↓), and Dual-NPU bilateral grids.",
    "tags": [
      "Compiler",
      "Halide"
    ]
  },
  {
    "slug": "learned_hybrid_isp",
    "num": "06",
    "sub": "II-2",
    "short": "Hybrid Learned ISP",
    "stream": "e2e_isp",
    "report": "Report V",
    "paper_file": "learned_hybrid_isp.html",
    "title": "Hybrid Learned ISP — White-Box Priors + Micro-CNN & Latent Refiners",
    "desc": "Reproducing arXiv:2611.05008 with white-box priors: DualPath LKS-HDRNet (41.67 dB, 8/8 wins) and sub-2 ms FLUX.1/TAEF1 latent refiners (28.50 / 27.68 dB).",
    "tags": [
      "Hybrid",
      "Micro-ISP"
    ]
  },
  {
    "slug": "burst_mobile_isp",
    "num": "07",
    "sub": "II-3",
    "short": "Mobile E2E Burst ISP",
    "stream": "e2e_isp",
    "report": "Report VI",
    "paper_file": "burst_mobile_isp.html",
    "title": "Mobile E2E Burst ISP — Multi-Frame 4×4 Remosaic & Arbitrary-Scale SR",
    "desc": "One canonical 200-ep (color_patch=0.25) BurstSR-Unified per scale, anti-desat 1/8 UV NR (cMax −65.1%, Sat 91.4%), RAW-56 EXIF NR · 1×1 EA.",
    "tags": [
      "On-Device",
      "BurstSR"
    ]
  },
  {
    "slug": "notes",
    "num": "08",
    "sub": "App",
    "short": "Glossary & Audit",
    "stream": "appendix",
    "title": "Glossary & Code-to-Docs Audit Notes",
    "desc": "Code-to-documentation consistency audit notes cross-checked against C/Python sources and JSON benchmarks, plus interactive glossary.",
    "tags": [
      "Audit",
      "Glossary"
    ]
  }
];
  const STREAMS = [
  {
    "key": "lsp",
    "id": "stream-lsp",
    "code": "STREAM I",
    "index": "1 / 2",
    "accent": "s1",
    "repo": "lsp/",
    "title": "Latent Signal Processing (LSP)",
    "subtitle": "Sensor–AP Split Compression · 16-Ch CFA Unification · White-Box Latent ISP",
    "count_label": "3 Sub-Chapters · Reports I–III",
    "short_title": "Stream I · LSP"
  },
  {
    "key": "e2e_isp",
    "id": "stream-e2e",
    "code": "STREAM II",
    "index": "2 / 2",
    "accent": "s2",
    "repo": "e2e_isp/",
    "title": "End-to-End Neural & Heterogeneous ISP",
    "subtitle": "4-Tier Halide/Vulkan SW ISP · White-Box+Micro-CNN Hybrid · Mobile Burst E2E ISP",
    "count_label": "3 Sub-Chapters · Reports IV–VI",
    "short_title": "Stream II · E2E ISP"
  }
];
  const PAPERS = [
  {
    "key": "hub",
    "num": "P0",
    "stream": "hub",
    "title": "Technical Reports Hub (6 Reports)",
    "file": "index.html",
    "keywords": "reports drafts portal hub two stream"
  },
  {
    "key": "lsp",
    "num": "R1",
    "stream": "lsp",
    "title": "Report I · Split-LSP",
    "file": "lsp.html",
    "keywords": "lsp split encoder stage a b controlnet taesd mipi"
  },
  {
    "key": "ucfa",
    "num": "R2",
    "stream": "lsp",
    "title": "Report II · Universal-CFA LSP",
    "file": "universal_cfa.html",
    "keywords": "universal cfa bayer tetracell hexadecacell remosaic flux taef1"
  },
  {
    "key": "comp_lsp",
    "num": "R3",
    "stream": "lsp",
    "title": "Report III · White-Box Comp-LSP",
    "file": "comp_lsp.html",
    "keywords": "comp lsp white box fluxsr halide quadrature jacobian jet 3a"
  },
  {
    "key": "halide_sw_isp",
    "num": "R4",
    "stream": "e2e_isp",
    "title": "Report IV · Compiled SW ISP",
    "file": "halide_sw_isp.html",
    "keywords": "halide vulkan openisp verified lifting dmabuf bilateral"
  },
  {
    "key": "learned_hybrid_isp",
    "num": "R5",
    "stream": "e2e_isp",
    "title": "Report V · Hybrid Learned ISP",
    "file": "learned_hybrid_isp.html",
    "keywords": "lksnet mobileie hdrnet hybrid learned isp latent refiner"
  },
  {
    "key": "burst_mobile_isp",
    "num": "R6",
    "stream": "e2e_isp",
    "title": "Report VI · Mobile E2E Burst ISP",
    "file": "burst_mobile_isp.html",
    "keywords": "burstsr hexadeca remosaic mfsr s24 hp2 raw56 s23u vosr2"
  }
];
  const PREBUILT_SEARCH = [{"type": "Section", "slug": "overview", "num": "01", "chTitle": "Heterogeneous Edge Camera & Dual-Stream Architecture", "title": "1.1 System Partitioning & Cross-Stack Principles (Problem · Method · Key Results)", "hash": "s-paradigm", "keywords": "Heterogeneous Edge Camera & Dual-Stream Architecture 1.1 System Partitioning & Cross-Stack Principles (Problem · Method · Key Results) s-paradigm"}, {"type": "Section", "slug": "overview", "num": "01", "chTitle": "Heterogeneous Edge Camera & Dual-Stream Architecture", "title": "1.2 Uncompressed Baseline vs. In-Sensor Split Latency Breakdown", "hash": "s-hardware", "keywords": "Heterogeneous Edge Camera & Dual-Stream Architecture 1.2 Uncompressed Baseline vs. In-Sensor Split Latency Breakdown s-hardware"}, {"type": "Section", "slug": "overview", "num": "01", "chTitle": "Heterogeneous Edge Camera & Dual-Stream Architecture", "title": "1.3 AICAMERA Two-Stream × Three-Paper Research Portfolio", "hash": "s-projects", "keywords": "Heterogeneous Edge Camera & Dual-Stream Architecture 1.3 AICAMERA Two-Stream × Three-Paper Research Portfolio s-projects"}, {"type": "Section", "slug": "lsp", "num": "02", "chTitle": "Split-LSP — Asymmetric Sensor–AP Split Inference", "title": "2.1 Core Architecture & Design Principles (Problem · Method · Results)", "hash": "lsp-arch", "keywords": "Split-LSP — Asymmetric Sensor–AP Split Inference 2.1 Core Architecture & Design Principles (Problem · Method · Results) lsp-arch"}, {"type": "Section", "slug": "lsp", "num": "02", "chTitle": "Split-LSP — Asymmetric Sensor–AP Split Inference", "title": "2.2 Key Figures Visual Spotlight", "hash": "lsp-figures", "keywords": "Split-LSP — Asymmetric Sensor–AP Split Inference 2.2 Key Figures Visual Spotlight lsp-figures"}, {"type": "Section", "slug": "lsp", "num": "02", "chTitle": "Split-LSP — Asymmetric Sensor–AP Split Inference", "title": "2.3 Hardware-Verified Headline Benchmarks", "hash": "lsp-bench", "keywords": "Split-LSP — Asymmetric Sensor–AP Split Inference 2.3 Hardware-Verified Headline Benchmarks lsp-bench"}, {"type": "Section", "slug": "ucfa", "num": "03", "chTitle": "Universal-CFA LSP — 16-Ch Phase-Aware In-Sensor Compression", "title": "3.1 Core Architecture & Phase-Preserving Principles", "hash": "ucfa-intro", "keywords": "Universal-CFA LSP — 16-Ch Phase-Aware In-Sensor Compression 3.1 Core Architecture & Phase-Preserving Principles ucfa-intro"}, {"type": "Section", "slug": "ucfa", "num": "03", "chTitle": "Universal-CFA LSP — 16-Ch Phase-Aware In-Sensor Compression", "title": "3.2 Key Figures Visual Spotlight", "hash": "ucfa-arch", "keywords": "Universal-CFA LSP — 16-Ch Phase-Aware In-Sensor Compression 3.2 Key Figures Visual Spotlight ucfa-arch"}, {"type": "Section", "slug": "ucfa", "num": "03", "chTitle": "Universal-CFA LSP — 16-Ch Phase-Aware In-Sensor Compression", "title": "3.3 Multi-CFA INT8 Headline Benchmarks", "hash": "ucfa-bench", "keywords": "Universal-CFA LSP — 16-Ch Phase-Aware In-Sensor Compression 3.3 Multi-CFA INT8 Headline Benchmarks ucfa-bench"}, {"type": "Section", "slug": "comp_lsp", "num": "04", "chTitle": "White-Box Comp-LSP — Analytical 16-Ch Latent ISP", "title": "4.1 Core Architecture & 1st-Order Jet Principles", "hash": "clsp-intuition", "keywords": "White-Box Comp-LSP — Analytical 16-Ch Latent ISP 4.1 Core Architecture & 1st-Order Jet Principles clsp-intuition"}, {"type": "Section", "slug": "comp_lsp", "num": "04", "chTitle": "White-Box Comp-LSP — Analytical 16-Ch Latent ISP", "title": "4.2 Key Figures Visual Spotlight", "hash": "clsp-math", "keywords": "White-Box Comp-LSP — Analytical 16-Ch Latent ISP 4.2 Key Figures Visual Spotlight clsp-math"}, {"type": "Section", "slug": "comp_lsp", "num": "04", "chTitle": "White-Box Comp-LSP — Analytical 16-Ch Latent ISP", "title": "4.3 Headline Verified Benchmarks", "hash": "clsp-bench", "keywords": "White-Box Comp-LSP — Analytical 16-Ch Latent ISP 4.3 Headline Verified Benchmarks clsp-bench"}, {"type": "Section", "slug": "halide_sw_isp", "num": "05", "chTitle": "Compiled SW ISP — 4-Tier Halide/Vulkan Lifting & Dual-NPU", "title": "5.1 Architecture & Optimization Principles (Problem · Method · Key Results)", "hash": "isp-pipe", "keywords": "Compiled SW ISP — 4-Tier Halide/Vulkan Lifting & Dual-NPU 5.1 Architecture & Optimization Principles (Problem · Method · Key Results) isp-pipe"}, {"type": "Section", "slug": "halide_sw_isp", "num": "05", "chTitle": "Compiled SW ISP — 4-Tier Halide/Vulkan Lifting & Dual-NPU", "title": "5.2 OpenISP 10-Stage Domain Pipeline", "hash": "isp-diagram", "keywords": "Compiled SW ISP — 4-Tier Halide/Vulkan Lifting & Dual-NPU 5.2 OpenISP 10-Stage Domain Pipeline isp-diagram"}, {"type": "Section", "slug": "halide_sw_isp", "num": "05", "chTitle": "Compiled SW ISP — 4-Tier Halide/Vulkan Lifting & Dual-NPU", "title": "5.3 12.3MP 4-Tier Execution Benchmarks (Verified)", "hash": "isp-tiers", "keywords": "Compiled SW ISP — 4-Tier Halide/Vulkan Lifting & Dual-NPU 5.3 12.3MP 4-Tier Execution Benchmarks (Verified) isp-tiers"}, {"type": "Section", "slug": "learned_hybrid_isp", "num": "06", "chTitle": "Hybrid Learned ISP — White-Box Priors + Micro-CNN & Latent Refiners", "title": "6.1 Core Thesis & Hybrid Principles (Problem · Method · Key Results)", "hash": "hyb-overview", "keywords": "Hybrid Learned ISP — White-Box Priors + Micro-CNN & Latent Refiners 6.1 Core Thesis & Hybrid Principles (Problem · Method · Key Results) hyb-overview"}, {"type": "Section", "slug": "learned_hybrid_isp", "num": "06", "chTitle": "Hybrid Learned ISP — White-Box Priors + Micro-CNN & Latent Refiners", "title": "6.2 Track 1: Zero-Shot Cross-Camera Pixel Benchmark (512²)", "hash": "hyb-pixel", "keywords": "Hybrid Learned ISP — White-Box Priors + Micro-CNN & Latent Refiners 6.2 Track 1: Zero-Shot Cross-Camera Pixel Benchmark (512²) hyb-pixel"}, {"type": "Section", "slug": "learned_hybrid_isp", "num": "06", "chTitle": "Hybrid Learned ISP — White-Box Priors + Micro-CNN & Latent Refiners", "title": "6.3 Track 2: 16-Channel Comp-LSP Latent Refiners (10 Unseen Cameras)", "hash": "hyb-latent", "keywords": "Hybrid Learned ISP — White-Box Priors + Micro-CNN & Latent Refiners 6.3 Track 2: 16-Channel Comp-LSP Latent Refiners (10 Unseen Cameras) hyb-latent"}, {"type": "Section", "slug": "burst_mobile_isp", "num": "07", "chTitle": "Mobile E2E Burst ISP — Multi-Frame 4×4 Remosaic & Arbitrary-Scale SR", "title": "7.1 Architecture & Canonical Strategy (Problem · Method · Key Results)", "hash": "bm-arch", "keywords": "Mobile E2E Burst ISP — Multi-Frame 4×4 Remosaic & Arbitrary-Scale SR 7.1 Architecture & Canonical Strategy (Problem · Method · Key Results) bm-arch"}, {"type": "Section", "slug": "burst_mobile_isp", "num": "07", "chTitle": "Mobile E2E Burst ISP — Multi-Frame 4×4 Remosaic & Arbitrary-Scale SR", "title": "7.2 Canonical Figure Suite (Fig. 1–7 · SPA Phase ON · Exact N)", "hash": "bm-figs", "keywords": "Mobile E2E Burst ISP — Multi-Frame 4×4 Remosaic & Arbitrary-Scale SR 7.2 Canonical Figure Suite (Fig. 1–7 · SPA Phase ON · Exact N) bm-figs"}, {"type": "Section", "slug": "burst_mobile_isp", "num": "07", "chTitle": "Mobile E2E Burst ISP — Multi-Frame 4×4 Remosaic & Arbitrary-Scale SR", "title": "7.3 Canonical 200-ep Quantitative Summary (Weak SPA · Zero Motion · Exact N)", "hash": "bm-tables", "keywords": "Mobile E2E Burst ISP — Multi-Frame 4×4 Remosaic & Arbitrary-Scale SR 7.3 Canonical 200-ep Quantitative Summary (Weak SPA · Zero Motion · Exact N) bm-tables"}, {"type": "Section", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "7.1 Code ↔ Documentation Consistency Audit Log (34 Items)", "hash": "notes-audit", "keywords": "Glossary & Code-to-Docs Audit Notes 7.1 Code ↔ Documentation Consistency Audit Log (34 Items) notes-audit"}, {"type": "Section", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "7.2 AICAMERA Core Technical Glossary (Interactive Dictionary)", "hash": "glossary-sec", "keywords": "Glossary & Code-to-Docs Audit Notes 7.2 AICAMERA Core Technical Glossary (Interactive Dictionary) glossary-sec"}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Latent Signal Processing (LSP)", "hash": "glossary-sec", "keywords": "Latent Signal Processing Split Sensor-Host Latent Architecture LSP An edge camera architecture that asymmetrically splits the encoder across the in-sensor NPU (Stage A) and host NPU (Stage B) instead of transmitting uncompressed pixels (RAW/RGB), cutting MIPI bus payload by up to 48× and mapping directly into the standard diffusion latent space (ẑ)."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Stage A Compressor (Stage A)", "hash": "glossary-sec", "keywords": "Stage A Compressor In-Sensor Strided CNN Encoder Stage A An ultra-compact strided convolutional neural network running as .rpk firmware on the Sony IMX500 in-sensor NPU (5,924 Conv2d weights [9.59K exported graph params] and 0.122 GMACs for SA8). Compresses a 512×512×3 input into a 64 KB metadata tensor r."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Stage B Latent Translator (Stage B)", "hash": "glossary-sec", "keywords": "Stage B Latent Translator Host NPU ResBlock Translator Stage B A ResBlock translation network on the host NPU mapping the compressed sensor tensor r onto a standardized latent manifold ẑ. In LSP (SA8), Hailo-8 (.hef; 595,524 params, 2.43 GMACs, 0.97 ms) maps to the 64×64×4 SD VAE space; in 16-Ch Single-Stream SE-Universal-CFA, the sensor-invariant unified translator (T_B: 16→16, 1.36M params, cos=0.8767–0.9122) aligns r onto FLUX.1 / TAEF1."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Universal Latent Hub (Latent Hub)", "hash": "glossary-sec", "keywords": "Universal Latent Hub Cross-Decoder Shared Latent Manifold Latent Hub By aligning Stage B output with the public Stable Diffusion VAE latent manifold (scale 0.18215), both the lightweight edge preview decoder (TAESD_ft) and workstation generative diffusion models (U-Net / SD VAE) consume the exact same latent tensor without retraining."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Zero-Shutter-Lag Generative Capture (ZSL)", "hash": "glossary-sec", "keywords": "Zero-Shutter-Lag Generative Capture Latent-Resident Instant Capture ZSL A capture mechanism that directly reuses the latent tensor ẑ and preview Canny edges already resident in host memory during live viewfinder streaming to synthesize generative images with zero sensor re-exposure, zero RAW retransmission, and zero edge encoder re-execution."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "MIPI CSI-2 (CSI-2)", "hash": "glossary-sec", "keywords": "MIPI CSI-2 Camera Serial Interface 2 CSI-2 The high-speed differential serial interface connecting the camera sensor to the application processor (SoC). During high-resolution uncompressed frame streaming, DMA serialization and memory contention make it the primary bottleneck of edge pipelines."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Sony IMX500 (IMX500)", "hash": "glossary-sec", "keywords": "Sony IMX500 Sony IMX500 Intelligent Vision Sensor IMX500 An intelligent vision sensor stacking an on-chip ISP, dedicated NPU, and 8.00 MB on-chip SRAM (2.37–3.24 MB [<41%] for LSP Stage A; 0.84–4.65 MB [11%–59%] for Universal CFA) beneath a 12.3 MP pixel die. Executes quantized .rpk models directly inside the sensor and emits output tensors over MIPI metadata."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Hailo-8 (Hailo-8)", "hash": "glossary-sec", "keywords": "Hailo-8 Hailo-8 Edge AI Accelerator Hailo-8 A 26 TOPS dataflow edge NPU attached to the Raspberry Pi 5 PCIe interface. Executes Stage B (0.97 ms), TAESD_ft (16.44 ms), Bilateral Grid, and portrait segmentation models compiled into .hef binaries."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "TAESD (TAESD_ft)", "hash": "glossary-sec", "keywords": "TAESD Tiny AutoEncoder for Stable Diffusion TAESD_ft A lightweight real-time decoder for Stable Diffusion latent tensors. Fine-tuned on the Stage B output distribution and compiled to a Hailo-8 .hef binary running in 16.44 ms (saturating the 30 FPS camera ceiling)."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "ControlNet (ControlNet)", "hash": "glossary-sec", "keywords": "ControlNet Spatial Conditioning Network for Diffusion ControlNet An auxiliary neural network that injects spatial structural conditions (such as Canny edge maps) into a pretrained diffusion model. In ZSL capture, Canny(70, 160) edges extracted from the live preview preserve scene geometry."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Straight-Through Estimator (STE)", "hash": "glossary-sec", "keywords": "Straight-Through Estimator Gradient Approximation for Quantization STE A quantization-aware training (QAT) technique that approximates the backward gradient of the non-differentiable rounding operation as an identity function (∂x_q/∂x ≈ 1), enabling end-to-end weight optimization."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Defective Pixel Correction (DPC)", "hash": "glossary-sec", "keywords": "Defective Pixel Correction OpenISP Stage 1 Hot/Dead Pixel Filter DPC OpenISP Stage 1. Replaces hot or dead pixels that deviate beyond threshold T from the min/max range of their 8 same-color 3×3 neighbors (±2 px stride) with the average of the two median values."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Black Level Compensation (BLC)", "hash": "glossary-sec", "keywords": "Black Level Compensation OpenISP Stage 2 Pedestal Subtraction BLC OpenISP Stage 2 and Comp-LSP Class I operator. Subtracts the sensor ADC pedestal (default 64 DN in 10-bit) added to prevent dark-current negative noise clipping and normalizes pixel values to the linear [0, 1] floating-point range."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Lens Shading Correction (LSC)", "hash": "glossary-sec", "keywords": "Lens Shading Correction OpenISP Stage 3 Radial Vignetting Gain LSC OpenISP Stage 3. Compensates for natural cos⁴θ optical vignetting and microlens CRA falloff as a function of squared radius (r²) from the optical center using the radial polynomial gain 1 + a₁r² + a₂r⁴."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Anti-Noise Filter (ANF)", "hash": "glossary-sec", "keywords": "Anti-Noise Filter OpenISP Stage 4 Bayer Bilateral Filter ANF OpenISP Stage 4. An edge-preserving bilateral filter in the Bayer domain that weights 3×3 same-color neighbors (±2 px) by both spatial distance (σ_s) and intensity difference (σ_r)."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Auto White Balance (AWB)", "hash": "glossary-sec", "keywords": "Auto White Balance OpenISP Stage 5 & 3A Chromatic Adaptation AWB OpenISP Stage 5, 3A loop, and Comp-LSP Class I operator. Multiplies R, G, and B channels by diagonal gains (g_R, g_G, g_B) to remove illuminant color casts so neutral achromatic surfaces satisfy R = G = B."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Demosaicing (Demosaic)", "hash": "glossary-sec", "keywords": "Demosaicing OpenISP Stage 6 Bayer-to-RGB Interpolation Demosaic OpenISP Stage 6. Reconstructs full 3-channel (R, G, B) values at every pixel by interpolating neighboring samples from a single-channel Bayer mosaic (RGGB)."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Color Correction Matrix (CCM)", "hash": "glossary-sec", "keywords": "Color Correction Matrix OpenISP Stage 7 Linear Spectral Transform CCM OpenISP Stage 7 and Comp-LSP Class I operator. A 3×3 linear transformation matrix multiplied with white-balanced RGB vectors to compensate for sensor spectral sensitivity differences and crosstalk relative to standard sRGB."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Gamma Correction (Gamma)", "hash": "glossary-sec", "keywords": "Gamma Correction OpenISP Stage 8 Non-Linear Tone Mapping Gamma OpenISP Stage 8 and Comp-LSP Class II nonlinear operator. Applies a power-law tone curve (x^(1/γ), default γ=2.2) to linear RGB signals to allocate perceptual quantization levels for dark tones."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Color Space Conversion (CSC)", "hash": "glossary-sec", "keywords": "Color Space Conversion OpenISP Stage 9 RGB-to-YUV420 Transform CSC OpenISP Stage 9. Separates gamma-encoded RGB into luma (Y) and chroma (Cb, Cr) planes with 2×2 average chroma subsampling to produce BT.601 studio-range planar YUV420 uint8 output."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Edge Enhancement (EEH)", "hash": "glossary-sec", "keywords": "Edge Enhancement OpenISP Stage 10 Luma Unsharp Mask EEH OpenISP Stage 10 and Comp-LSP Class III spatial kernel. Extracts high-frequency edge detail, applies coring/clipping, and adds it back scaled by sharpening gain k."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "3A Control Loop (3A)", "hash": "glossary-sec", "keywords": "3A Control Loop Auto Exposure / Auto White Balance / Auto Focus 3A Closed-loop feedback controller that updates exposure (AE), white balance (AWB), and CCT-interpolated CCM every frame using exponential moving averages (EMA) over subsampled pixel statistics."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Exponential Moving Average (EMA)", "hash": "glossary-sec", "keywords": "Exponential Moving Average Temporal Smoothing Filter EMA A first-order temporal filter (x_t = α·x̂ + (1-α)·x_{t-1}) that blends current measurements with previous state to suppress frame-to-frame gain hunting or viewport jitter."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Halide DSL (Halide)", "hash": "glossary-sec", "keywords": "Halide DSL Decoupled Algorithm & Schedule Compiler Halide A domain-specific language and compiler for image processing that separates 'what to compute' (Algorithm) from 'how to execute it' (Schedule: tiling, SIMD vectorization, parallelism, and kernel fusion)."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Verified Lifting (Lifting)", "hash": "glossary-sec", "keywords": "Verified Lifting Automated C99-to-Halide Transpilation & Parity Check Lifting A compilation workflow that parses legacy C99 image processing loops into stencil/pointwise intermediate representations (IR), emits optimized Halide code and schedules, and verifies numerical parity (149.80 dB PSNR / 0.000000 MAE across JIT tier0..tier2, >44.1 dB on AOT Stage 4 ANF, and 43.53 dB on 12MP full-chain captures)."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Kernel Fusion (Fusion)", "hash": "glossary-sec", "keywords": "Kernel Fusion Tile-Level Producer-Consumer Loop Fusion Fusion Instead of reading and writing full frames to DRAM between every ISP stage, connects producer and consumer stages at the tile level inside L2 cache/registers, cutting 12MP DRAM traffic by 13.8× (Tier 3)."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "DMA-BUF Zero-Copy (DMA-BUF)", "hash": "glossary-sec", "keywords": "DMA-BUF Zero-Copy Shared Physical Memory Buffer Mapping DMA-BUF Eliminates host-to-device staging copy overhead (60.16 ms) by mapping the exact same physical memory pages between the CPU and VideoCore VII GPU (Vulkan) via Linux kernel DMA-BUF handles (Tier 4)."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Bilateral Grid (HDRnet Grid)", "hash": "glossary-sec", "keywords": "Bilateral Grid 3D Spatial-Luma Affine Tone Mapping Grid HDRnet Grid Infers 3D affine color transformation coefficients over a coarse (x, y) × luma grid from a low-resolution input and applies trilinear slicing with a full-resolution guide map for real-time edge-preserving local tone mapping."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "ZAP Tracker (ZAP)", "hash": "glossary-sec", "keywords": "ZAP Tracker Zero-Jitter Auto-Framing & Pan Tracker ZAP Touch-to-track auto-framing engine that combines IMX500 in-sensor face detection (SSD/BlazeFace) with CPU fallback and EMA smoothing (α=0.08) to smoothly pan and crop a 4:3 viewport."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Color Filter Array (CFA)", "hash": "glossary-sec", "keywords": "Color Filter Array Wavelength-Selective Pixel Mosaic Filter CFA A mosaic grid of wavelength-selective R, G, and B optical filters placed above silicon photodiodes so monochrome sensors can capture color information."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Bayer Pattern (Bayer)", "hash": "glossary-sec", "keywords": "Bayer Pattern 2×2 RGGB Color Filter Mosaic Bayer The standard 2×2 periodic color filter array consisting of 1 Red, 2 Green (Gr, Gb), and 1 Blue pixel per unit cell."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Tetracell (Tetracell)", "hash": "glossary-sec", "keywords": "Tetracell Quad-Bayer 4×4 Clustered CFA Tetracell A clustered CFA with a 4×4 fundamental period grouping 2×2 adjacent pixels under the same color filter. Sums 2×2 neighbors (binning) for high SNR in low light and reconstructs full resolution in bright light."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Hexadecacell (Hexadecacell)", "hash": "glossary-sec", "keywords": "Hexadecacell 16-Cell 8×8 Clustered CFA Hexadecacell An ultra-high-resolution (200 MP class) clustered color filter array grouping 4×4 (16) adjacent pixels per color with an 8×8 fundamental period."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Remosaicing (Remosaic)", "hash": "glossary-sec", "keywords": "Remosaicing Non-Bayer to Bayer Mosaic Conversion Remosaic A preprocessing stage that rearranges and interpolates clustered non-standard CFA outputs such as Tetracell (4×4) or Hexadecacell (8×8) into a standard 2×2 Bayer mosaic for legacy hardware ISPs."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "PixelUnshuffle (PixelUnshuffle)", "hash": "glossary-sec", "keywords": "PixelUnshuffle Lossless Space-to-Depth Phase Decomposition PixelUnshuffle A lossless spatial-to-channel rearrangement operation (H×W×1 → (H/r)×(W/r)×r²) that separates pixels of identical mosaic phase into dedicated channels while reducing spatial dimensions by factor r."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "PixelShuffle (PixelShuffle)", "hash": "glossary-sec", "keywords": "PixelShuffle Sub-Pixel Convolution Depth-to-Space Upsampling PixelShuffle An upsampling operation that rearranges multi-channel feature maps into a higher-resolution spatial grid (×r), used in DemosaicPixelShuffleDecoder of 16-Ch SE-Universal-CFA."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Peak Signal-to-Noise Ratio (PSNR)", "hash": "glossary-sec", "keywords": "Peak Signal-to-Noise Ratio Logarithmic Pixel Fidelity Metric PSNR An image fidelity metric expressing the mean squared error (MSE) between reference and reconstructed images on a logarithmic decibel (dB) scale. Higher values indicate lower pixel-wise numerical error."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Learned Perceptual Image Patch Similarity (LPIPS)", "hash": "glossary-sec", "keywords": "Learned Perceptual Image Patch Similarity Deep Feature Perceptual Distance LPIPS A perceptual metric that measures human visual similarity using intermediate feature distances in deep networks (such as VGG). Lower values (↓) indicate closer texture and structural fidelity."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Model Compression Toolkit (MCT)", "hash": "glossary-sec", "keywords": "Model Compression Toolkit Sony IMX500 INT8 PTQ Framework MCT Quantization framework that performs post-training INT8 quantization (PTQ) of Keras/PyTorch floating-point models using representative calibration frames (imx500_calib_frames) for Sony IMX500 NPU deployment."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Hailo Dataflow Compiler (Hailo DFC)", "hash": "glossary-sec", "keywords": "Hailo Dataflow Compiler ONNX-to-HEF Neural Compiler Toolchain Hailo DFC Toolchain that parses ONNX neural graphs (translate_onnx_model), performs INT8 optimization using real-distribution calibration tensors (.npy), and compiles them into Hailo-8 .hef binaries."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Model Context Protocol Server (MCP Server)", "hash": "glossary-sec", "keywords": "Model Context Protocol Server Deterministic Agent Tool Server MCP Server Deterministic agent tool server implemented in tools/aicamera_mcp_server.py. Safely exposes environment detection, remote benchmark execution, drift gating (diff_bench), training launch, and CSV loss parsing."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "IMX500 Neural Network Firmware Package (RPK)", "hash": "glossary-sec", "keywords": "IMX500 Neural Network Firmware Package On-Sensor NPU Binary Package RPK The final sensor NPU firmware (.rpk) packaged by Raspberry Pi 5 rpk_packager from imxconv-tf packerOut.zip output. Uploaded into IMX500 on-chip SRAM at camera startup."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Hailo Executable Format (HEF)", "hash": "glossary-sec", "keywords": "Hailo Executable Format Hailo-8 NPU Dataflow Binary HEF Dedicated binary format (.hef) produced by the Hailo Dataflow Compiler for the Hailo-8 NPU. Executes Stage B (0.97 ms) and TAESD_ft (16.44 ms) at high speed over PCIe."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "White-Box Computational LSP (Comp-LSP · Comp-LSP 2.0)", "hash": "glossary-sec", "keywords": "White-Box Computational LSP White-Box Latent ISP · Analytical Latent ISP Comp-LSP · Comp-LSP 2.0 An analytical latent-domain ISP architecture executing a 7-stage physical camera ISP directly on 16-channel latents (z₀ ∈ ℝ¹⁶) via Class I linear, Class II nonlinear (1:4:1 Simpson quadrature & 3×3 secant Jacobians), and Class III spatial kernel operators, plus Pure 1-Step Zero-Encode OpenDB FluxSR on white-box z₄ (27.79 dB, 0.8745 SSIM, 0.0987 LPIPS) without pixel decoding."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "1st-Order Jet Bundle (J¹ = DC ⊕ AC)", "hash": "glossary-sec", "keywords": "1st-Order Jet Bundle First-Order Jet Bundle · Jet Decomposition J¹ = DC ⊕ AC Geometric decomposition splitting a 16-channel latent vector z₀ into its 0th-order 8×8 patch mean color coordinates on the curved 3D manifold (S_DC³) and 1st-order 13D spatial edge/texture differentials (S_AC¹³)."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "1:4:1 Simpson Quadrature (1:4:1 Quadrature)", "hash": "glossary-sec", "keywords": "1:4:1 Simpson Quadrature 3-Point Gauss-Legendre Quadrature · Simpson Quadrature 1:4:1 Quadrature O(σ⁴) 3-point numerical integration evaluating f_ISP at symmetric nodes (c̄₀ − δ, c̄₀, c̄₀ + δ with δ = √1.5·σ_AC) with 1:4:1 weights, eliminating second-order Taylor-Jensen variance bias across concave gamma curves (+3.60 to +7.47 dB patch DC gain)."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Secant Jacobian (J_3×3)", "hash": "glossary-sec", "keywords": "Secant Jacobian 3×3 Secant Jacobian · Jacobian Translation J_3×3 The 3×3 state-dependent derivative matrix combining linear ISP gains/CCM with centered finite-difference gamma slopes (f_+ − f_-)/(2δ) to translate cross-channel color ratios and shadow contrast in the 13D AC edge subspace."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "144-D Kronecker Outer Product (z_AC ⊗ vec(J))", "hash": "glossary-sec", "keywords": "144-D Kronecker Outer Product Kronecker Outer Product · Entangled AC-Jacobian Product z_AC ⊗ vec(J) The 144-dimensional bilinear feature tensor formed by the outer product of AC latent features with the 9 flattened Jacobian entries vec(J_3×3 − I₃), projected back to 16 channels via a calibrated Frobenius linear map."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Class III Spatial Kernel (Latent NR · EEH · LTM)", "hash": "glossary-sec", "keywords": "Class III Spatial Kernel Latent Spatial Neighborhood Operator Latent NR · EEH · LTM Stage 5 latent operator family combining intra-cell 13D Legendre AC projectors with cross-cell 3×3 finite-difference stencils to execute bilateral noise reduction (NR), Laplacian edge enhancement (EEH), and local tone mapping (LTM) without pixel decoding."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "13D Orthonormal AC Projector (Legendre Projector P_AC)", "hash": "glossary-sec", "keywords": "13D Orthonormal AC Projector Orthonormal Legendre Subspace Projector Legendre Projector P_AC Biorthogonal projector (P_AC = I₁₆ − P_DC) onto the 13D spatial frequency subspace (S_AC¹³ = Π_x^(3) ⊕ Π_y^(3) ⊕ Π_curv^(7)), enabling selective control of directional gradients and Laplacian curvature while strictly preserving 8×8 patch mean color."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Zero-Encode OpenDB Flow Prior (Zero-Encode FluxSR)", "hash": "glossary-sec", "keywords": "Zero-Encode OpenDB Flow Prior Pure 1-Step Zero-Encode OpenDB FluxSR Zero-Encode FluxSR Stage 6 operator that feeds white-box Stage 4 0-Net latents z₄ directly into OpenDB FLUX.1-dev + FluxSR (FP8 DiT, τ_c=0.05 calibrated strictly on 8 held-out train DNGs, skipping 318.1 ms VAE IO) via ẑ = z₄ − τ_c·F_FluxSR(z₄, τ_c) with zero auxiliary networks, projections, or gates, winning 10/10 unseen cameras at 512² across PSNR, SSIM, and LPIPS (27.37 → 27.79 dB, 0.8745 SSIM, 0.0987 LPIPS, −10.8% vs. 0-Net)."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "16-Channel VAE (FLUX.1 · TAEF1)", "hash": "glossary-sec", "keywords": "16-Channel VAE 16-Channel Variational Autoencoder FLUX.1 · TAEF1 Modern generative latent interface compressing each 8×8×3 (192) pixel block into z ∈ ℝ¹⁶ (3D DC color S_DC³ ⊕ 13D AC edge/texture S_AC¹³), serving as the shared target manifold for SE-Universal-CFA and Comp-LSP 2.0."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Differentiable Inverse 3A (Latent Inverse 3A)", "hash": "glossary-sec", "keywords": "Differentiable Inverse 3A Latent-Domain Auto-Tuning Optimization Latent Inverse 3A Backpropagates target appearance losses directly through closed-form white-box latent ISP operators with respect to exposure, white balance, CCM, and gamma parameters, accelerating fair multi-core inverse 3A auto-tuning by 290.8× on FLUX.1 (1.17 s vs. 340.38 s; 34.7× on TAEF1) over pixel-decoded loops."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Mobile E2E Burst ISP (Burst-ISP)", "hash": "glossary-sec", "keywords": "Mobile E2E Burst ISP On-Device Multi-Frame Burst & SW ISP Burst-ISP A standalone unrooted SM8750 Android research pipeline combining 2-input FiLM-free No-s2d BurstSR-Unified (1×/4×, QNN HTP FP16), Halide 21.0 raw2yuv SW ISP, and offline VOSR 2.0 refinement."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Sub-Aperture Phase Augmentation (SPA)", "hash": "glossary-sec", "keywords": "Sub-Aperture Phase Augmentation Calibration-Free Q-Cell PDAF Defocus Model SPA Physics-inspired annular Butterworth kernel augmentation with CRA tilt mimicking 2×2 Q-cell shared-microlens PDAF defocus without optical calibration, slashing Hexadeca 4×4 LPIPS under severe defocus by up to −65%."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "VOSR 2.0 (VOSR 2.0)", "hash": "glossary-sec", "keywords": "VOSR 2.0 Vision-Only 1-Step DiT Refinement VOSR 2.0 A 1.4B 1-step vision-only generative refinement DiT (Qwen-Image-vae-2d + DINOv2-L + LightningDiT) paired with YUV wavelet colorimetry/tone locking after Halide raw2yuv and bicubic scaling (1×–5×). Serves as the offline reference teacher targeting a future compact on-device FP16 student."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "In-Sensor Zoom (ISZ)", "hash": "glossary-sec", "keywords": "In-Sensor Zoom High-Megapixel Crop + Remosaic Zoom ISZ Smartphone zoom pipeline cropping the center of a high-megapixel clustered sensor (e.g., 200MP Hexadeca 4×4) without binning and combining multi-frame remosaicing with arbitrary-scale refinement."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "SLI and NER Metrics (SLI / NER)", "hash": "glossary-sec", "keywords": "SLI and NER Metrics No-Reference Grid & Aliasing Metrics SLI / NER Reference-free SPA evaluation metrics quantifying grid/straight-line distortion (SLI) and residual normalized edge/aliasing energy (NER) on clustered CFA reconstructions."}, {"type": "Glossary", "slug": "notes", "num": "08", "chTitle": "Glossary & Code-to-Docs Audit Notes", "title": "Halide raw2yuv ISP (raw2yuv ISP)", "hash": "glossary-sec", "keywords": "Halide raw2yuv ISP Full-Range BT.709 YUV444 Halide ISP raw2yuv ISP Verified Halide 21.0 SW ISP block upgrading OpenISP Stages 7–10 to full-range BT.709 YUV444 float32 (3×3 CCM, gamma 2.2, CSC, 3×3 luma EEH, and bilateral chroma NR) with >= 60 dB parity against the NumPy golden reference."}];

  const SB = (window.SB = {});
  SB.CHAPTERS = CHAPTERS;
  SB.STREAMS = STREAMS;

  /* ------------------------------------------------------------ math utils */
  SB.clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  SB.lerp = (a, b, t) => a + (b - a) * t;
  SB.map = (x, a, b, c, d) => c + ((x - a) * (d - c)) / (b - a);
  SB.randn = function () {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  SB.poisson = function (lambda) {
    if (lambda <= 0) return 0;
    if (lambda > 40) return Math.max(0, Math.round(lambda + Math.sqrt(lambda) * SB.randn()));
    const L = Math.exp(-lambda);
    let k = 0, p = 1;
    do { k++; p *= Math.random(); } while (p > L);
    return k - 1;
  };
  SB.fmt = function (x, digits = 3) {
    if (!isFinite(x)) return "—";
    if (x === 0) return "0";
    const a = Math.abs(x);
    if (a >= 1e5 || a < 1e-3) return x.toExponential(digits - 1).replace("e+", "e");
    return Number(x.toPrecision(digits)).toLocaleString("en-US", { maximumFractionDigits: 6 });
  };
  SB.si = function (x, unit = "", digits = 3) {
    if (!isFinite(x)) return "—";
    if (x === 0) return "0 " + unit;
    const pre = [[1e12, "T"], [1e9, "G"], [1e6, "M"], [1e3, "k"], [1, ""], [1e-3, "m"], [1e-6, "µ"], [1e-9, "n"], [1e-12, "p"]];
    const a = Math.abs(x);
    for (const [v, p] of pre) if (a >= v * 0.9995) return Number((x / v).toPrecision(digits)) + " " + p + unit;
    return x.toExponential(digits - 1) + " " + unit;
  };

  /* ------------------------------------------------------------ theme */
  const themeCbs = [];
  SB.onTheme = (cb) => themeCbs.push(cb);
  SB.isDark = function () {
    const t = document.documentElement.getAttribute("data-theme");
    if (t) return t === "dark";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  };
  SB.color = function (name) {
    return getComputedStyle(document.documentElement).getPropertyValue("--" + name).trim();
  };
  SB.palette = function () {
    const c = SB.color;
    return {
      bg: c("canvas-bg"), text: c("text"), dim: c("text-dim"), faint: c("text-faint"),
      grid: c("grid"), axis: c("axis"), border: c("border"), surface: c("surface"),
      accent: c("accent"), accent2: c("accent-2"), ok: c("ok"), warn: c("warn"), bad: c("bad"),
      red: c("red"), green: c("green"), blue: c("blue"),
      series: [c("accent"), c("accent-2"), c("warn"), c("ok"), c("bad"), c("text-dim")],
    };
  };
  SB.pal = SB.palette;
  function applyTheme(t) {
    if (t) document.documentElement.setAttribute("data-theme", t);
    else document.documentElement.removeAttribute("data-theme");
    themeCbs.forEach((cb) => { try { cb(); } catch (e) { console.error(e); } });
    try { window.dispatchEvent(new CustomEvent("sb:theme")); } catch (e) {}
  }
  try { const saved = localStorage.getItem("sb-theme"); if (saved) document.documentElement.setAttribute("data-theme", saved); } catch (e) {}
  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => {
      if (!document.documentElement.getAttribute("data-theme")) applyTheme(null);
    });
  }

  /* ------------------------------------------------------------ canvas helper */
  let _sbResizing = false;
  let _themeResizeRaf = 0;
  SB.canvas = function (canvas, draw, opts = {}) {
    if (typeof canvas === "string") canvas = document.querySelector(canvas);
    if (!canvas) return { ctx: null, w: 600, h: 250 };
    const dw = Number(canvas.dataset.w || 0), dh = Number(canvas.dataset.h || 0);
    const defAspect = dw > 0 && dh > 0 ? dh / dw : 0.46;
    if (canvas._sbSt && !draw) {
      const parent = canvas.parentElement;
      const curW = Math.max(200, Math.floor(opts.width || (parent && parent.clientWidth) || dw || 600));
      if (Math.abs(curW - canvas._sbSt.w) > 1) {
        canvas._sbSt.resize(true);
      } else {
        canvas._sbSt.ctx.setTransform(canvas._sbSt.dpr, 0, 0, canvas._sbSt.dpr, 0, 0);
      }
      return canvas._sbSt;
    }
    const ctx = canvas.getContext("2d");
    const st = { ctx, w: 0, h: 0, canvas, dpr: 1, lastParentW: -1 };
    function resize(fromImperative) {
      const parent = canvas.parentElement;
      const pw = (parent && parent.clientWidth) || 0;
      st.lastParentW = pw;
      const w = Math.max(200, Math.floor(opts.width || pw || dw || 600));
      let h = opts.height || (dh && !draw ? dh : Math.round(w * (opts.aspect || defAspect)));
      if (opts.minHeight) h = Math.max(h, opts.minHeight);
      if (opts.maxHeight) h = Math.min(h, opts.maxHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      st.w = w; st.h = h; st.dpr = dpr;
      if (draw) {
        st.redraw();
      } else if (!fromImperative && canvas._sbSt && !_sbResizing) {
        _sbResizing = true;
        try { window.dispatchEvent(new Event("resize")); } finally { _sbResizing = false; }
      }
    }
    st.redraw = function () {
      if (!st.w) return;
      ctx.save();
      ctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0);
      if (!opts.noClear) {
        ctx.clearRect(0, 0, st.w, st.h);
        ctx.fillStyle = SB.color("canvas-bg");
        ctx.fillRect(0, 0, st.w, st.h);
      }
      try { draw && draw(ctx, st.w, st.h); } finally { ctx.restore(); }
    };
    st.resize = resize;
    resize(true);
    canvas._sbSt = st;
    if (window.ResizeObserver && canvas.parentElement) {
      new ResizeObserver(() => {
        const pw = canvas.parentElement.clientWidth;
        if (pw > 0 && Math.abs(pw - st.lastParentW) > 1) {
          resize(false);
        }
      }).observe(canvas.parentElement);
    } else if (draw) {
      window.addEventListener("resize", () => resize(false));
    }
    SB.onTheme(() => {
      if (draw) st.redraw();
      else if (!_sbResizing && !_themeResizeRaf) {
        _themeResizeRaf = requestAnimationFrame(() => {
          _themeResizeRaf = 0;
          if (!_sbResizing) {
            _sbResizing = true;
            try { window.dispatchEvent(new Event("resize")); } finally { _sbResizing = false; }
          }
        });
      }
    });
    return st;
  };

  SB.loop = function (el, fn) {
    let raf = 0, last = 0, t = 0, visible = true, running = true;
    function frame(ts) {
      raf = 0;
      if (!running || !visible) return;
      const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
      last = ts; t += dt;
      fn(dt, t);
      raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf && running && visible) { last = 0; raf = requestAnimationFrame(frame); } }
    if (window.IntersectionObserver && el) {
      new IntersectionObserver((es) => { visible = es[0].isIntersecting; kick(); }).observe(el);
    }
    kick();
    return {
      start() { running = true; kick(); },
      stop() { running = false; },
      get running() { return running; },
      toggle() { running ? (running = false) : ((running = true), kick()); return running; },
    };
  };

  /* ------------------------------------------------------------ chart helper */
  SB.chart = function (ctx, box, opts) {
    const P = SB.palette();
    const dpr = (ctx.getTransform && ctx.getTransform().a) || 1;
    const W = ctx.canvas.width / dpr, H = ctx.canvas.height / dpr;
    if (!box) box = { x: 60, y: 18, w: W - 60 - 20, h: H - 18 - 46 };
    const [x0, x1] = opts.x, [y0, y1] = opts.y;
    const lx = (v) => (opts.logX ? Math.log10(v) : v);
    const ly = (v) => (opts.logY ? Math.log10(v) : v);
    const X = (v) => box.x + ((lx(v) - lx(x0)) / (lx(x1) - lx(x0))) * box.w;
    const Y = (v) => box.y + box.h - ((ly(v) - ly(y0)) / (ly(y1) - ly(y0))) * box.h;
    const ticks = (a, b, log, n) => {
      if (log) { const out = []; for (let e = Math.ceil(Math.log10(a) - 1e-9); e <= Math.log10(b) + 1e-9; e++) out.push(Math.pow(10, e)); return out; }
      const span = b - a, raw = span / (n || 5), mag = Math.pow(10, Math.floor(Math.log10(raw)));
      const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => span / s <= (n || 5) + 0.5) || raw;
      const out = []; for (let v = Math.ceil(a / step - 1e-9) * step; v <= b + step * 1e-6; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
      return out;
    };
    const defFmt = (v) => (Math.abs(v) >= 1e4 || (Math.abs(v) < 1e-2 && v !== 0) ? v.toExponential(0).replace("e+", "e") : String(Number(v.toPrecision(4))));
    const xFmt = opts.xFmt || defFmt, yFmt = opts.yFmt || defFmt;
    ctx.save();
    ctx.font = "11px " + getComputedStyle(document.body).getPropertyValue("--mono");
    ctx.lineWidth = 1;
    (opts.bands || []).forEach((b) => { ctx.fillStyle = b.color; ctx.fillRect(X(b.x0), box.y, X(b.x1) - X(b.x0), box.h); });
    const xt = opts.xTicks || ticks(x0, x1, opts.logX, 6);
    const yt = opts.yTicks || ticks(y0, y1, opts.logY, 5);
    ctx.strokeStyle = P.grid; ctx.fillStyle = P.dim;
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    xt.forEach((v) => { const px = X(v); if (px < box.x - 1 || px > box.x + box.w + 1) return; ctx.beginPath(); ctx.moveTo(px, box.y); ctx.lineTo(px, box.y + box.h); ctx.stroke(); ctx.fillText(xFmt(v), px, box.y + box.h + 6); });
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    yt.forEach((v) => { const py = Y(v); if (py < box.y - 1 || py > box.y + box.h + 1) return; ctx.beginPath(); ctx.moveTo(box.x, py); ctx.lineTo(box.x + box.w, py); ctx.stroke(); ctx.fillText(yFmt(v), box.x - 6, py); });
    ctx.strokeStyle = P.axis;
    ctx.beginPath(); ctx.moveTo(box.x, box.y); ctx.lineTo(box.x, box.y + box.h); ctx.lineTo(box.x + box.w, box.y + box.h); ctx.stroke();
    ctx.fillStyle = P.dim; ctx.font = "12px " + getComputedStyle(document.body).getPropertyValue("--font");
    if (opts.xLabel) { ctx.textAlign = "center"; ctx.textBaseline = "bottom"; ctx.fillText(opts.xLabel, box.x + box.w / 2, box.y + box.h + 40); }
    if (opts.yLabel) { ctx.save(); ctx.translate(14, box.y + box.h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(opts.yLabel, 0, 0); ctx.restore(); }
    ctx.save(); ctx.beginPath(); ctx.rect(box.x, box.y - 2, box.w + 2, box.h + 4); ctx.clip();
    (opts.series || []).forEach((s, i) => {
      if (!s.data || !s.data.length) return;
      ctx.strokeStyle = s.color || P.series[i % P.series.length];
      ctx.lineWidth = s.width || 2; ctx.setLineDash(s.dash || []);
      ctx.beginPath();
      let started = false;
      s.data.forEach(([x, y]) => { if (!isFinite(y) || (opts.logY && y <= 0) || (opts.logX && x <= 0)) { started = false; return; } const px = X(x), py = Y(y); started ? ctx.lineTo(px, py) : ctx.moveTo(px, py); started = true; });
      ctx.stroke();
      if (s.fill) {
        ctx.lineTo(X(s.data[s.data.length - 1][0]), Y(opts.logY ? y0 : Math.max(y0, 0)));
        ctx.lineTo(X(s.data[0][0]), Y(opts.logY ? y0 : Math.max(y0, 0)));
        ctx.closePath(); ctx.fillStyle = s.fill; ctx.fill();
      }
      ctx.setLineDash([]);
    });
    (opts.vlines || []).forEach((l) => { ctx.strokeStyle = l.color || P.faint; ctx.setLineDash(l.dash || [4, 4]); ctx.lineWidth = l.width || 1.2; ctx.beginPath(); ctx.moveTo(X(l.x), box.y); ctx.lineTo(X(l.x), box.y + box.h); ctx.stroke(); ctx.setLineDash([]); if (l.label) { ctx.fillStyle = l.color || P.dim; ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText(l.label, X(l.x) + 4, box.y + 4); } });
    (opts.hlines || []).forEach((l) => { ctx.strokeStyle = l.color || P.faint; ctx.setLineDash(l.dash || [4, 4]); ctx.lineWidth = l.width || 1.2; ctx.beginPath(); ctx.moveTo(box.x, Y(l.y)); ctx.lineTo(box.x + box.w, Y(l.y)); ctx.stroke(); ctx.setLineDash([]); if (l.label) { ctx.fillStyle = l.color || P.dim; ctx.textAlign = "right"; ctx.textBaseline = "bottom"; ctx.fillText(l.label, box.x + box.w - 4, Y(l.y) - 3); } });
    (opts.points || []).forEach((p) => { ctx.fillStyle = p.color || P.accent; ctx.beginPath(); ctx.arc(X(p.x), Y(p.y), p.r || 4.5, 0, Math.PI * 2); ctx.fill(); if (p.label) { ctx.fillStyle = P.text; ctx.textAlign = "left"; ctx.textBaseline = "bottom"; ctx.fillText(p.label, X(p.x) + 6, Y(p.y) - 4); } });
    ctx.restore();
    ctx.restore();
    return { X, Y, box };
  };

  /* ------------------------------------------------------------ controls */
  SB.range = function (id, fmt, onInput) {
    if (typeof id === "object" && id !== null && !(id instanceof Element)) {
      const cfg = id;
      const wrap = document.createElement("label");
      wrap.className = "ctrl";
      const sp = document.createElement("span");
      sp.textContent = cfg.label || "";
      const out = document.createElement("output");
      sp.appendChild(out);
      const inp = document.createElement("input");
      inp.type = "range";
      inp.min = String(cfg.min ?? 0);
      inp.max = String(cfg.max ?? 100);
      inp.step = String(cfg.step ?? 1);
      inp.value = String(cfg.value ?? cfg.min ?? 0);
      wrap.append(sp, inp);
      const update = (fire) => {
        const v = Number(inp.value);
        const pct = ((v - Number(inp.min)) / Math.max(1e-9, Number(inp.max) - Number(inp.min))) * 100;
        inp.style.setProperty("--fill", pct + "%");
        out.textContent = cfg.fmt ? cfg.fmt(v) : String(v);
        if (fire && cfg.onInput) cfg.onInput(v);
      };
      inp.addEventListener("input", () => update(true));
      update(false);
      wrap.set = (v) => { inp.value = String(v); update(false); };
      return wrap;
    }
    const el = typeof id === "string" ? document.getElementById(id) : id;
    if (!el) return () => 0;
    const out = document.getElementById(el.id + "-out") || document.querySelector(`output[for="${el.id}"]`);
    const update = (fire) => {
      const v = Number(el.value);
      const pct = ((v - Number(el.min || 0)) / (Number(el.max || 100) - Number(el.min || 0))) * 100;
      el.style.setProperty("--fill", pct + "%");
      if (out) out.textContent = fmt ? fmt(v) : String(v);
      if (fire && onInput) onInput(v);
    };
    el.addEventListener("input", () => update(true));
    update(false);
    const get = () => Number(el.value);
    get.set = (v) => { el.value = v; update(true); };
    get.el = el;
    return get;
  };
  SB.slider = SB.range;

  SB.seg = function (id, onChange) {
    if (typeof id === "object" && id !== null && !(id instanceof Element)) {
      const cfg = id;
      const wrap = document.createElement("div");
      wrap.className = "ctrl";
      const sp = document.createElement("span");
      sp.textContent = cfg.label || "";
      const seg = document.createElement("div");
      seg.className = "seg";
      const btns = (cfg.options || []).map(([val, txt]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.dataset.value = String(val);
        b.textContent = txt;
        if (String(val) === String(cfg.value)) b.classList.add("on");
        seg.appendChild(b);
        return b;
      });
      const set = (v, fire = true) => {
        btns.forEach((b) => { const on = String(b.dataset.value) === String(v); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
        if (fire && cfg.onChange) cfg.onChange(v);
      };
      btns.forEach((b) => b.addEventListener("click", () => set(b.dataset.value, true)));
      set(cfg.value, false);
      wrap.append(sp, seg);
      return wrap;
    }
    const el = typeof id === "string" ? document.getElementById(id) : id;
    if (!el) return () => "";
    const btns = [...el.querySelectorAll("button")];
    let cur = (btns.find((b) => b.classList.contains("on")) || btns[0]).dataset.value;
    const set = (v, fire = true) => {
      cur = v;
      btns.forEach((b) => { const on = String(b.dataset.value) === String(v); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
      if (fire && onChange) onChange(v);
    };
    btns.forEach((b) => b.addEventListener("click", () => set(b.dataset.value)));
    set(cur, false);
    const get = () => cur;
    get.set = set;
    return get;
  };

  SB.stat = function (id, html) {
    if (typeof id === "object" && id !== null) {
      return `<div class="stat"><span class="k">${id.label || ""}</span><span class="v">${id.value || ""}</span></div>`;
    }
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  };

  /* ------------------------------------------------------------ three.js helper */
  SB.three = function (container, opts = {}) {
    if (typeof container === "string") container = document.querySelector(container);
    if (!container || !window.THREE) return null;
    const THREE = window.THREE;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    if (THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(opts.fov || 38, 1, 0.01, 2000);
    camera.position.set(...(opts.camera || [8, 6, 10]));
    const controls = THREE.OrbitControls ? new THREE.OrbitControls(camera, renderer.domElement) : null;
    if (controls) {
      controls.target.set(...(opts.target || [0, 0, 0]));
      controls.enableDamping = true; controls.dampingFactor = 0.08;
      controls.autoRotate = !!opts.autoRotate; controls.autoRotateSpeed = opts.autoRotateSpeed || 0.7;
      controls.enablePan = opts.pan !== false;
      if (opts.minDistance) controls.minDistance = opts.minDistance;
      if (opts.maxDistance) controls.maxDistance = opts.maxDistance;
      controls.update();
    } else camera.lookAt(...(opts.target || [0, 0, 0]));
    scene.add(new THREE.HemisphereLight(0xffffff, 0x445066, 0.8));
    const d1 = new THREE.DirectionalLight(0xffffff, 0.85); d1.position.set(6, 10, 8); scene.add(d1);
    const d2 = new THREE.DirectionalLight(0xbfd7ff, 0.35); d2.position.set(-6, 4, -5); scene.add(d2);

    const labelLayer = document.createElement("div");
    labelLayer.style.cssText = "position:absolute;inset:0;pointer-events:none;overflow:hidden";
    container.appendChild(labelLayer);
    const labels = [];
    const frameCbs = [];
    const T = { THREE, scene, camera, renderer, controls, container, labels };
    T.onFrame = (cb) => frameCbs.push(cb);
    T.label = function (text, pos, cls) {
      const el = document.createElement("div");
      el.className = "overlay-label" + (cls ? " " + cls : "");
      el.innerHTML = text;
      labelLayer.appendChild(el);
      const L = { el, pos: pos.clone ? pos.clone() : new THREE.Vector3(...pos), visible: true, obj: null };
      L.setVisible = (v) => { L.visible = v; el.style.display = v ? "" : "none"; };
      L.remove = () => { el.remove(); labels.splice(labels.indexOf(L), 1); };
      labels.push(L);
      return L;
    };
    T.material = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.5, metalness: 0.1 }, o));
    function resize() {
      const w = container.clientWidth, h = container.clientHeight || 400;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = w + "px"; renderer.domElement.style.height = h + "px";
      camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    if (window.ResizeObserver) new ResizeObserver(resize).observe(container); else window.addEventListener("resize", resize);
    resize();
    const v = new THREE.Vector3();
    T.loop = SB.loop(container, (dt, t) => {
      frameCbs.forEach((cb) => cb(dt, t));
      if (controls) controls.update();
      renderer.render(scene, camera);
      const w = container.clientWidth, h = container.clientHeight;
      labels.forEach((L) => {
        if (!L.visible) return;
        v.copy(L.pos); if (L.obj) L.obj.localToWorld(v);
        v.project(camera);
        const behind = v.z > 1;
        L.el.style.display = behind ? "none" : "";
        L.el.style.left = ((v.x + 1) / 2) * w + "px";
        L.el.style.top = ((1 - v.y) / 2) * h + "px";
      });
    });
    return T;
  };

  /* ------------------------------------------------------------ layout build */
  const LOGO = `<svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="sbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--accent)"/><stop offset="1" stop-color="var(--accent-2)"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="8" fill="url(#sbg)"/><g fill="#fff"><rect x="7" y="7" width="7" height="7" rx="1.5" opacity=".95"/><rect x="18" y="7" width="7" height="7" rx="1.5" opacity=".6"/><rect x="7" y="18" width="7" height="7" rx="1.5" opacity=".6"/><rect x="18" y="18" width="7" height="7" rx="1.5" opacity=".95"/><circle cx="16" cy="16" r="2.2"/></g></svg>`;
  const ICON_MENU = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`;
  const ICON_MOON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`;
  const ICON_SUN = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`;

  function build() {
    const body = document.body;
    const curSlug = body.dataset.chapter || "";
    const curPaper = body.dataset.paper || "";
    const isPaperPage = Boolean(curPaper || IS_PAPER_PATH);
    const root = body.dataset.root != null ? body.dataset.root : curSlug ? "../" : "";
    const guideRoot = curPaper ? (getPrefLang() === "en" ? `${root}en/` : root) : root;
    const papersDir = curPaper ? "" : (DOC_LANG === "en" ? `${root}../papers/` : `${root}papers/`);
    const href = (slug) => (slug ? `${guideRoot}chapters/${slug}.html` : `${guideRoot}index.html`);
    const paperHref = (file) => `${papersDir}${file}`;
    const isPages = location.hostname.endsWith("github.io");
    const PAPER_BADGE = { lsp: "R1", ucfa: "R2", comp_lsp: "R3", halide_sw_isp: "R4", learned_hybrid_isp: "R5", burst_mobile_isp: "R6" };

    const bar = document.createElement("header");
    bar.className = "sb-topbar";
    bar.innerHTML = `
      <div class="book-nav-left">
        <button class="sb-btn icon" id="sb-menu" type="button" aria-controls="sb-drawer" aria-expanded="false" aria-label="Navigation drawer">${ICON_MENU}</button>
        <a class="sb-logo" href="${href("")}">${LOGO}<span>AICAMERA <small>Research Portal</small></span></a>
      </div>
      <div class="book-search">
        <svg class="book-search-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>
        <input type="search" aria-label="Search chapters, papers & glossary" placeholder="Search portal (e.g., SA8, Halide, FluxSR)" autocomplete="off">
        <div class="book-search-results" aria-live="polite"></div>
      </div>
      <div class="book-nav-right">
        <a class="sb-btn series-link" href="${href("notes")}#glossary-sec" title="Glossary & Audit Notes"><span>Glossary · Audit</span></a>
        <button class="sb-iconbtn sb-lang-toggle" id="sb-lang-btn" title="English Version · Click to switch to Korean (KO)"><span class="lg-dim">KO</span><span class="lg-dim">/</span><span class="lg-on">EN</span></button>
        <button class="sb-btn icon" id="sb-theme" type="button" aria-label="Toggle theme"></button>
      </div>
      <div class="sb-progress" id="sb-progress"></div>`;
    body.prepend(bar);

    const langBtn = bar.querySelector("#sb-lang-btn");
    if (langBtn) {
      if (isPaperPage) {
        const curPl = getPrefLang();
        langBtn.innerHTML = curPl === "en"
          ? '<span class="lg-dim">KO</span><span class="lg-dim">/</span><span class="lg-on">EN</span>'
          : '<span class="lg-on">KO</span><span class="lg-dim">/</span><span class="lg-dim">EN</span>';
      }
      langBtn.addEventListener("click", () => {
        const nextLang = (isPaperPage ? getPrefLang() : DOC_LANG) === "en" ? "ko" : "en";
        try {
          localStorage.setItem("sb-lang", nextLang);
          sessionStorage.setItem("sb-scroll-y", String(window.scrollY || 0));
        } catch (e) {}
        location.href = otherLangHref();
      });
    }

    const search = bar.querySelector(".book-search");
    const searchInput = search.querySelector("input");
    const searchResults = search.querySelector(".book-search-results");
    const closeSearch = () => { search.classList.remove("open"); searchResults.replaceChildren(); };

    function renderSearch() {
      const words = searchInput.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
      searchResults.replaceChildren();
      if (!words.length) { closeSearch(); return; }
      const includesWords = (val) => words.every((w) => String(val || "").toLocaleLowerCase().includes(w));
      const chapterMatches = CHAPTERS.filter((c) => includesWords([c.num, c.title, c.desc, ...(c.tags || [])].join(" ")))
        .map((c) => ({ type: "Chapter", title: c.title, slug: c.slug, num: c.num, chTitle: c.title, hash: "" }));
      const paperMatches = PAPERS.filter((p) => includesWords([p.num, p.title, p.keywords].join(" ")))
        .map((p) => ({ type: "Paper", title: p.title, num: p.num, chTitle: "Papers", file: p.file }));
      const detailMatches = PREBUILT_SEARCH.filter((e) => includesWords(e.title + " " + (e.keywords || "")));
      const matches = [
        ...paperMatches.slice(0, 4),
        ...chapterMatches.slice(0, 4),
        ...detailMatches.filter((e) => e.type === "Section").slice(0, 6),
        ...detailMatches.filter((e) => e.type === "Simulator").slice(0, 5),
        ...detailMatches.filter((e) => e.type === "Glossary").slice(0, 4),
      ];
      matches.forEach((entry) => {
        const link = document.createElement("a");
        link.href = entry.file ? paperHref(entry.file) : (href(entry.slug) + (entry.hash ? `#${entry.hash}` : ""));
        const title = document.createElement("strong");
        title.textContent = entry.title;
        const context = document.createElement("small");
        context.textContent = entry.file ? `${entry.num} · ${entry.chTitle} · ${entry.type}` : `Ch.${entry.num} · ${entry.chTitle} · ${entry.type}`;
        link.append(title, context);
        searchResults.appendChild(link);
      });
      if (!matches.length) {
        const empty = document.createElement("p");
        empty.textContent = "No matching results";
        searchResults.appendChild(empty);
      }
      search.classList.add("open");
    }
    searchInput.addEventListener("input", renderSearch);
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeSearch(); searchInput.blur(); }
      else if (e.key === "ArrowDown") { const first = searchResults.querySelector("a"); if (first) { e.preventDefault(); first.focus(); } }
      else if (e.key === "Enter") { const first = searchResults.querySelector("a"); if (first) { e.preventDefault(); first.click(); } }
    });
    searchResults.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeSearch(); searchInput.focus(); }
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        const links = [...searchResults.querySelectorAll("a")];
        const next = links.indexOf(document.activeElement) + (e.key === "ArrowDown" ? 1 : -1);
        e.preventDefault();
        (links[next] || searchInput).focus();
      }
    });
    document.addEventListener("pointerdown", (e) => { if (!search.contains(e.target)) closeSearch(); });

    // drawer
    const menuBtn = bar.querySelector("#sb-menu");
    const drawer = document.createElement("nav");
    drawer.id = "sb-drawer";
    drawer.className = "sb-drawer";
    drawer.setAttribute("aria-label", "Navigation drawer");
    const introCh = CHAPTERS.find((c) => c.slug === "overview");
    const appCh = CHAPTERS.find((c) => c.slug === "notes");
    const renderStreamDrawer = (s) => {
      const subs = CHAPTERS.filter((c) => c.stream === s.key);
      return `<details class="sb-drawer-stream stream-${s.accent}" open>
        <summary><span class="sb-stream-dot" aria-hidden="true"></span><span>${s.short_title}</span><span class="sb-stream-cnt">${subs.length}</span></summary>
        <ul class="sb-chlist sb-sublist">
          ${subs.map((c) => `<li><a href="${href(c.slug)}" class="${c.slug === curSlug ? "active" : ""}"${c.slug === curSlug ? ' aria-current="page"' : ""}><span class="sb-sub-num">${c.sub}</span><span>${c.short}</span>${PAPER_BADGE[c.slug] ? `<span class="sb-drawer-pill">${PAPER_BADGE[c.slug]}</span>` : ""}</a></li>`).join("")}
        </ul>
      </details>`;
    };
    const hubPaper = PAPERS.find((p) => p.key === "hub");
    const renderPaperDrawer = (s) => {
      const ps = PAPERS.filter((p) => p.stream === s.key);
      return `<div class="sb-drawer-subsep stream-${s.accent}">${s.short_title} (${ps.length})</div>
      <ul class="sb-chlist sb-sublist stream-${s.accent}">
        ${ps.map((p) => `<li><a href="${paperHref(p.file)}" class="${curPaper === p.key ? "active" : ""}"${curPaper === p.key ? ' aria-current="page"' : ""}><span class="num">${p.num}</span><span>${p.title}</span></a></li>`).join("")}
      </ul>`;
    };
    drawer.innerHTML = `<h4>AICAMERA · 2 Streams × 3 Sub-Chapters</h4>
    <ul class="sb-chlist">
      <li><a href="${href("")}" class="${(!curSlug && !isPaperPage) ? "active" : ""}"${(!curSlug && !isPaperPage) ? ' aria-current="page"' : ""}><span class="num">00</span><span>Home · Full Architecture Roadmap</span></a></li>
      ${introCh ? `<li><a href="${href(introCh.slug)}" class="${introCh.slug === curSlug ? "active" : ""}"${introCh.slug === curSlug ? ' aria-current="page"' : ""}><span class="num">${introCh.num}</span><span>${introCh.title}</span></a></li>` : ""}
    </ul>
    ${STREAMS.map(renderStreamDrawer).join("")}
    ${appCh ? `<ul class="sb-chlist"><li><a href="${href(appCh.slug)}" class="${appCh.slug === curSlug ? "active" : ""}"${appCh.slug === curSlug ? ' aria-current="page"' : ""}><span class="num">${appCh.num}</span><span>${appCh.title}</span></a></li></ul>` : ""}
    <h4 class="sb-drawer-sep">Technical Reports (2 × 3)</h4>
    ${hubPaper ? `<ul class="sb-chlist"><li><a href="${paperHref(hubPaper.file)}" class="${curPaper === hubPaper.key ? "active" : ""}"${curPaper === hubPaper.key ? ' aria-current="page"' : ""}><span class="num">${hubPaper.num}</span><span>${hubPaper.title}</span></a></li></ul>` : ""}
    ${STREAMS.map(renderPaperDrawer).join("")}`;
    const backdrop = document.createElement("div");
    backdrop.className = "sb-drawer-backdrop";
    body.append(backdrop, drawer);
    const toggleDrawer = (o) => {
      const next = o !== undefined ? Boolean(o) : !body.classList.contains("drawer-open");
      body.classList.toggle("drawer-open", next);
      if (menuBtn) menuBtn.setAttribute("aria-expanded", String(next));
    };
    menuBtn.addEventListener("click", () => toggleDrawer(true));
    backdrop.addEventListener("click", () => toggleDrawer(false));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggleDrawer(false); });

    // theme toggle
    const tbtn = bar.querySelector("#sb-theme");
    const setIcon = () => (tbtn.innerHTML = SB.isDark() ? ICON_SUN : ICON_MOON);
    setIcon();
    tbtn.addEventListener("click", () => {
      const next = SB.isDark() ? "light" : "dark";
      try { localStorage.setItem("sb-theme", next); } catch (e) {}
      applyTheme(next); setIcon();
    });

    // progress
    const prog = bar.querySelector("#sb-progress");
    const onScroll = () => { const h = document.documentElement.scrollHeight - innerHeight; prog.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%"; };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();

    // chapter page extras
    const main = document.querySelector("main.chapter");
    if (main) {
      [...main.querySelectorAll(".sim")].filter((sim) => sim.querySelector(".sim-head h3, .sim-head .sim-title")).forEach((sim, i) => {
        if (!sim.id) sim.id = `search-sim-${i + 1}`;
        const head = sim.querySelector(".sim-head");
        if (head && !head.querySelector(".sim-link")) {
          const link = document.createElement("a");
          link.className = "sim-link";
          link.href = "#" + sim.id;
          link.textContent = "#";
          link.title = "Link to this simulator";
          head.appendChild(link);
        }
      });

      const curMeta = CHAPTERS.find((c) => c.slug === curSlug);
      const curStream = curMeta ? STREAMS.find((s) => s.key === curMeta.stream) : null;
      const otherStream = curStream ? STREAMS.find((s) => s.key !== curStream.key) : null;

      // Accessible Breadcrumb + Stream Sibling Switcher Bar
      if (curMeta) {
        const bc = document.createElement("nav");
        bc.className = "sb-breadcrumb";
        bc.setAttribute("aria-label", "Breadcrumbs");
        if (curStream) {
          bc.innerHTML = `<ol>
            <li><a href="${href("")}">Home</a></li>
            <li><a href="${href("")}#${curStream.id}">${curStream.short_title} (3)</a></li>
            <li><a href="${href(curMeta.slug)}" aria-current="page">${curMeta.sub} · Ch.${curMeta.num} ${curMeta.short}</a></li>
          </ol>`;
        } else {
          bc.innerHTML = `<ol>
            <li><a href="${href("")}">Home</a></li>
            <li><a href="${href(curMeta.slug)}" aria-current="page">Ch.${curMeta.num} ${curMeta.short}</a></li>
          </ol>`;
        }
        main.prepend(bc);

        if (curStream) {
          const siblings = CHAPTERS.filter((c) => c.stream === curStream.key);
          const otherFirst = otherStream ? CHAPTERS.find((c) => c.stream === otherStream.key) : null;
          const strip = document.createElement("nav");
          strip.className = `sb-stream-strip stream-${curStream.accent}`;
          strip.setAttribute("aria-label", "Chapters in this research stream");
          strip.innerHTML = `<span class="sb-strip-label">${curStream.code} · ${siblings.length}</span>
            <div class="sb-strip-tabs">
              ${siblings.map((c) => `<a href="${href(c.slug)}"${c.slug === curSlug ? ' aria-current="page"' : ""}>${c.sub} · ${c.short}</a>`).join("")}
            </div>
            ${otherFirst ? `<a class="sb-strip-switch" href="${href(otherFirst.slug)}">${otherStream.short_title} (3) →</a>` : ""}`;
          bc.after(strip);
        }
      }

      const layout = document.createElement("div");
      layout.className = "sb-layout";
      main.parentNode.insertBefore(layout, main);
      layout.appendChild(main);
      const toc = document.createElement("aside");
      toc.className = "sb-toc";
      const h2s = [...main.querySelectorAll("section > h2")];
      let n = 0;
      const tocStreamHtml = curStream
        ? `<div class="sb-toc-stream stream-${curStream.accent}"><h5>${curStream.short_title} (3)</h5>${CHAPTERS.filter((c) => c.stream === curStream.key).map((c) => `<a href="${href(c.slug)}" class="${c.slug === curSlug ? "cur" : ""}"><span class="sub-tag">${c.sub}</span><span>${c.short}</span></a>`).join("")}</div>`
        : "";
      toc.innerHTML = tocStreamHtml + "<h4>ON THIS PAGE</h4>" + h2s.map((h, i) => {
        const sec = h.parentElement;
        if (!sec.id) sec.id = "s" + (i + 1);
        const numbered = !sec.classList.contains("keypoints") && !sec.hasAttribute("data-nonum");
        if (numbered && !h.querySelector(".h-num")) {
          for (const nd of h.childNodes) {
            if (nd.nodeType === 3 && nd.nodeValue.trim()) {
              nd.nodeValue = nd.nodeValue.replace(/^\s*\d+\.\d+\s+/, "");
              break;
            }
          }
          n++;
          h.insertAdjacentHTML("afterbegin", `<span class="h-num">${String(n).padStart(2, "0")}</span>`);
        }
        const tocLabel = h.textContent
          .replace(/^\s*(?:\d\d\s*)?(?:\d+\.\d+\s*)?/, "")
          .trim()
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;");
        return `<a href="#${sec.id}">${tocLabel}</a>`;
      }).join("");
      layout.appendChild(toc);
      const links = [...toc.querySelectorAll("a")];
      if (window.IntersectionObserver && h2s.length) {
        const io = new IntersectionObserver((es) => {
          es.forEach((e) => { if (e.isIntersecting) { links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)); } });
        }, { rootMargin: "-18% 0px -70% 0px" });
        h2s.forEach((h) => io.observe(h.parentElement));
      }

      // pager
      const idx = CHAPTERS.findIndex((c) => c.slug === curSlug);
      const prev = idx > 0 ? CHAPTERS[idx - 1] : null;
      const next = idx >= 0 && idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;
      const pagerMeta = (ch) => {
        const s = STREAMS.find((st) => st.key === ch.stream);
        return s ? `${s.short_title} (${ch.sub}) · Ch.${ch.num}` : `Chapter ${ch.num}`;
      };
      const pager = document.createElement("nav");
      pager.className = "sb-pager";
      pager.innerHTML =
        (prev ? `<a class="prev" href="${href(prev.slug)}"><small>← Previous · ${pagerMeta(prev)}</small>${prev.title}</a>` : `<a class="prev" href="${href("")}"><small>← Back to Home</small>Home · Full Architecture Roadmap</a>`) +
        (next ? `<a class="next" href="${href(next.slug)}"><small>Next · ${pagerMeta(next)} →</small>${next.title}</a>` : "");
      layout.after(pager);
    }

    // copy buttons for pre.cmd
    document.querySelectorAll("pre.cmd").forEach((pre) => {
      const b = document.createElement("button");
      b.className = "copy"; b.type = "button"; b.textContent = "copy";
      b.addEventListener("click", () => {
        navigator.clipboard.writeText(pre.innerText.replace(/copy$/, "").trim()).then(() => {
          b.textContent = "copied";
          setTimeout(() => (b.textContent = "copy"), 1200);
        });
      });
      pre.appendChild(b);
    });

    const foot = document.createElement("footer");
    foot.className = "sb-foot";
    foot.innerHTML = `AICAMERA Interactive Architecture Guidebook · Generated by <code>docs/build_spec_portal.py</code> · build 2027-01-03 00:53 · commit <code>a05f557</code><br>All benchmark metrics are extracted from canonical repository JSONs and ISP/3A defaults are parsed from C99 headers at build time.`;
    body.appendChild(foot);

    try {
      const sy = sessionStorage.getItem("sb-scroll-y");
      if (sy !== null) {
        sessionStorage.removeItem("sb-scroll-y");
        window.scrollTo(0, parseInt(sy, 10) || 0);
      }
    } catch (e) {}

    // Rewrite repo source code pills (<a class="src">) on GitHub Pages (public papers -> /aicamera/papers/*.html, private repo paths -> copy-to-clipboard)
    if (isPages) {
      const PUBLIC_PAPERS = {
        "lsp/split_lsp/paper/icassp_paper.html": paperHref("lsp.html"),
        "lsp/universal_cfa/paper/universal_cfa_paper.html": paperHref("universal_cfa.html"),
        "lsp/comp_lsp/paper/comp_lsp_paper.html": paperHref("comp_lsp.html"),
        "e2e_isp/halide_sw_isp/paper/halide_sw_isp_paper.html": paperHref("halide_sw_isp.html"),
        "e2e_isp/learned_hybrid_isp/paper/learned_hybrid_isp_paper.html": paperHref("learned_hybrid_isp.html"),
        "e2e_isp/burst_mobile_isp/paper/burst_mobile_isp_paper.html": paperHref("burst_mobile_isp.html"),
      };
      document.querySelectorAll("a.src[href]").forEach((a) => {
        const h = a.getAttribute("href") || "";
        if (!h.startsWith("../")) return;
        const rel = h.replace(/^(\.\.\/)+/, "");
        const cleanRel = rel.split("#")[0];
        if (PUBLIC_PAPERS[cleanRel]) {
          const hashIdx = rel.indexOf("#");
          a.href = PUBLIC_PAPERS[cleanRel] + (hashIdx >= 0 ? rel.slice(hashIdx) : "");
          return;
        }
        a.removeAttribute("href");
        a.removeAttribute("target");
        a.removeAttribute("rel");
        a.setAttribute("role", "button");
        a.tabIndex = 0;
        a.dataset.repoPath = rel;
        a.title = "Monorepo path (click to copy): " + rel;
        a.style.cursor = "copy";
        const copyPath = (ev) => {
          if (ev.type === "keydown" && ev.key !== "Enter" && ev.key !== " ") return;
          ev.preventDefault();
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(rel).then(() => {
              const prev = a.textContent;
              a.textContent = "✓ copied";
              setTimeout(() => { a.textContent = prev; }, 1100);
            }).catch(() => {});
          }
        };
        a.addEventListener("click", copyPath);
        a.addEventListener("keydown", copyPath);
      });
    }

    // KaTeX (paper-page runs its own inline-$ KaTeX pass in UNIFIED_PAPER_JS)
    const renderMath = () => {
      if (!isPaperPage && window.renderMathInElement) {
        renderMathInElement(document.body, {
          delimiters: [{ left: "$$", right: "$$", display: true }, { left: "\\[", right: "\\]", display: true }, { left: "\\(", right: "\\)", display: false }],
          ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "svg"],
          ignoredClasses: ["no-math"],
          throwOnError: false,
        });
      }
      if (window.BookGlossary && window.BookGlossary.init) window.BookGlossary.init(true);
    };
    if (window.renderMathInElement) renderMath();
    else window.addEventListener("load", renderMath);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
