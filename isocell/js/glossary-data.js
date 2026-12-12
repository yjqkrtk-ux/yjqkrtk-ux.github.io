window.BOOK_GLOSSARY = {
  "version": 1,
  "generated_by": "docs/build_isocell_portal.py",
  "terms": [
    {
      "ko": "리모자이크 (Remosaic)",
      "en": "Non-Bayer to Bayer Conversion",
      "abbr": "Remosaic",
      "def": "Non-Bayer 멀티셀 컬러 필터 배열(Tetrapixel 2×2 · Nonapixel 3×3 · Tetra²pixel 4×4)을 표준 Camera ISP가 처리할 수 있는 2×2 Bayer (RGGB) 배열로 재배열·복원하여 200MP/108MP/50MP 풀해상도 촬영 및 2×/4× 무손실 인센서 줌을 가능하게 하는 핵심 알고리즘.",
      "chapters": [
        "isocell_sensors",
        "e2e_remosaic"
      ]
    },
    {
      "ko": "Tetrapixel (2×2 4-Cell CFA)",
      "en": "4-Cell Adaptive Pixel Binning",
      "abbr": "Tetrapixel",
      "def": "4개의 인접 픽셀(2×2)을 결합하는 픽셀 비닝과 2×2 리모자이크 2가지 모드를 지원하는 삼성 ISOCELL의 기본 적응형 픽셀 기술로, JN1 · JN5 · JNP · GN9 등 50MP 센서 라인업에 적용된다.",
      "chapters": [
        "isocell_sensors",
        "e2e_remosaic"
      ]
    },
    {
      "ko": "Nonapixel (3×3 9-Cell CFA)",
      "en": "9-Cell Adaptive Pixel Binning",
      "abbr": "Nonapixel",
      "def": "9개의 인접 픽셀(3×3)을 하나로 결합하는 픽셀 비닝과 3×3 리모자이크 모드를 오가며 다양한 해상도를 구현하는 108MP급 기술로, ISOCELL HM6 등의 센서에 탑재된다.",
      "chapters": [
        "isocell_sensors",
        "e2e_remosaic"
      ]
    },
    {
      "ko": "Tetra²pixel (4×4 Hexadeca CFA)",
      "en": "16-Cell Adaptive Pixel Binning",
      "abbr": "Tetra²pixel",
      "def": "4×4 = 16개 인접 픽셀을 공유해 4×4 비닝(12.5MP 저조도), 2×2 리모자이크(50MP / 8K 영상), 4×4 리모자이크(200MP 풀해상도 및 2×/4× 무손실 인센서 줌) 3가지 모드를 모두 지원하는 HP2 · HP3 · HP9 · HP5 핵심 구조.",
      "chapters": [
        "isocell_sensors"
      ]
    },
    {
      "ko": "인센서 줌 (In-Sensor Zoom)",
      "en": "Lossless 2× / 4× Sensor-Crop Zoom",
      "abbr": "ISZ",
      "def": "초고화소 센서 중앙부를 크롭한 뒤 Remosaic을 적용해 디지털 줌 열화 없이 선명한 2×/4× 무손실 줌 화질을 구현하는 기술(3× 망원 결합 시 최대 12× 구현).",
      "chapters": [
        "isocell_sensors",
        "e2e_remosaic"
      ]
    },
    {
      "ko": "QMSC (AI 4×4 Q-Cell Remosaic)",
      "en": "In-Sensor AI 4×4 Q-Cell Remosaic",
      "abbr": "QMSC",
      "def": "ISOCELL HP2 (0.6µm, 200MP) 센서 내부에 탑재된 AI 기반 4×4 Q-cell Remosaic 알고리즘으로, Galaxy S23 Ultra 메인 카메라의 200MP 촬영 및 12MP 4× 인센서 줌 모드를 구현한 핵심 기술.",
      "chapters": [
        "isocell_sensors"
      ]
    },
    {
      "ko": "DL BPC → DL QMSC 풀스택 센서 ISP",
      "en": "Deep Learning BPC to QMSC Stack",
      "abbr": "DL BPC–QMSC",
      "def": "초미세 픽셀의 불량 화소를 보정하는 딥러닝 기반 DL BPC부터 논베이어 배열을 복원하는 DL QMSC까지 아우르는 풀스택 센서 ISP 알고리즘 계층(50MP · 100MP+ · 200MP 전반 적용).",
      "chapters": [
        "isocell_sensors",
        "e2e_remosaic"
      ]
    },
    {
      "ko": "E2E AI Remosaic",
      "en": "End-to-End 200MP S/W ISP Turn-Key Platform",
      "abbr": "E2E AI RMSC",
      "def": "RAW → Remosaic → DRAM 버퍼 → S/W ISP 직렬 구조를 해체하고 DL Remosaic과 통합 S/W ISP(RAW2YUV: Demosaic · NR · Color · Tone · EE)를 이기종 SoC(CPU/GPU/NPU) 상에서 병렬 실행하여 중간 메모리 버퍼 접근을 제거하고 YUV2JPG까지 2초 미만(3s → 1s @ SM8550, 최대 3배 가속)으로 처리하는 턴키 플랫폼.",
      "chapters": [
        "e2e_remosaic"
      ]
    },
    {
      "ko": "이기종 SoC 병렬화",
      "en": "CPU / GPU / NPU S/W ISP Distribution",
      "abbr": "HetSoC",
      "def": "Qualcomm Snapdragon, MediaTek Dimensity, Samsung Exynos 모바일 AP의 CPU, GPU, NPU에 DL Remosaic과 통합 S/W ISP(RAW2YUV: Demosaic · NR · Color · Tone · EE) → YUV2JPG 파이프라인을 분할·스케줄링하여 병렬 실행하는 아키텍처.",
      "chapters": [
        "e2e_remosaic"
      ]
    }
  ]
};
