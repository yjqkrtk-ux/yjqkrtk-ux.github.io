window.BOOK_GLOSSARY = {
  "version": 1,
  "generated_by": "docs/build_spec_portal.py",
  "terms": [
    {
      "ko": "관심사 분리 헌장",
      "en": "Separation of Concerns Charter",
      "abbr": "SoC",
      "def": "GoogleDrive 마스터 워크스페이스에서 연구·개발 코드는 Development/, 학술·이력서·행정 문서는 Documents/, 평생 미디어 원본은 Photos/로 엄격히 격리하는 제1 운영 원칙.",
      "chapters": [
        "overview",
        "notes"
      ]
    },
    {
      "ko": "단일 진실 공급원",
      "en": "Single Source of Truth",
      "abbr": "SSOT",
      "def": "가이드북의 모든 파라미터, 수식 상수, 파일 경로를 수기 복제하지 않고 빌드 시점에 실제 Python/C++/MATLAB/JSON/Markdown 소스에서 직접 파싱·검증하는 원칙.",
      "chapters": [
        "overview",
        "notes"
      ]
    },
    {
      "ko": "서브모듈 모노레포",
      "en": "28-Submodule Research Monorepo",
      "abbr": "GitSubmodule",
      "def": "Development/ 루트의 .gitmodules를 통해 KAIST 핵심 연구(Theme 1 WPT·OLEV 11개, Theme 2 바이오·DRL 17개)의 28개 독립 Git 저장소를 동기화하는 구조.",
      "chapters": [
        "overview",
        "notes"
      ]
    },
    {
      "ko": "심층 강화학습 서열 정렬",
      "en": "Deep Reinforcement Learning Sequence Alignment",
      "abbr": "DQNAlign",
      "def": "전역 DP O(N1·N2) 대신 고정 크기 국소 부분정렬 창(window_size)만 관측하며 매 스텝 정방향(0)·삽입(1)·결실(2) 행동을 선택해 선형 시간 O(L)에 정렬 경로를 추적하는 프레임워크 (IEEE OJEMB 2021).",
      "chapters": [
        "bio",
        "overview"
      ]
    },
    {
      "ko": "마르코프 결정 과정",
      "en": "Markov Decision Process",
      "abbr": "MDP",
      "def": "서열 정렬 위치 (x, y)를 상태, 국소 윈도우 원-핫 텐서를 관측, 이동 방향 a∈{0,1,2}를 행동, 매칭/불일치/인델 점수를 보상으로 정의한 수학적 의사결정 모델.",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "Dueling Double DQN",
      "en": "Dueling Double Deep Q-Network",
      "abbr": "D3QN",
      "def": "상태 가치 V(s)와 이점 A(s,a) 스트림을 분리해 Q값을 결합하고, 행동 선택(mainQN)과 가치 평가(targetQN)를 분리해 과대추정을 억제하는 심층 강화학습 아키텍처.",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "Exact Match Skip",
      "en": "Exact Match Fast-Forward Heuristic",
      "abbr": "Skip",
      "def": "현재 정렬 좌표 이후 두 서열의 부분 문자열이 정확히 일치하는 구간에서는 신경망 추론을 건너뛰고 대각선 방향으로 즉시 전진하여 추론 속도를 수십 배 가속하는 기법.",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "지퍼 정렬",
      "en": "Zipper Alignment",
      "abbr": "Zipper",
      "def": "다중 서열 정렬(MSA)에서 프로필 간 국소 윈도우를 지퍼처럼 맞물려 단계적으로 병합하는 DQNAlign 확장 알고리즘.",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "Seed-and-Extend",
      "en": "Seed-and-Extend Genomic Mining",
      "abbr": "REminerII",
      "def": "고정 길이 WORD_SIZE(14bp) 시드 해싱 및 허용 오차(ALLOW_SIZE=1) 필터링 후 양방향 Greedy X-drop 확장으로 염색체 규모의 반복서열(RE)을 고속 탐색하는 C++ 알고리즘.",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "2비트 뉴클레오타이드 패킹",
      "en": "2-Bit Nucleotide Bit-Packing",
      "abbr": "2-Bit",
      "def": "A, C, G, T 염기를 각각 2비트로 부호화해 1바이트당 4개 염기를 저장하고 비트 연산으로 역상보 서열(Reverse Complement)을 고속 처리하는 기법.",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "Jukes-Cantor 진화 거리",
      "en": "Jukes-Cantor Evolutionary Distance",
      "abbr": "JC69",
      "def": "관측된 염기 치환 비율 p로부터 다중 치환(Multiple Hits)을 보정해 실제 진화 거리 d = -3/4 ln(1 - 4/3 p)를 추정하는 계통발생 모델.",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "신경망 공진화 상호정보",
      "en": "Neural Mutual Information Coevolution",
      "abbr": "NMI",
      "def": "단백질 다중서열정렬(MSA)에서 잔기 쌍 간 공진화 신호를 신경망으로 추정하여 3차원 접촉 맵을 예측하는 기법.",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "바이오마커 특징 선택",
      "en": "Cancer Biomarker Feature Selection",
      "abbr": "REDNN",
      "def": "고차원 유전자 발현/반복서열 행렬에서 F-통계량, 상호정보량, 결정트리 중요도로 핵심 마커를 추려 암 위험도를 분류하는 파이프라인 (US 2019/0385696 A1).",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "공진 유도 무선전력전송",
      "en": "Resonant Inductive Wireless Power Transfer",
      "abbr": "3D WPT",
      "def": "송신 코일과 수신 코일 간 자기 공진 결합을 이용해 수 미터 거리에서 최대 1 kW급 전력을 무선 전달하는 시스템.",
      "chapters": [
        "wpt",
        "overview"
      ]
    },
    {
      "ko": "Tsai 카메라 캘리브레이션",
      "en": "Tsai Two-Stage Camera Calibration",
      "abbr": "Tsai 11-DoF",
      "def": "방사 왜곡에 불변인 반경 방향 평행성 제약(RAC)으로 외부 회전·평행이동 파라미터를 먼저 구한 뒤 초점거리와 왜곡 계수 κ1을 2단계로 추정하는 11자유도 보정 알고리즘.",
      "chapters": [
        "wpt"
      ]
    },
    {
      "ko": "양안 3D 광선 삼각측량",
      "en": "Binocular Skew-Ray Midpoint Triangulation",
      "abbr": "3D Stereo",
      "def": "두 대의 보정된 카메라 광학 중심에서 투사된 3차원 광선(Ray) 사이의 최단 수직선분 중점을 계산해 수신기/인체의 3D 월드 좌표 (X,Y,Z)를 복원하는 기법.",
      "chapters": [
        "wpt"
      ]
    },
    {
      "ko": "멀티모달 에지 안전 인터록",
      "en": "Multimodal Edge Vision Safety Interlock",
      "abbr": "WPT-Safety",
      "def": "RGB SSD 객체 검출(Coral EdgeTPU)과 FLIR Lepton 장파장 적외선(LWIR) 80×60 열화상 온도 임계값을 결합해 충전 금지 구역 내 인체 진입 시 송신 전력을 즉시 차단하는 기술 (US 12,496,917 B2).",
      "chapters": [
        "wpt",
        "overview"
      ]
    },
    {
      "ko": "FLIR Lepton 열화상",
      "en": "FLIR Lepton Long-Wave Infrared Sensor",
      "abbr": "LWIR",
      "def": "8~14 μm 파장 대역의 복사열을 80×60 해상도로 감지해 조도 변화나 마네킹 오검출 없이 실제 인체 체온을 판별하는 열화상 센서.",
      "chapters": [
        "wpt"
      ]
    },
    {
      "ko": "Coral EdgeTPU",
      "en": "Google Coral Edge Tensor Processing Unit",
      "abbr": "EdgeTPU",
      "def": "INT8 양자화된 MobileNet SSD V1/V2 텐서플로 라이트 모델을 수 밀리초 내에 추론하는 저전력 USB/SoM 신경망 가속기.",
      "chapters": [
        "wpt"
      ]
    },
    {
      "ko": "주행중 무선충전 전기버스",
      "en": "On-Line Electric Vehicle",
      "abbr": "OLEV",
      "def": "도로 매설 급전 세그먼트로부터 85 kHz 자기장을 통해 주행 또는 정차 중 무선으로 전력을 공급받는 KAIST 개발 전기버스 시스템.",
      "chapters": [
        "wpt"
      ]
    },
    {
      "ko": "UTM 좌표 변환",
      "en": "Universal Transverse Mercator Projection",
      "abbr": "UTM",
      "def": "WGS84 위경도 좌표를 미터(m) 단위의 2차원 평면 직교 좌표로 투영하여 차량 주행 거리, 속도, 급전소 접근 반경을 정밀 계산하는 측지 좌표계.",
      "chapters": [
        "wpt"
      ]
    },
    {
      "ko": "동시 무선 정보 및 전력 전송",
      "en": "Simultaneous Wireless Information and Power Transfer",
      "abbr": "SWIPT",
      "def": "동일한 RF 신호를 전력 수확(Energy Harvesting)과 정보 복조(Information Decoding)에 동시 활용하며 시간 전환(TS) 또는 전력 분할(PS) 비율을 최적화하는 기술.",
      "chapters": [
        "wpt"
      ]
    }
  ]
};
