/* ==========================================================================
   AICAMERA Guidebook 공통 스크립트 — 전역 객체 SB (SensorBook 호환)
   - 레이아웃(상단바, 서랍 목차, 실시간 검색, 우측 ON THIS PAGE, 이전/다음, 테마) 자동 생성
   - 시뮬레이터 헬퍼: canvas, chart, range, seg, stat, loop, three.js 씬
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
    "short": "아키텍처 총괄",
    "stream": "intro",
    "title": "이종 엣지 카메라와 이중 스트림 아키텍처",
    "desc": "MIPI CSI-2 직렬화 병목(52.91→2.90 ms), IMX500·Hailo-8·RPi 5 토폴로지, Stream I(LSP) 및 Stream II(E2E ISP) 6편 연구 총괄.",
    "tags": [
      "시스템",
      "이중스트림"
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
    "title": "Split-LSP — 센서–AP 비대칭 분할 추론",
    "desc": "IMX500 Stage A(64 KB FP32)와 Hailo-8 Stage B(1.00 ms) 비대칭 분할 인코더, 30.0 FPS 프리뷰 및 비재노출 ZSL 캡처 요약.",
    "tags": [
      "분할추론",
      "HW실측"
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
    "title": "Universal-CFA LSP — 16채널 위상 인식 인센서 압축",
    "desc": "Bayer(1×1)·Tetracell(2×2)·Hexadecacell(4×4)을 64.0 KB INT8 단일 스트림으로 통합해 100% z-단독 복원(BJDD 29.03/28.57/27.29 dB) 달성.",
    "tags": [
      "센서CFA",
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
    "title": "White-Box Comp-LSP — 16채널 잠재 공간 해석적 ISP",
    "desc": "16채널 VAE 1차 제트 분해(1:4:1 구적법·3×3 할선 야코비안)와 0-Net(z₄) 직결 Pure 1-Step Zero-Encode FluxSR(27.79 dB, 10/10 승리).",
    "tags": [
      "해석적ISP",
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
    "title": "Compiled SW ISP — 4-Tier Halide/Vulkan 리프팅 & Dual-NPU",
    "desc": "10단계 C99 OpenISP, Verified Lifting(149.80 dB), 4-Tier Halide/Vulkan 융합(128.78 ms · 13.8× DRAM↓) 및 Dual-NPU 바이래터럴 그리드.",
    "tags": [
      "컴파일러",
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
    "title": "Hybrid Learned ISP — 화이트박스 + 경량 CNN & 잠재 정제기",
    "desc": "arXiv:2611.05008 재현 및 화이트박스 결합: DualPath LKS-HDRNet(41.67 dB, 8/8승), FLUX.1/TAEF1 1–2 ms 잠재 정제기(28.50 / 27.68 dB).",
    "tags": [
      "하이브리드",
      "경량ISP"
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
    "title": "Mobile E2E Burst ISP — 멀티프레임 4×4 리모자이크 & 임의 배율 SR",
    "desc": "스케일별 단일 정본 200-ep(color_patch=0.25) BurstSR-Unified, 색보존 1/8 UV NR(cMax −65.1%, Sat 91.4%), RAW-56 EXIF NR · 1×1 EA 검증.",
    "tags": [
      "온디바이스",
      "BurstSR"
    ]
  },
  {
    "slug": "notes",
    "num": "08",
    "sub": "App",
    "short": "용어집 · 검증",
    "stream": "appendix",
    "title": "용어집 & 코드·문서 정합성 검증 노트",
    "desc": "코드와 측정 JSON을 문서 서술과 대조한 정합성 감사 노트, Single-Source-of-Truth 빌드 정책 및 인터랙티브 용어 사전.",
    "tags": [
      "정합성",
      "용어집"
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
    "subtitle": "센서–AP 분할 압축 · 16채널 CFA 통합 · 잠재 공간 화이트박스 ISP",
    "count_label": "세부 주제 3편 · Reports I–III",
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
    "subtitle": "4-Tier Halide/Vulkan SW ISP · 화이트박스+경량 CNN 하이브리드 · 모바일 버스트 E2E ISP",
    "count_label": "세부 주제 3편 · Reports IV–VI",
    "short_title": "Stream II · E2E ISP"
  }
];
  const PAPERS = [
  {
    "key": "hub",
    "num": "P0",
    "stream": "hub",
    "title": "연구 리포트 허브 (6편)",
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
  const PREBUILT_SEARCH = [{"type": "섹션", "slug": "overview", "num": "01", "chTitle": "이종 엣지 카메라와 이중 스트림 아키텍처", "title": "1.1 핵심 구조 및 이종 계층 원리 (Problem · Method · Key Results)", "hash": "s-paradigm", "keywords": "이종 엣지 카메라와 이중 스트림 아키텍처 1.1 핵심 구조 및 이종 계층 원리 (Problem · Method · Key Results) s-paradigm"}, {"type": "섹션", "slug": "overview", "num": "01", "chTitle": "이종 엣지 카메라와 이중 스트림 아키텍처", "title": "1.2 비압축 기준선 vs. 인센서 분할 압축 지연 비교", "hash": "s-hardware", "keywords": "이종 엣지 카메라와 이중 스트림 아키텍처 1.2 비압축 기준선 vs. 인센서 분할 압축 지연 비교 s-hardware"}, {"type": "섹션", "slug": "overview", "num": "01", "chTitle": "이종 엣지 카메라와 이중 스트림 아키텍처", "title": "1.3 AICAMERA 2대 스트림 × 3편 연구 구조 (Research Portfolio)", "hash": "s-projects", "keywords": "이종 엣지 카메라와 이중 스트림 아키텍처 1.3 AICAMERA 2대 스트림 × 3편 연구 구조 (Research Portfolio) s-projects"}, {"type": "섹션", "slug": "lsp", "num": "02", "chTitle": "Split-LSP — 센서–AP 비대칭 분할 추론", "title": "2.1 핵심 구조 및 설계 원리 (Problem · Method · Key Results)", "hash": "lsp-arch", "keywords": "Split-LSP — 센서–AP 비대칭 분할 추론 2.1 핵심 구조 및 설계 원리 (Problem · Method · Key Results) lsp-arch"}, {"type": "섹션", "slug": "lsp", "num": "02", "chTitle": "Split-LSP — 센서–AP 비대칭 분할 추론", "title": "2.2 대표 도해 요약 (Key Figures Visual Spotlight)", "hash": "lsp-figures", "keywords": "Split-LSP — 센서–AP 비대칭 분할 추론 2.2 대표 도해 요약 (Key Figures Visual Spotlight) lsp-figures"}, {"type": "섹션", "slug": "lsp", "num": "02", "chTitle": "Split-LSP — 센서–AP 비대칭 분할 추론", "title": "2.3 하드웨어 실측 핵심 지표 (Verified Benchmarks)", "hash": "lsp-bench", "keywords": "Split-LSP — 센서–AP 비대칭 분할 추론 2.3 하드웨어 실측 핵심 지표 (Verified Benchmarks) lsp-bench"}, {"type": "섹션", "slug": "ucfa", "num": "03", "chTitle": "Universal-CFA LSP — 16채널 위상 인식 인센서 압축", "title": "3.1 핵심 구조 및 위상 보존 원리 (Problem · Method · Key Results)", "hash": "ucfa-intro", "keywords": "Universal-CFA LSP — 16채널 위상 인식 인센서 압축 3.1 핵심 구조 및 위상 보존 원리 (Problem · Method · Key Results) ucfa-intro"}, {"type": "섹션", "slug": "ucfa", "num": "03", "chTitle": "Universal-CFA LSP — 16채널 위상 인식 인센서 압축", "title": "3.2 대표 도해 요약 (Key Figures Visual Spotlight)", "hash": "ucfa-arch", "keywords": "Universal-CFA LSP — 16채널 위상 인식 인센서 압축 3.2 대표 도해 요약 (Key Figures Visual Spotlight) ucfa-arch"}, {"type": "섹션", "slug": "ucfa", "num": "03", "chTitle": "Universal-CFA LSP — 16채널 위상 인식 인센서 압축", "title": "3.3 다중 CFA INT8 통합 벤치마크 (Verified Benchmarks)", "hash": "ucfa-bench", "keywords": "Universal-CFA LSP — 16채널 위상 인식 인센서 압축 3.3 다중 CFA INT8 통합 벤치마크 (Verified Benchmarks) ucfa-bench"}, {"type": "섹션", "slug": "comp_lsp", "num": "04", "chTitle": "White-Box Comp-LSP — 16채널 잠재 공간 해석적 ISP", "title": "4.1 핵심 구조 및 1차 제트 연산 원리 (Problem · Method · Key Results)", "hash": "clsp-intuition", "keywords": "White-Box Comp-LSP — 16채널 잠재 공간 해석적 ISP 4.1 핵심 구조 및 1차 제트 연산 원리 (Problem · Method · Key Results) clsp-intuition"}, {"type": "섹션", "slug": "comp_lsp", "num": "04", "chTitle": "White-Box Comp-LSP — 16채널 잠재 공간 해석적 ISP", "title": "4.2 대표 도해 요약 (Key Figures Visual Spotlight)", "hash": "clsp-math", "keywords": "White-Box Comp-LSP — 16채널 잠재 공간 해석적 ISP 4.2 대표 도해 요약 (Key Figures Visual Spotlight) clsp-math"}, {"type": "섹션", "slug": "comp_lsp", "num": "04", "chTitle": "White-Box Comp-LSP — 16채널 잠재 공간 해석적 ISP", "title": "4.3 정량 검증 및 가속 벤치마크 (Verified Benchmarks)", "hash": "clsp-bench", "keywords": "White-Box Comp-LSP — 16채널 잠재 공간 해석적 ISP 4.3 정량 검증 및 가속 벤치마크 (Verified Benchmarks) clsp-bench"}, {"type": "섹션", "slug": "halide_sw_isp", "num": "05", "chTitle": "Compiled SW ISP — 4-Tier Halide/Vulkan 리프팅 & Dual-NPU", "title": "5.1 핵심 구조 및 최적화 원리 (Problem · Method · Key Results)", "hash": "isp-pipe", "keywords": "Compiled SW ISP — 4-Tier Halide/Vulkan 리프팅 & Dual-NPU 5.1 핵심 구조 및 최적화 원리 (Problem · Method · Key Results) isp-pipe"}, {"type": "섹션", "slug": "halide_sw_isp", "num": "05", "chTitle": "Compiled SW ISP — 4-Tier Halide/Vulkan 리프팅 & Dual-NPU", "title": "5.2 OpenISP 10단계 도메인 파이프라인", "hash": "isp-diagram", "keywords": "Compiled SW ISP — 4-Tier Halide/Vulkan 리프팅 & Dual-NPU 5.2 OpenISP 10단계 도메인 파이프라인 isp-diagram"}, {"type": "섹션", "slug": "halide_sw_isp", "num": "05", "chTitle": "Compiled SW ISP — 4-Tier Halide/Vulkan 리프팅 & Dual-NPU", "title": "5.3 12.3MP 4-Tier 실행 엔진 벤치마크 (Verified)", "hash": "isp-tiers", "keywords": "Compiled SW ISP — 4-Tier Halide/Vulkan 리프팅 & Dual-NPU 5.3 12.3MP 4-Tier 실행 엔진 벤치마크 (Verified) isp-tiers"}, {"type": "섹션", "slug": "learned_hybrid_isp", "num": "06", "chTitle": "Hybrid Learned ISP — 화이트박스 + 경량 CNN & 잠재 정제기", "title": "6.1 핵심 가설 및 하이브리드 원리 (Problem · Method · Key Results)", "hash": "hyb-overview", "keywords": "Hybrid Learned ISP — 화이트박스 + 경량 CNN & 잠재 정제기 6.1 핵심 가설 및 하이브리드 원리 (Problem · Method · Key Results) hyb-overview"}, {"type": "섹션", "slug": "learned_hybrid_isp", "num": "06", "chTitle": "Hybrid Learned ISP — 화이트박스 + 경량 CNN & 잠재 정제기", "title": "6.2 Track 1: 픽셀 도메인 미학습 교차 카메라 벤치마크 (512²)", "hash": "hyb-pixel", "keywords": "Hybrid Learned ISP — 화이트박스 + 경량 CNN & 잠재 정제기 6.2 Track 1: 픽셀 도메인 미학습 교차 카메라 벤치마크 (512²) hyb-pixel"}, {"type": "섹션", "slug": "learned_hybrid_isp", "num": "06", "chTitle": "Hybrid Learned ISP — 화이트박스 + 경량 CNN & 잠재 정제기", "title": "6.3 Track 2: 16채널 Comp-LSP 잠재 정제기 (10대 미학습 카메라)", "hash": "hyb-latent", "keywords": "Hybrid Learned ISP — 화이트박스 + 경량 CNN & 잠재 정제기 6.3 Track 2: 16채널 Comp-LSP 잠재 정제기 (10대 미학습 카메라) hyb-latent"}, {"type": "섹션", "slug": "burst_mobile_isp", "num": "07", "chTitle": "Mobile E2E Burst ISP — 멀티프레임 4×4 리모자이크 & 임의 배율 SR", "title": "7.1 핵심 설계 & 단일 정본 전략 (Problem · Method · Key Results)", "hash": "bm-arch", "keywords": "Mobile E2E Burst ISP — 멀티프레임 4×4 리모자이크 & 임의 배율 SR 7.1 핵심 설계 & 단일 정본 전략 (Problem · Method · Key Results) bm-arch"}, {"type": "섹션", "slug": "burst_mobile_isp", "num": "07", "chTitle": "Mobile E2E Burst ISP — 멀티프레임 4×4 리모자이크 & 임의 배율 SR", "title": "7.2 정본 도표 7종 (Fig. 1–7 · SPA Phase ON · 정확한 N 표기)", "hash": "bm-figs", "keywords": "Mobile E2E Burst ISP — 멀티프레임 4×4 리모자이크 & 임의 배율 SR 7.2 정본 도표 7종 (Fig. 1–7 · SPA Phase ON · 정확한 N 표기) bm-figs"}, {"type": "섹션", "slug": "burst_mobile_isp", "num": "07", "chTitle": "Mobile E2E Burst ISP — 멀티프레임 4×4 리모자이크 & 임의 배율 SR", "title": "7.3 단일 정본 200-ep 정량 요약 (약한 SPA · 무모션 · 정확한 N)", "hash": "bm-tables", "keywords": "Mobile E2E Burst ISP — 멀티프레임 4×4 리모자이크 & 임의 배율 SR 7.3 단일 정본 200-ep 정량 요약 (약한 SPA · 무모션 · 정확한 N) bm-tables"}, {"type": "섹션", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "7.1 코드 ↔ 문서 정합성 감사 목록 (34개 항목)", "hash": "notes-audit", "keywords": "용어집 & 코드·문서 정합성 검증 노트 7.1 코드 ↔ 문서 정합성 감사 목록 (34개 항목) notes-audit"}, {"type": "섹션", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "7.2 AICAMERA 핵심 기술 용어집 (Interactive Glossary)", "hash": "glossary-sec", "keywords": "용어집 & 코드·문서 정합성 검증 노트 7.2 AICAMERA 핵심 기술 용어집 (Interactive Glossary) glossary-sec"}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "잠재 신호 처리 (LSP)", "hash": "glossary-sec", "keywords": "잠재 신호 처리 Latent Signal Processing LSP 센서에서 비압축 픽셀(RAW/RGB)을 그대로 전송하는 대신, 인코더를 센서 NPU(Stage A)와 호스트 NPU(Stage B)로 비대칭 분할해 MIPI 버스 페이로드를 최대 48× 줄이고 표준 확산 모델 잠재 공간(ẑ)으로 직결하는 아키텍처."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "스테이지 A 압축기 (Stage A)", "hash": "glossary-sec", "keywords": "스테이지 A 압축기 Stage A Compressor Stage A Sony IMX500 센서 내장 NPU에서 .rpk 펌웨어로 실행되는 초경량 스트라이드 합성곱 신경망(SA8 기준 5,924 Conv2d 가중치 [내보내기 그래프 9.59K 파라미터], 0.122 GMACs). 512×512×3 입력을 64 KB 메타데이터 텐서 r로 압축한다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "스테이지 B 번역기 (Stage B)", "hash": "glossary-sec", "keywords": "스테이지 B 번역기 Stage B Latent Translator Stage B 호스트 NPU에서 센서 압축 텐서 r을 표준 잠재 다양체 ẑ로 사상하는 ResBlock 번역 네트워크. LSP(SA8)에서는 Hailo-8(.hef, 595,524 파라미터, 2.43 GMACs, 0.97 ms)이 64×64×4 SD VAE 잠재 공간으로 사상하며, 16채널 단일 스트림 SE-Universal-CFA에서는 센서 불변 통합 번역기(T_B: 16→16, 1.36M 파라미터, cos=0.8767~0.9122)가 FLUX.1 / TAEF1 잠재 공간으로 정렬한다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "유니버설 잠재 허브 (Latent Hub)", "hash": "glossary-sec", "keywords": "유니버설 잠재 허브 Universal Latent Hub Latent Hub Stage B 출력을 공개 Stable Diffusion VAE 잠재 공간(스케일 0.18215)에 정렬함으로써, 엣지 경량 디코더(TAESD_ft)와 워크스테이션 생성형 확산 모델(U-Net / SD VAE)을 재학습 없이 교체·동시 구동하는 구조."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "제로 셔터 랙 생성형 캡처 (ZSL)", "hash": "glossary-sec", "keywords": "제로 셔터 랙 생성형 캡처 Zero-Shutter-Lag Generative Capture ZSL 라이브 뷰파인더 스트리밍 중 메모리에 상주하는 잠재 텐서 ẑ와 프리뷰 Canny 에지를 그대로 사용해, 센서 재노출·RAW 재전송·인센서 인코더 재실행 없이 생성형 이미지를 합성하는 캡처 방식."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "MIPI CSI-2 (CSI-2)", "hash": "glossary-sec", "keywords": "MIPI CSI-2 Camera Serial Interface 2 CSI-2 카메라 센서와 애플리케이션 프로세서(SoC)를 잇는 고속 차동 직렬 인터페이스. 고해상도 비압축 프레임 전송 시 DMA 직렬화와 메모리 경합으로 인해 엣지 파이프라인의 주 병목이 된다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "소니 IMX500 (IMX500)", "hash": "glossary-sec", "keywords": "소니 IMX500 Sony IMX500 Intelligent Vision Sensor IMX500 12.3 MP 픽셀 다이 아래에 온칩 ISP와 전용 NPU 및 8.00 MB 온칩 SRAM(LSP Stage A 2.37~3.24 MB [<41%], Universal CFA 0.84~4.65 MB [11%~59%])을 적층한 지능형 비전 센서. .rpk 양자화 모델을 센서 내부에서 직접 실행해 출력 텐서를 MIPI 메타데이터로 내보낸다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "헤일로-8 (Hailo-8)", "hash": "glossary-sec", "keywords": "헤일로-8 Hailo-8 Edge AI Accelerator Hailo-8 Raspberry Pi 5의 PCIe 인터페이스에 장착되는 26 TOPS급 데이터플로 엣지 NPU. .hef 바이너리로 컴파일된 Stage B(0.97 ms), TAESD_ft(16.44 ms), Bilateral Grid, 인물 분할 모델을 고속 실행한다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "TAESD (TAESD_ft)", "hash": "glossary-sec", "keywords": "TAESD Tiny AutoEncoder for Stable Diffusion TAESD_ft Stable Diffusion 잠재 텐서를 실시간으로 디코딩하기 위한 경량 디코더. 본 프로젝트에서는 Stage B 출력 분포에 맞춰 파인튜닝한 뒤 Hailo-8 .hef로 컴파일해 16.44 ms(30 FPS 카메라 상한 포화)에 실행한다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "컨트롤넷 (ControlNet)", "hash": "glossary-sec", "keywords": "컨트롤넷 ControlNet ControlNet 사전 학습된 확산 모델에 공간적 구조 조건(예: Canny 에지 맵)을 주입하는 보조 신경망. ZSL 캡처에서는 프리뷰에서 추출한 Canny(70,160) 에지로 기하 구조를 보존한다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "직접 통과 추정기 (STE)", "hash": "glossary-sec", "keywords": "직접 통과 추정기 Straight-Through Estimator STE 양자화 인식 학습(QAT)에서 미분 불가능한 반올림(round) 연산의 역전파 기울기를 항등 함수(∂x_q/∂x ≈ 1)로 근사해 가중치 학습을 가능하게 하는 기법."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "결함 픽셀 보정 (DPC)", "hash": "glossary-sec", "keywords": "결함 픽셀 보정 Defective Pixel Correction DPC OpenISP 1단계. 같은 색 채널의 3×3 격자(거리 ±2 px) 8-이웃 중 최솟값·최댓값 범위를 임계값 T 이상 벗어나는 핫/데드 픽셀을 중앙 두 값의 평균으로 치환한다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "블랙 레벨 보정 (BLC)", "hash": "glossary-sec", "keywords": "블랙 레벨 보정 Black Level Compensation BLC OpenISP 2단계 및 Comp-LSP Class I 연산자. 암전류와 음수 노이즈 클리핑 방지를 위해 ADC에 더해진 페디스털(기본 64 DN)을 빼고 [0, 1] 선형 부동소수점 범위로 정규화하는 단계."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "렌즈 쉐이딩 보정 (LSC)", "hash": "glossary-sec", "keywords": "렌즈 쉐이딩 보정 Lens Shading Correction LSC OpenISP 3단계. 광축 중심으로부터의 반경 제곱(r²)에 따른 자연 비네팅(cos⁴θ) 및 마이크로렌즈 CRA 감쇠를 방사형 다항식 1 + a₁r² + a₂r⁴ 게인으로 보상한다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "안티 노이즈 필터 (ANF)", "hash": "glossary-sec", "keywords": "안티 노이즈 필터 Anti-Noise Filter ANF OpenISP 4단계. 베이어 도메인에서 같은 색 3×3 이웃(±2 px)에 공간 거리(σ_s)와 밝기 차이(σ_r) 가중치를 동시에 적용해 에지를 보존하며 노이즈를 줄이는 바이래터럴 필터."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "자동 화이트 밸런스 (AWB)", "hash": "glossary-sec", "keywords": "자동 화이트 밸런스 Auto White Balance AWB OpenISP 5단계, 3A 루프 및 Comp-LSP Class I 연산자. 광원의 색온도에 따른 색 편향을 제거하기 위해 R, G, B 채널에 대각 게인(g_R, g_G, g_B)을 곱해 무채색이 R=G=B가 되도록 맞춘다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "디모자이킹 (Demosaic)", "hash": "glossary-sec", "keywords": "디모자이킹 Demosaicing Demosaic OpenISP 6단계. 픽셀당 한 가지 색만 기록된 베이어 모자이크(RGGB)에서 이웃 픽셀을 보간해 픽셀마다 완전한 3채널(R, G, B) 값을 복원하는 과정."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "색 보정 행렬 (CCM)", "hash": "glossary-sec", "keywords": "색 보정 행렬 Color Correction Matrix CCM OpenISP 7단계 및 Comp-LSP Class I 연산자. 센서의 분광 감도와 표준 색공간(sRGB) 간의 차이 및 크로스토크를 보정하기 위해 화이트 밸런스된 RGB 벡터에 곱하는 3×3 선형 변환 행렬."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "감마 보정 (Gamma)", "hash": "glossary-sec", "keywords": "감마 보정 Gamma Correction Gamma OpenISP 8단계 및 Comp-LSP Class II 비선형 연산자. 인간의 비선형 밝기 지각에 맞춰 암부 계조를 확보하기 위해 선형 RGB 신호에 거듭제곱(x^(1/γ), 기본 γ=2.2) 곡선을 적용하는 비선형 변환."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "색공간 변환 (CSC)", "hash": "glossary-sec", "keywords": "색공간 변환 Color Space Conversion CSC OpenISP 9단계. 감마가 적용된 RGB를 휘도(Y)와 색차(Cb, Cr)로 분리하고 색차를 2×2 평균 서브샘플링해 BT.601 studio range planar YUV420 uint8 포맷으로 변환한다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "에지 강화 (EEH)", "hash": "glossary-sec", "keywords": "에지 강화 Edge Enhancement EEH OpenISP 10단계 및 Comp-LSP Class III 공간 커널. 고주파 경계 성분을 추출·코어링(coring)한 뒤 게인(k)을 곱해 더해주는 샤프닝 단계."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "3A 제어 루프 (3A)", "hash": "glossary-sec", "keywords": "3A 제어 루프 Auto Exposure / Auto White Balance / Auto Focus 3A 매 프레임 서브샘플링된 픽셀 통계(Rec.709 휘도 및 채널 평균)로부터 노출(AE), 화이트 밸런스(AWB), 색온도별 CCM을 지수 이동 평균(EMA)으로 피드백 제어하는 루프."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "지수 이동 평균 (EMA)", "hash": "glossary-sec", "keywords": "지수 이동 평균 Exponential Moving Average EMA 현재 측정값과 이전 상태를 가중 평균(x_t = α·x̂ + (1-α)·x_{t-1})해 프레임 간 게인이나 추적 박스의 급격한 깜빡임(hunting/jitter)을 억제하는 시간축 필터."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "할라이드 (Halide)", "hash": "glossary-sec", "keywords": "할라이드 Halide DSL Halide 영상 처리의 '무엇을 계산할지(Algorithm)'와 '어떻게 실행할지(Schedule: 타일링, 벡터화, 병렬화, 커널 융합)'를 분리하는 도메인 특화 컴파일러 언어."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "검증된 리프팅 (Lifting)", "hash": "glossary-sec", "keywords": "검증된 리프팅 Verified Lifting Lifting 레거시 C99 영상 처리 루프를 파싱해 스텐실/포인트와이즈 중간 표현(IR)으로 분류하고, 최적화된 Halide 함수 및 스케줄 코드로 자동 변환한 뒤 수치 동치성(tier0..tier2 JIT 149.80 dB PSNR / MAE 0.000000, AOT Stage 4 ANF >44.1 dB, 12MP 전체 체인 43.53 dB)을 검증하는 컴파일 파이프라인."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "커널 융합 (Fusion)", "hash": "glossary-sec", "keywords": "커널 융합 Kernel Fusion Fusion 다단계 ISP 파이프라인에서 단계마다 전체 프레임을 DRAM에 읽고 쓰는 대신, 타일 단위로 L2 캐시/레지스터 안에서 생산자-소비자 단계를 바로 연결해 DRAM 트래픽을 13.8× 줄이는 기법(Tier 3)."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "DMA-BUF 제로카피 (DMA-BUF)", "hash": "glossary-sec", "keywords": "DMA-BUF 제로카피 DMA-BUF Zero-Copy DMA-BUF Linux 커널의 공유 물리 메모리 버퍼 핸들을 통해 CPU와 VideoCore VII GPU(Vulkan)가 동일한 메모리 페이지를 직접 매핑함으로써 호스트-디바이스 복사 지연(staging copy)을 제거하는 기법(Tier 4)."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "바이래터럴 그리드 (HDRnet Grid)", "hash": "glossary-sec", "keywords": "바이래터럴 그리드 Bilateral Grid HDRnet Grid 저해상도 입력에서 공간(x, y)×휘도(luma) 3차원 격자의 아핀 색 변환 계수를 추론한 뒤, 고해상도 가이드 맵으로 삼선형 보간(slicing)해 에지를 보존하며 실시간 국소 톤 매핑을 수행하는 구조."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "ZAP 트래커 (ZAP)", "hash": "glossary-sec", "keywords": "ZAP 트래커 Zero-Jitter Auto-Framing Tracker ZAP IMX500 센서 내 얼굴 검출(BlazeFace/SSD)과 CPU 보조 검출을 결합하고 EMA 스무딩(α=0.08)으로 4:3 뷰포트를 부드럽게 추적·크롭하는 터치-투-트랙 자동 프레이밍 엔진."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "컬러 필터 어레이 (CFA)", "hash": "glossary-sec", "keywords": "컬러 필터 어레이 Color Filter Array CFA 단일 광전 다이오드가 파장을 구분하지 못하는 한계를 극복하기 위해 각 픽셀 위에 배치하는 R, G, B 파장 선택성 광학 필터 격자."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "베이어 패턴 (Bayer)", "hash": "glossary-sec", "keywords": "베이어 패턴 Bayer Pattern Bayer 2×2 기본 단위 격자에 R 1개, G 2개(Gr, Gb), B 1개를 배치하는 표준 컬러 필터 어레이."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "테트라셀 (Tetracell)", "hash": "glossary-sec", "keywords": "테트라셀 Tetracell / Quad Bayer Tetracell 같은 색 필터를 2×2씩 묶어 4×4 기본 주기를 갖는 군집형 CFA. 저조도에서는 2×2 인접 픽셀을 합산(비닝)해 SNR을 높이고, 고조도에서는 리모자이킹으로 초고해상도를 복원한다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "헥사데카셀 (Hexadecacell)", "hash": "glossary-sec", "keywords": "헥사데카셀 Hexadecacell / 16-Cell CFA Hexadecacell 같은 색 필터를 4×4(16픽셀)씩 묶어 8×8 기본 주기를 갖는 초고화소(200 MP급) 모바일 센서용 군집형 컬러 필터 어레이."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "리모자이킹 (Remosaic)", "hash": "glossary-sec", "keywords": "리모자이킹 Remosaicing Remosaic Tetracell(4×4)이나 Hexadecacell(8×8)처럼 군집화된 비표준 CFA 출력을 표준 ISP가 처리할 수 있는 2×2 베이어 배열로 재배열·보간하는 전처리 과정."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "픽셀 언셔플 (PixelUnshuffle)", "hash": "glossary-sec", "keywords": "픽셀 언셔플 PixelUnshuffle PixelUnshuffle 공간 해상도를 r배 줄이는 대신(H×W×1 → (H/r)×(W/r)×r²) 같은 위상(phase)의 픽셀들을 채널 축으로 정확히 분리해 모으는 무손실 공간-채널 재배치 연산."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "픽셀 셔플 (PixelShuffle)", "hash": "glossary-sec", "keywords": "픽셀 셔플 PixelShuffle PixelShuffle 다채널 특징 맵의 채널들을 공간 격자로 펼쳐 해상도를 r배 키우는(Sub-pixel Convolution) 업샘플링 연산. 16채널 SE-Universal-CFA의 DemosaicPixelShuffleDecoder에서 사용된다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "최대 신호 대 잡음비 (PSNR)", "hash": "glossary-sec", "keywords": "최대 신호 대 잡음비 Peak Signal-to-Noise Ratio PSNR 원본 영상과 복원 영상 간의 평균 제곱 오차(MSE)를 로그 스케일(dB)로 나타낸 화질 지표. 값이 클수록 픽셀 단위 수치 오차가 적다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "지각 유사도 (LPIPS)", "hash": "glossary-sec", "keywords": "지각 유사도 Learned Perceptual Image Patch Similarity LPIPS 심층 신경망(VGG 등)의 중간 특징 맵 거리를 이용해 인간의 시각적 지각 차이를 측정하는 지표. 값이 작을수록(↓) 질감과 구조가 원본에 가깝다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "모델 압축 툴킷 (MCT)", "hash": "glossary-sec", "keywords": "모델 압축 툴킷 Model Compression Toolkit MCT Sony IMX500 센서 NPU 배포를 위해 Keras/PyTorch 부동소수점 모델을 대표 캘리브레이션 데이터셋(imx500_calib_frames) 기반으로 INT8 학습 후 양자화(PTQ)하는 프레임워크."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "헤일로 데이터플로 컴파일러 (Hailo DFC)", "hash": "glossary-sec", "keywords": "헤일로 데이터플로 컴파일러 Hailo Dataflow Compiler Hailo DFC ONNX 신경망 그래프를 파싱(translate_onnx_model)하고 실분포 캘리브레이션 텐서(.npy)로 INT8 양자화(optimize)한 뒤 Hailo-8 NPU용 .hef 바이너리로 컴파일하는 툴체인."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "모델 컨텍스트 프로토콜 서버 (MCP 서버)", "hash": "glossary-sec", "keywords": "모델 컨텍스트 프로토콜 서버 Model Context Protocol Server MCP 서버 tools/aicamera_mcp_server.py에 구현된 결정론적 에이전트 도구 서버. 환경 감지, 원격 벤치마크 실행, 드리프트 판정(diff_bench), 학습 런치 및 CSV 손실 파싱을 안전하게 노출한다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "IMX500 신경망 패키지 (RPK)", "hash": "glossary-sec", "keywords": "IMX500 신경망 패키지 IMX500 Neural Network Firmware Package RPK imxconv-tf가 생성한 packerOut.zip을 Raspberry Pi 5의 rpk_packager로 패키징한 최종 센서 NPU 펌웨어(.rpk). 카메라 시작 시 IMX500 온칩 SRAM으로 업로드된다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "헤일로 실행 포맷 (HEF)", "hash": "glossary-sec", "keywords": "헤일로 실행 포맷 Hailo Executable Format HEF Hailo Dataflow Compiler가 생성하는 Hailo-8 NPU 전용 바이너리(.hef). Stage B(0.97 ms)와 TAESD_ft(16.44 ms) 모델을 PCIe를 통해 고속 실행한다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "화이트박스 잠재 ISP (Comp-LSP · Comp-LSP 2.0)", "hash": "glossary-sec", "keywords": "화이트박스 잠재 ISP White-Box Computational LSP Comp-LSP · Comp-LSP 2.0 16채널 잠재 텐서(z₀ ∈ ℝ¹⁶)를 픽셀 공간으로 디코딩하지 않고, Class I 선형·Class II 비선형(1:4:1 심슨 구적법 & 3×3 할선 야코비안)·Class III 공간 커널 및 0-Net z₄ 직결 Pure 1-Step Zero-Encode OpenDB FluxSR(27.79 dB, 0.8745 SSIM, 0.0987 LPIPS)로 7단계 물리 ISP를 수행하는 아키텍처."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "1차 제트 번들 (J¹ = DC ⊕ AC)", "hash": "glossary-sec", "keywords": "1차 제트 번들 1st-Order Jet Bundle · First-Order Jet Bundle J¹ = DC ⊕ AC 16채널 잠재 벡터 z₀를 8×8 패치의 3차원 평균 색도 곡면 좌표(S_DC³)와 13차원 공간 고주파 에지·텍스처 미분(S_AC¹³)의 직합으로 분해해 비선형 ISP 연산을 다루는 기하학적 틀."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "1:4:1 심슨 구적법 (1:4:1 구적법)", "hash": "glossary-sec", "keywords": "1:4:1 심슨 구적법 1:4:1 Simpson Quadrature · 3-Point Gauss-Legendre Quadrature 1:4:1 구적법 오목한 감마 곡선 위에서 발생하는 젠센 부등식 분산 오차를 제거하기 위해 평균 c̄₀와 좌우 대칭 노드 c̄₀±δ(δ=√1.5·σ_AC) 세 지점에서 f_ISP를 평가해 1:4:1로 가중 평균하는 O(σ⁴) 수치 구적법(+3.60~+7.47 dB 패치 DC 이득)."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "할선 야코비안 (J_3×3)", "hash": "glossary-sec", "keywords": "할선 야코비안 Secant Jacobian · 3×3 Secant Jacobian J_3×3 선형 ISP 연산자(BLC·WB·CCM)와 비선형 감마 곡선의 중심 유한 차분 할선 기울기 (f_+ − f_-)/(2δ)를 연쇄 법칙으로 결합한 3×3 야코비안 행렬로, 13차원 AC 에지 부분공간의 채널 교차 색도와 암부 대비를 복원한다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "144차원 크로네커 외적 (z_AC ⊗ vec(J))", "hash": "glossary-sec", "keywords": "144차원 크로네커 외적 144-D Kronecker Outer Product · Kronecker Outer Product z_AC ⊗ vec(J) 잠재 AC 에지 특징과 평탄화된 9원소 야코비안 편차 vec(J_3×3 − I₃)의 외적으로 생성되는 144차원 쌍선형 특징 텐서. 프로베니우스 사상을 통해 16개 잠재 채널에 얽힌 색-기하 결합을 동시에 회전시킨다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "클래스 III 공간 커널 (Latent NR · EEH · LTM)", "hash": "glossary-sec", "keywords": "클래스 III 공간 커널 Class III Spatial Kernel Latent NR · EEH · LTM 픽셀 디코딩 없이 16채널 잠재 격자 위에서 패치 내 13D 르장드르 AC 사영기와 패치 간 3×3 유한차분 스텐실을 결합해 양방향 노이즈 억제(NR), 라플라시안 에지 강화(EEH), 로컬 톤 매핑(LTM)을 수행하는 Stage 5 연산자군."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "13차원 직교 AC 사영기 (Legendre Projector P_AC)", "hash": "glossary-sec", "keywords": "13차원 직교 AC 사영기 13D Orthonormal AC Projector Legendre Projector P_AC 3차원 평균색 부분공간(S_DC³)에 쌍직교하는 13차원 공간 주파수 부분공간(S_AC¹³ = Π_x^(3) ⊕ Π_y^(3) ⊕ Π_curv^(7))으로의 사영 연산자(P_AC = I₁₆ − P_DC)로, 패치 평균색을 보존한 채 방향성 기울기와 라플라시안 곡률만 선택 제어한다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "Zero-Encode OpenDB 플로우 사전 (Zero-Encode FluxSR)", "hash": "glossary-sec", "keywords": "Zero-Encode OpenDB 플로우 사전 Pure 1-Step Zero-Encode OpenDB FluxSR Zero-Encode FluxSR 화이트박스 Stage 4 0-Net 잠재 출력 z₄를 318.1 ms VAE 인코드·디코드 왕복과 보조망·부분공간 사영·게이팅 없이 FLUX.1-dev + FluxSR(FP8 DiT, τ_c=0.05)에 단 한 스텝으로 직접 통과시켜(ẑ = z₄ − τ_c·F_FluxSR(z₄, τ_c)) 잠재 아티팩트를 제거하고, 512² 10대 미학습 카메라 전 지표 만장일치 10/10 승리(27.37 → 27.79 dB · 0.8745 SSIM · 0.0987 LPIPS, −10.8% LPIPS)를 달성하는 Stage 6 연산."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "16채널 잠재 오토인코더 (FLUX.1 · TAEF1)", "hash": "glossary-sec", "keywords": "16채널 잠재 오토인코더 16-Channel VAE FLUX.1 · TAEF1 8×8×3(192) 픽셀 블록을 16차원 잠재 벡터 z ∈ ℝ¹⁶(3D 평균색 S_DC³ ⊕ 13D 에지·질감 S_AC¹³)으로 압축하는 현대 확산 비전 표준 잠재 인터페이스. SE-Universal-CFA와 Comp-LSP 2.0의 공통 타깃 다양체이다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "미분가능 역방향 3A 자동 튜닝 (Latent Inverse 3A)", "hash": "glossary-sec", "keywords": "미분가능 역방향 3A 자동 튜닝 Differentiable Inverse 3A Latent Inverse 3A 해석적 잠재 ISP 연산자를 통해 타깃 화질 손실의 기울기를 카메라 제어 파라미터(노출 게인·화이트밸런스·CCM·감마)로 직접 역전파함으로써 공정한 멀티코어 기준 픽셀 디코딩 루프 대비 290.8×(FLUX.1: 1.17 s vs 340.38 s; TAEF1: 34.7×) 빠르게 최적 3A를 수렴시키는 기법."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "모바일 E2E 버스트 ISP (Burst-ISP)", "hash": "glossary-sec", "keywords": "모바일 E2E 버스트 ISP Mobile E2E Burst ISP Burst-ISP 비루팅 SM8750 Android 공식 API 기반 독립형 모바일 파이프라인. 2입력 FiLM-free No-s2d BurstSR-Unified(1×/4×, QNN HTP FP16), Halide 21.0 raw2yuv SW ISP 및 오프라인 VOSR 2.0 정제를 통합한다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "서브 어퍼처 위상 증강 (SPA)", "hash": "glossary-sec", "keywords": "서브 어퍼처 위상 증강 Sub-Aperture Phase Augmentation SPA 2×2 Q-cell 공유 마이크로렌즈 PDAF의 비점수차/디포커스 및 CRA 틸트를 캘리브레이션 없이 환형 버터워스 커널로 물리 모사해 멀티프레임 리모자이크 모델의 4×4 에일리어싱과 디포커스 내성을 크게 높이는 기법."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "VOSR 2.0 (VOSR 2.0)", "hash": "glossary-sec", "keywords": "VOSR 2.0 Vision-Only 1-Step DiT Refinement VOSR 2.0 Qwen-Image-vae-2d, DINOv2-L 및 1.4B 1-Step LightningDiT로 구성된 비전 전용 생성형 초해상도·정제 모델. Halide raw2yuv 이후 YUV 웨이블릿 색도·톤 잠금과 결합해 임의 배율(1×–6.25×) 줌의 미세 질감을 복원하는 오프라인 기준 교사(Teacher) 단계로 활용한다."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "인센서 줌 (ISZ)", "hash": "glossary-sec", "keywords": "인센서 줌 In-Sensor Zoom ISZ 고화소 센서(예: 200MP Hexadeca 4×4) 중앙 영역을 비닝 없이 크롭하고 리모자이크·초해상도를 결합해 광학 줌에 근접한 화질을 얻는 스마트폰 줌 방식."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "무참조 격자·에지 지표 (SLI / NER)", "hash": "glossary-sec", "keywords": "무참조 격자·에지 지표 SLI and NER Artifact Metrics SLI / NER 격자 왜곡·디모자이크 아티팩트와 잔여 에일리어싱 에너지를 GT 없이 측정하는 SPA 평가 지표(SLI: 직선성/격자 왜곡 지수, NER: 정규화 에지/에일리어싱 비율)."}, {"type": "용어", "slug": "notes", "num": "08", "chTitle": "용어집 & 코드·문서 정합성 검증 노트", "title": "할라이드 raw2yuv ISP (raw2yuv ISP)", "hash": "glossary-sec", "keywords": "할라이드 raw2yuv ISP Halide BT.709 YUV444 SW ISP raw2yuv ISP OpenISP Stage 7–10을 계승해 3×3 CCM, 감마(2.2), Full-Range BT.709 YUV444 CSC, 3×3 Luma EEH 및 바이래터럴 Chroma NR을 단일 Halide 21.0 그래프로 실행하는 검증된 SW ISP 단계(NumPy 정본 대비 PSNR ≥ 60 dB)."}];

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
        <button class="sb-btn icon" id="sb-menu" type="button" aria-controls="sb-drawer" aria-expanded="false" aria-label="내비게이션 서랍">${ICON_MENU}</button>
        <a class="sb-logo" href="${href("")}">${LOGO}<span>AICAMERA <small>연구 포털</small></span></a>
      </div>
      <div class="book-search">
        <svg class="book-search-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>
        <input type="search" aria-label="챕터·논문·용어 검색" placeholder="통합 검색 (예: SA8, Halide, FluxSR)" autocomplete="off">
        <div class="book-search-results" aria-live="polite"></div>
      </div>
      <div class="book-nav-right">
        <a class="sb-btn series-link" href="${href("notes")}#glossary-sec" title="용어집 & 검증 노트"><span>용어집 · 검증</span></a>
        <button class="sb-iconbtn sb-lang-toggle" id="sb-lang-btn" title="한국어 정본 · Click to switch to English (EN)"><span class="lg-on">KO</span><span class="lg-dim">/</span><span class="lg-dim">EN</span></button>
        <button class="sb-btn icon" id="sb-theme" type="button" aria-label="테마 전환"></button>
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
        .map((c) => ({ type: "챕터", title: c.title, slug: c.slug, num: c.num, chTitle: c.title, hash: "" }));
      const paperMatches = PAPERS.filter((p) => includesWords([p.num, p.title, p.keywords].join(" ")))
        .map((p) => ({ type: "논문", title: p.title, num: p.num, chTitle: "Papers", file: p.file }));
      const detailMatches = PREBUILT_SEARCH.filter((e) => includesWords(e.title + " " + (e.keywords || "")));
      const matches = [
        ...paperMatches.slice(0, 4),
        ...chapterMatches.slice(0, 4),
        ...detailMatches.filter((e) => e.type === "섹션").slice(0, 6),
        ...detailMatches.filter((e) => e.type === "시뮬레이터").slice(0, 5),
        ...detailMatches.filter((e) => e.type === "용어").slice(0, 4),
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
        empty.textContent = "검색 결과가 없습니다";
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
    drawer.setAttribute("aria-label", "내비게이션 서랍");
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
    drawer.innerHTML = `<h4>AICAMERA · 2대 주제 × 3편 가이드북</h4>
    <ul class="sb-chlist">
      <li><a href="${href("")}" class="${(!curSlug && !isPaperPage) ? "active" : ""}"${(!curSlug && !isPaperPage) ? ' aria-current="page"' : ""}><span class="num">00</span><span>홈 · 전체 아키텍처 로드맵</span></a></li>
      ${introCh ? `<li><a href="${href(introCh.slug)}" class="${introCh.slug === curSlug ? "active" : ""}"${introCh.slug === curSlug ? ' aria-current="page"' : ""}><span class="num">${introCh.num}</span><span>${introCh.title}</span></a></li>` : ""}
    </ul>
    ${STREAMS.map(renderStreamDrawer).join("")}
    ${appCh ? `<ul class="sb-chlist"><li><a href="${href(appCh.slug)}" class="${appCh.slug === curSlug ? "active" : ""}"${appCh.slug === curSlug ? ' aria-current="page"' : ""}><span class="num">${appCh.num}</span><span>${appCh.title}</span></a></li></ul>` : ""}
    <h4 class="sb-drawer-sep">기술 리포트 허브 (2 × 3편)</h4>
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
          link.title = "이 시뮬레이터 링크";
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
        bc.setAttribute("aria-label", "현재 위치 경로");
        if (curStream) {
          bc.innerHTML = `<ol>
            <li><a href="${href("")}">홈</a></li>
            <li><a href="${href("")}#${curStream.id}">${curStream.short_title} (3)</a></li>
            <li><a href="${href(curMeta.slug)}" aria-current="page">${curMeta.sub} · Ch.${curMeta.num} ${curMeta.short}</a></li>
          </ol>`;
        } else {
          bc.innerHTML = `<ol>
            <li><a href="${href("")}">홈</a></li>
            <li><a href="${href(curMeta.slug)}" aria-current="page">Ch.${curMeta.num} ${curMeta.short}</a></li>
          </ol>`;
        }
        main.prepend(bc);

        if (curStream) {
          const siblings = CHAPTERS.filter((c) => c.stream === curStream.key);
          const otherFirst = otherStream ? CHAPTERS.find((c) => c.stream === otherStream.key) : null;
          const strip = document.createElement("nav");
          strip.className = `sb-stream-strip stream-${curStream.accent}`;
          strip.setAttribute("aria-label", "동일 연구 스트림 세부 챕터");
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
        (prev ? `<a class="prev" href="${href(prev.slug)}"><small>← 이전 · ${pagerMeta(prev)}</small>${prev.title}</a>` : `<a class="prev" href="${href("")}"><small>← 처음으로</small>홈 · 전체 아키텍처 로드맵</a>`) +
        (next ? `<a class="next" href="${href(next.slug)}"><small>다음 · ${pagerMeta(next)} →</small>${next.title}</a>` : "");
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
    foot.innerHTML = `AICAMERA 인터랙티브 아키텍처 가이드북 · <code>docs/build_spec_portal.py</code> 로 생성 · build 2027-01-03 00:53 · commit <code>a05f557</code><br>모든 벤치마크 수치는 저장소 JSON 정본에서, ISP·3A 기본값은 C99 헤더에서 빌드 시 자동 추출 및 검증됩니다.`;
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
        a.title = "저장소 경로 (클릭 시 복사): " + rel;
        a.style.cursor = "copy";
        const copyPath = (ev) => {
          if (ev.type === "keydown" && ev.key !== "Enter" && ev.key !== " ") return;
          ev.preventDefault();
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(rel).then(() => {
              const prev = a.textContent;
              a.textContent = "✓ 복사됨";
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
