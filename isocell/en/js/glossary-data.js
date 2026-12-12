window.BOOK_GLOSSARY = {
  "version": 1,
  "generated_by": "docs/build_isocell_portal.py",
  "terms": [
    {
      "ko": "Remosaic (Non-Bayer to Bayer Conversion)",
      "en": "Remosaic Algorithm",
      "abbr": "Remosaic",
      "def": "Algorithmic conversion of non-Bayer multi-cell color filter arrays (Tetrapixel 2×2 · Nonapixel 3×3 · Tetra²pixel 4×4) into a standard 2×2 Bayer (RGGB) pattern required by the Camera ISP for 200MP/108MP/50MP capture and 2×/4× lossless In-Sensor Zoom.",
      "chapters": [
        "isocell_sensors",
        "e2e_remosaic"
      ]
    },
    {
      "ko": "Tetrapixel (2×2 4-Cell CFA)",
      "en": "4-Cell Adaptive Pixel Binning",
      "abbr": "Tetrapixel",
      "def": "Samsung ISOCELL adaptive pixel technology supporting both 4-pixel binning and 2×2 remosaic modes, deployed across 50MP sensor families including ISOCELL JN1, JN5, JNP, and GN9.",
      "chapters": [
        "isocell_sensors",
        "e2e_remosaic"
      ]
    },
    {
      "ko": "Nonapixel (3×3 9-Cell CFA)",
      "en": "9-Cell Adaptive Pixel Binning",
      "abbr": "Nonapixel",
      "def": "9-cell adaptive pixel architecture switching between 3×3 pixel binning and 3×3 remosaic modes across multiple resolution targets, featured on 108MP sensors such as ISOCELL HM6.",
      "chapters": [
        "isocell_sensors",
        "e2e_remosaic"
      ]
    },
    {
      "ko": "Tetra²pixel (4×4 Hexadeca CFA)",
      "en": "16-Cell Adaptive Pixel Binning",
      "abbr": "Tetra²pixel",
      "def": "Samsung's 16-cell (4×4) non-Bayer architecture supporting three modes: 4×4 binning (12.5MP low-light), 2×2 remosaic (50MP / 8K video), and 4×4 remosaic (200MP full-res & 2×/4× In-Sensor Zoom) across HP2, HP3, HP9, and HP5.",
      "chapters": [
        "isocell_sensors"
      ]
    },
    {
      "ko": "In-Sensor Zoom (2× / 4× Lossless Crop)",
      "en": "Optical-Quality Sensor-Crop Zoom",
      "abbr": "ISZ",
      "def": "Sensor-center high-resolution crop paired with remosaicing to deliver 2× and 4× lossless zoom clarity far sharper than conventional digital crop zoom (up to 12× when combined with a 3× telephoto lens).",
      "chapters": [
        "isocell_sensors",
        "e2e_remosaic"
      ]
    },
    {
      "ko": "QMSC (AI 4×4 Q-Cell Remosaic)",
      "en": "In-Sensor AI 4×4 Q-Cell Remosaic",
      "abbr": "QMSC",
      "def": "AI-based 4×4 Q-cell Remosaic algorithm deployed in-sensor on ISOCELL HP2 (0.6µm, 200MP), enabling 200MP full-res capture and lossless 12MP 4× In-Sensor Zoom on Samsung Galaxy S23 Ultra.",
      "chapters": [
        "isocell_sensors"
      ]
    },
    {
      "ko": "DL BPC → DL QMSC Full-Stack Sensor ISP",
      "en": "Deep Learning BPC to QMSC Stack",
      "abbr": "DL BPC–QMSC",
      "def": "Full-stack deep-learning sensor ISP algorithms spanning sub-micron defect compensation (DL BPC) through non-Bayer array reconstruction (DL QMSC) across 50MP, 100MP+, and 200MP sensors.",
      "chapters": [
        "isocell_sensors",
        "e2e_remosaic"
      ]
    },
    {
      "ko": "E2E AI Remosaic",
      "en": "End-to-End 200MP S/W ISP Turn-Key Platform",
      "abbr": "E2E AI RMSC",
      "def": "Samsung's parallelized E2E S/W ISP solution that executes Remosaic and Camera ISP concurrently across CPU/GPU/NPU/ISP, eliminating intermediate memory buffer access and accelerating 200MP cfa2yuv capture by up to 3× (3s → 1s @ SM8550, <2s).",
      "chapters": [
        "e2e_remosaic"
      ]
    },
    {
      "ko": "Heterogeneous SoC Parallelization",
      "en": "CPU / GPU / NPU / ISP Pipeline Distribution",
      "abbr": "HetSoC",
      "def": "Partitioning and scheduling DL Remosaic and S/W ISP stages concurrently across mobile CPU, GPU, NPU, and H/W ISP engines across Qualcomm Snapdragon, MediaTek Dimensity, and Samsung Exynos platforms.",
      "chapters": [
        "e2e_remosaic"
      ]
    }
  ]
};
