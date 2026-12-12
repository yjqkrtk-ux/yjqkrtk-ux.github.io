/* ==========================================================================
   Workspace & KAIST Grad Works Guidebook — SensorBook Runtime
   ========================================================================== */
(function () {
  const SB = (window.SB = window.SB || {});
  const DOC_LANG = document.documentElement.lang === "en" ? "en" : "ko";

  SB.CHAPTERS = [
  {
    "slug": "overview",
    "num": "01",
    "title": "KAIST 연구 아키텍처 & 논문·특허 총괄",
    "desc": "KAIST 석·박사 통합과정 연구 모노레포(Theme 1 3D WPT·OLEV 11개 서브모듈, Theme 2 바이오·심층강화학습 17개 서브모듈)와 1저자 IEEE 논문 4편·등록특허 패밀리 계보를 총괄합니다.",
    "tags": [
      "KAIST Ph.D.",
      "28 Submodules",
      "sim"
    ]
  },
  {
    "slug": "bio",
    "num": "02",
    "title": "심층 강화학습 서열 정렬 (DQNAlign) & 고속 유전체 마이닝",
    "desc": "전역 DP O(N1·N2) 장벽을 국소 슬라이딩 윈도우 MDP와 Dueling Double DQN + Exact Match Skip으로 돌파한 박사학위 핵심 파이프라인(IEEE OJEMB)과 REminerII·REDNN을 다룹니다.",
    "tags": [
      "DQNAlign",
      "REminerII",
      "sim"
    ]
  },
  {
    "slug": "wpt",
    "num": "03",
    "title": "3D 공진 무선전력전송 · 에지 비전 안전 제어 & OLEV 텔레매틱스",
    "desc": "Tsai 11-DoF 핀홀 캘리브레이션과 양안 3D 광선 삼각측량, FLIR Lepton 열화상·Coral EdgeTPU 기반 인체 감지 차단(US 12,496,917 B2), 85kHz OLEV 텔레매틱스를 분석합니다.",
    "tags": [
      "US 12,496,917 B2",
      "3d",
      "sim"
    ]
  },
  {
    "slug": "notes",
    "num": "04",
    "title": "용어집 & 코드·논문·특허 정합성 검증 노트",
    "desc": "KAIST 연구 코드와 논문·특허 서술 간 정합성 감사 노트, Single-Source-of-Truth 자동 검증 파이프라인, 핵심 용어 인터랙티브 사전을 제공합니다.",
    "tags": [
      "정합성 감사",
      "용어집"
    ]
  }
];

  const PREBUILT_SEARCH = [{"type": "섹션", "slug": "overview", "num": "01", "chTitle": "KAIST 연구 아키텍처 & 논문·특허 총괄", "title": "KAIST 박사 연구 아키텍처 토폴로지 (2 Core Themes · 28 Submodules)", "hash": "sec-pillars", "keywords": "KAIST 연구 아키텍처 & 논문·특허 총괄 KAIST 박사 연구 아키텍처 토폴로지 (2 Core Themes · 28 Submodules) sec-pillars"}, {"type": "섹션", "slug": "overview", "num": "01", "chTitle": "KAIST 연구 아키텍처 & 논문·특허 총괄", "title": "핵심 2대 연구 테마 비교 매트릭스 (Theme 2 · Theme 1)", "hash": "sec-themes", "keywords": "KAIST 연구 아키텍처 & 논문·특허 총괄 핵심 2대 연구 테마 비교 매트릭스 (Theme 2 · Theme 1) sec-themes"}, {"type": "섹션", "slug": "overview", "num": "01", "chTitle": "KAIST 연구 아키텍처 & 논문·특허 총괄", "title": "인터랙티브 시뮬레이터 · 28-Submodule 탐색기", "hash": "sec-sim-submodules", "keywords": "KAIST 연구 아키텍처 & 논문·특허 총괄 인터랙티브 시뮬레이터 · 28-Submodule 탐색기 sec-sim-submodules"}, {"type": "섹션", "slug": "overview", "num": "01", "chTitle": "KAIST 연구 아키텍처 & 논문·특허 총괄", "title": "학위논문 · 국제학술지 · 한/미 특허 매핑 (Academic Lineage & Direct Links)", "hash": "sim-submodules", "keywords": "KAIST 연구 아키텍처 & 논문·특허 총괄 학위논문 · 국제학술지 · 한/미 특허 매핑 (Academic Lineage & Direct Links) sim-submodules"}, {"type": "섹션", "slug": "overview", "num": "01", "chTitle": "KAIST 연구 아키텍처 & 논문·특허 총괄", "title": "핵심 정리 · Chapter 01", "hash": "summary", "keywords": "KAIST 연구 아키텍처 & 논문·특허 총괄 핵심 정리 · Chapter 01 summary"}, {"type": "시뮬레이터", "slug": "overview", "num": "01", "chTitle": "KAIST 연구 아키텍처 & 논문·특허 총괄", "title": "28-Submodule Architecture & Language Stack Explorer", "hash": "sim-submodules", "keywords": "시뮬레이터 simulator 28-Submodule Architecture & Language Stack Explorer sim-submodules"}, {"type": "섹션", "slug": "bio", "num": "02", "chTitle": "심층 강화학습 서열 정렬 (DQNAlign) & 고속 유전체 마이닝", "title": "전역 동적계획법의 한계와 국소 슬라이딩 윈도우 MDP 정식화", "hash": "sec-mdp", "keywords": "심층 강화학습 서열 정렬 (DQNAlign) & 고속 유전체 마이닝 전역 동적계획법의 한계와 국소 슬라이딩 윈도우 MDP 정식화 sec-mdp"}, {"type": "섹션", "slug": "bio", "num": "02", "chTitle": "심층 강화학습 서열 정렬 (DQNAlign) & 고속 유전체 마이닝", "title": "Dueling Double DQN & Depthwise Separable Conv 아키텍처", "hash": "sec-ddqn", "keywords": "심층 강화학습 서열 정렬 (DQNAlign) & 고속 유전체 마이닝 Dueling Double DQN & Depthwise Separable Conv 아키텍처 sec-ddqn"}, {"type": "섹션", "slug": "bio", "num": "02", "chTitle": "심층 강화학습 서열 정렬 (DQNAlign) & 고속 유전체 마이닝", "title": "인터랙티브 시뮬레이터 · DQNAlign 슬라이딩 윈도우 & Exact-Skip", "hash": "sec-sim-dqnalign", "keywords": "심층 강화학습 서열 정렬 (DQNAlign) & 고속 유전체 마이닝 인터랙티브 시뮬레이터 · DQNAlign 슬라이딩 윈도우 & Exact-Skip sec-sim-dqnalign"}, {"type": "섹션", "slug": "bio", "num": "02", "chTitle": "심층 강화학습 서열 정렬 (DQNAlign) & 고속 유전체 마이닝", "title": "고속 반복서열 마이닝 (REminerII · PixelRE) 및 MFC 시각화 스위트", "hash": "sim-dqnalign", "keywords": "심층 강화학습 서열 정렬 (DQNAlign) & 고속 유전체 마이닝 고속 반복서열 마이닝 (REminerII · PixelRE) 및 MFC 시각화 스위트 sim-dqnalign"}, {"type": "섹션", "slug": "bio", "num": "02", "chTitle": "심층 강화학습 서열 정렬 (DQNAlign) & 고속 유전체 마이닝", "title": "인터랙티브 시뮬레이터 · REminerII & PixelRE 닷플롯 시드 확장", "hash": "sec-sim-reminer", "keywords": "심층 강화학습 서열 정렬 (DQNAlign) & 고속 유전체 마이닝 인터랙티브 시뮬레이터 · REminerII & PixelRE 닷플롯 시드 확장 sec-sim-reminer"}, {"type": "섹션", "slug": "bio", "num": "02", "chTitle": "심층 강화학습 서열 정렬 (DQNAlign) & 고속 유전체 마이닝", "title": "암 질환 바이오마커 분류기 (REDNN · RERNN) 및 집단 유전체학", "hash": "sim-reminer", "keywords": "심층 강화학습 서열 정렬 (DQNAlign) & 고속 유전체 마이닝 암 질환 바이오마커 분류기 (REDNN · RERNN) 및 집단 유전체학 sim-reminer"}, {"type": "섹션", "slug": "bio", "num": "02", "chTitle": "심층 강화학습 서열 정렬 (DQNAlign) & 고속 유전체 마이닝", "title": "핵심 정리 · Chapter 02", "hash": "summary", "keywords": "심층 강화학습 서열 정렬 (DQNAlign) & 고속 유전체 마이닝 핵심 정리 · Chapter 02 summary"}, {"type": "시뮬레이터", "slug": "bio", "num": "02", "chTitle": "심층 강화학습 서열 정렬 (DQNAlign) & 고속 유전체 마이닝", "title": "Needleman-Wunsch DP Grid vs. DQNAlign Sliding Window & Exact-Skip", "hash": "sim-dqnalign", "keywords": "시뮬레이터 simulator Needleman-Wunsch DP Grid vs. DQNAlign Sliding Window & Exact-Skip sim-dqnalign"}, {"type": "시뮬레이터", "slug": "bio", "num": "02", "chTitle": "심층 강화학습 서열 정렬 (DQNAlign) & 고속 유전체 마이닝", "title": "REminerII Seed-and-Extend & PixelRE Multi-Scale Dot-Plot", "hash": "bio-dqn-readout", "keywords": "시뮬레이터 simulator REminerII Seed-and-Extend & PixelRE Multi-Scale Dot-Plot bio-dqn-readout"}, {"type": "섹션", "slug": "wpt", "num": "03", "chTitle": "3D 공진 무선전력전송 · 에지 비전 안전 제어 & OLEV 텔레매틱스", "title": "멀티모달 비전 기반 3D 무선전력전송 & OLEV 통합 아키텍처", "hash": "sec-wpt-arch", "keywords": "3D 공진 무선전력전송 · 에지 비전 안전 제어 & OLEV 텔레매틱스 멀티모달 비전 기반 3D 무선전력전송 & OLEV 통합 아키텍처 sec-wpt-arch"}, {"type": "섹션", "slug": "wpt", "num": "03", "chTitle": "3D 공진 무선전력전송 · 에지 비전 안전 제어 & OLEV 텔레매틱스", "title": "Tsai 카메라 캘리브레이션 및 양안 3D 광선 삼각측량 수학적 유도", "hash": "sec-tsai", "keywords": "3D 공진 무선전력전송 · 에지 비전 안전 제어 & OLEV 텔레매틱스 Tsai 카메라 캘리브레이션 및 양안 3D 광선 삼각측량 수학적 유도 sec-tsai"}, {"type": "섹션", "slug": "wpt", "num": "03", "chTitle": "3D 공진 무선전력전송 · 에지 비전 안전 제어 & OLEV 텔레매틱스", "title": "인터랙티브 3D 시뮬레이터 · 양안 삼각측량 & FLIR 열화상 안전 제어", "hash": "sec-sim-wpt-3d", "keywords": "3D 공진 무선전력전송 · 에지 비전 안전 제어 & OLEV 텔레매틱스 인터랙티브 3D 시뮬레이터 · 양안 삼각측량 & FLIR 열화상 안전 제어 sec-sim-wpt-3d"}, {"type": "섹션", "slug": "wpt", "num": "03", "chTitle": "3D 공진 무선전력전송 · 에지 비전 안전 제어 & OLEV 텔레매틱스", "title": "OLEV 85kHz 주행중 무선충전 텔레매틱스 및 UTM 궤적 예측", "hash": "sim-wpt-3d", "keywords": "3D 공진 무선전력전송 · 에지 비전 안전 제어 & OLEV 텔레매틱스 OLEV 85kHz 주행중 무선충전 텔레매틱스 및 UTM 궤적 예측 sim-wpt-3d"}, {"type": "섹션", "slug": "wpt", "num": "03", "chTitle": "3D 공진 무선전력전송 · 에지 비전 안전 제어 & OLEV 텔레매틱스", "title": "인터랙티브 시뮬레이터 · OLEV 차선 편차 필터링 & 인버터 예열 제어", "hash": "sec-sim-olev", "keywords": "3D 공진 무선전력전송 · 에지 비전 안전 제어 & OLEV 텔레매틱스 인터랙티브 시뮬레이터 · OLEV 차선 편차 필터링 & 인버터 예열 제어 sec-sim-olev"}, {"type": "섹션", "slug": "wpt", "num": "03", "chTitle": "3D 공진 무선전력전송 · 에지 비전 안전 제어 & OLEV 텔레매틱스", "title": "핵심 정리 · Chapter 03", "hash": "sim-olev-gps", "keywords": "3D 공진 무선전력전송 · 에지 비전 안전 제어 & OLEV 텔레매틱스 핵심 정리 · Chapter 03 sim-olev-gps"}, {"type": "시뮬레이터", "slug": "wpt", "num": "03", "chTitle": "3D 공진 무선전력전송 · 에지 비전 안전 제어 & OLEV 텔레매틱스", "title": "3D Stereo Skew-Ray Triangulation & FLIR Thermal Safety Interlock", "hash": "sim-wpt-3d", "keywords": "시뮬레이터 simulator 3D Stereo Skew-Ray Triangulation & FLIR Thermal Safety Interlock sim-wpt-3d"}, {"type": "시뮬레이터", "slug": "wpt", "num": "03", "chTitle": "3D 공진 무선전력전송 · 에지 비전 안전 제어 & OLEV 텔레매틱스", "title": "점-직선 직교 차선 편차 및 사분위 25% 절사 평균 (get_lane_distance.m)", "hash": "wpt3d-box", "keywords": "시뮬레이터 simulator 점-직선 직교 차선 편차 및 사분위 25% 절사 평균 (get_lane_distance.m) wpt3d-box"}, {"type": "시뮬레이터", "slug": "wpt", "num": "03", "chTitle": "3D 공진 무선전력전송 · 에지 비전 안전 제어 & OLEV 텔레매틱스", "title": "OLEV 85kHz UTM Lane Deviation & Inverter Pre-Activation Telematics", "hash": "sim-olev-gps", "keywords": "시뮬레이터 simulator OLEV 85kHz UTM Lane Deviation & Inverter Pre-Activation Telematics sim-olev-gps"}, {"type": "섹션", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "코드 · 논문 · 특허 정합성 감사 목록 (11개 항목)", "hash": "notes-audit", "keywords": "용어집 & 코드·논문·특허 정합성 검증 노트 코드 · 논문 · 특허 정합성 감사 목록 (11개 항목) notes-audit"}, {"type": "섹션", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "Single-Source-of-Truth 빌드 원칙과 7단계 자동 검증", "hash": "notes-policy", "keywords": "용어집 & 코드·논문·특허 정합성 검증 노트 Single-Source-of-Truth 빌드 원칙과 7단계 자동 검증 notes-policy"}, {"type": "섹션", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "마스터 워크스페이스 핵심 기술 · 운영 용어집 (Interactive Glossary)", "hash": "glossary-sec", "keywords": "용어집 & 코드·논문·특허 정합성 검증 노트 마스터 워크스페이스 핵심 기술 · 운영 용어집 (Interactive Glossary) glossary-sec"}, {"type": "섹션", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "핵심 정리 · Chapter 04", "hash": "summary", "keywords": "용어집 & 코드·논문·특허 정합성 검증 노트 핵심 정리 · Chapter 04 summary"}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "관심사 분리 헌장 (SoC)", "hash": "glossary-sec", "keywords": "관심사 분리 헌장 Separation of Concerns Charter SoC GoogleDrive 마스터 워크스페이스에서 연구·개발 코드는 Development/, 학술·이력서·행정 문서는 Documents/, 평생 미디어 원본은 Photos/로 엄격히 격리하는 제1 운영 원칙."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "단일 진실 공급원 (SSOT)", "hash": "glossary-sec", "keywords": "단일 진실 공급원 Single Source of Truth SSOT 가이드북의 모든 파라미터, 수식 상수, 파일 경로를 수기 복제하지 않고 빌드 시점에 실제 Python/C++/MATLAB/JSON/Markdown 소스에서 직접 파싱·검증하는 원칙."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "서브모듈 모노레포 (GitSubmodule)", "hash": "glossary-sec", "keywords": "서브모듈 모노레포 28-Submodule Research Monorepo GitSubmodule Development/ 루트의 .gitmodules를 통해 KAIST 핵심 연구(Theme 1 WPT·OLEV 11개, Theme 2 바이오·DRL 17개)의 28개 독립 Git 저장소를 동기화하는 구조."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "심층 강화학습 서열 정렬 (DQNAlign)", "hash": "glossary-sec", "keywords": "심층 강화학습 서열 정렬 Deep Reinforcement Learning Sequence Alignment DQNAlign 전역 DP O(N1·N2) 대신 고정 크기 국소 부분정렬 창(window_size)만 관측하며 매 스텝 정방향(0)·삽입(1)·결실(2) 행동을 선택해 선형 시간 O(L)에 정렬 경로를 추적하는 프레임워크 (IEEE OJEMB 2021)."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "마르코프 결정 과정 (MDP)", "hash": "glossary-sec", "keywords": "마르코프 결정 과정 Markov Decision Process MDP 서열 정렬 위치 (x, y)를 상태, 국소 윈도우 원-핫 텐서를 관측, 이동 방향 a∈{0,1,2}를 행동, 매칭/불일치/인델 점수를 보상으로 정의한 수학적 의사결정 모델."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "Dueling Double DQN (D3QN)", "hash": "glossary-sec", "keywords": "Dueling Double DQN Dueling Double Deep Q-Network D3QN 상태 가치 V(s)와 이점 A(s,a) 스트림을 분리해 Q값을 결합하고, 행동 선택(mainQN)과 가치 평가(targetQN)를 분리해 과대추정을 억제하는 심층 강화학습 아키텍처."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "Exact Match Skip (Skip)", "hash": "glossary-sec", "keywords": "Exact Match Skip Exact Match Fast-Forward Heuristic Skip 현재 정렬 좌표 이후 두 서열의 부분 문자열이 정확히 일치하는 구간에서는 신경망 추론을 건너뛰고 대각선 방향으로 즉시 전진하여 추론 속도를 수십 배 가속하는 기법."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "지퍼 정렬 (Zipper)", "hash": "glossary-sec", "keywords": "지퍼 정렬 Zipper Alignment Zipper 다중 서열 정렬(MSA)에서 프로필 간 국소 윈도우를 지퍼처럼 맞물려 단계적으로 병합하는 DQNAlign 확장 알고리즘."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "Seed-and-Extend (REminerII)", "hash": "glossary-sec", "keywords": "Seed-and-Extend Seed-and-Extend Genomic Mining REminerII 고정 길이 WORD_SIZE(14bp) 시드 해싱 및 허용 오차(ALLOW_SIZE=1) 필터링 후 양방향 Greedy X-drop 확장으로 염색체 규모의 반복서열(RE)을 고속 탐색하는 C++ 알고리즘."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "2비트 뉴클레오타이드 패킹 (2-Bit)", "hash": "glossary-sec", "keywords": "2비트 뉴클레오타이드 패킹 2-Bit Nucleotide Bit-Packing 2-Bit A, C, G, T 염기를 각각 2비트로 부호화해 1바이트당 4개 염기를 저장하고 비트 연산으로 역상보 서열(Reverse Complement)을 고속 처리하는 기법."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "Jukes-Cantor 진화 거리 (JC69)", "hash": "glossary-sec", "keywords": "Jukes-Cantor 진화 거리 Jukes-Cantor Evolutionary Distance JC69 관측된 염기 치환 비율 p로부터 다중 치환(Multiple Hits)을 보정해 실제 진화 거리 d = -3/4 ln(1 - 4/3 p)를 추정하는 계통발생 모델."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "신경망 공진화 상호정보 (NMI)", "hash": "glossary-sec", "keywords": "신경망 공진화 상호정보 Neural Mutual Information Coevolution NMI 단백질 다중서열정렬(MSA)에서 잔기 쌍 간 공진화 신호를 신경망으로 추정하여 3차원 접촉 맵을 예측하는 기법."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "바이오마커 특징 선택 (REDNN)", "hash": "glossary-sec", "keywords": "바이오마커 특징 선택 Cancer Biomarker Feature Selection REDNN 고차원 유전자 발현/반복서열 행렬에서 F-통계량, 상호정보량, 결정트리 중요도로 핵심 마커를 추려 암 위험도를 분류하는 파이프라인 (US 2019/0385696 A1)."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "공진 유도 무선전력전송 (3D WPT)", "hash": "glossary-sec", "keywords": "공진 유도 무선전력전송 Resonant Inductive Wireless Power Transfer 3D WPT 송신 코일과 수신 코일 간 자기 공진 결합을 이용해 수 미터 거리에서 최대 1 kW급 전력을 무선 전달하는 시스템."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "Tsai 카메라 캘리브레이션 (Tsai 11-DoF)", "hash": "glossary-sec", "keywords": "Tsai 카메라 캘리브레이션 Tsai Two-Stage Camera Calibration Tsai 11-DoF 방사 왜곡에 불변인 반경 방향 평행성 제약(RAC)으로 외부 회전·평행이동 파라미터를 먼저 구한 뒤 초점거리와 왜곡 계수 κ1을 2단계로 추정하는 11자유도 보정 알고리즘."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "양안 3D 광선 삼각측량 (3D Stereo)", "hash": "glossary-sec", "keywords": "양안 3D 광선 삼각측량 Binocular Skew-Ray Midpoint Triangulation 3D Stereo 두 대의 보정된 카메라 광학 중심에서 투사된 3차원 광선(Ray) 사이의 최단 수직선분 중점을 계산해 수신기/인체의 3D 월드 좌표 (X,Y,Z)를 복원하는 기법."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "멀티모달 에지 안전 인터록 (WPT-Safety)", "hash": "glossary-sec", "keywords": "멀티모달 에지 안전 인터록 Multimodal Edge Vision Safety Interlock WPT-Safety RGB SSD 객체 검출(Coral EdgeTPU)과 FLIR Lepton 장파장 적외선(LWIR) 80×60 열화상 온도 임계값을 결합해 충전 금지 구역 내 인체 진입 시 송신 전력을 즉시 차단하는 기술 (US 12,496,917 B2)."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "FLIR Lepton 열화상 (LWIR)", "hash": "glossary-sec", "keywords": "FLIR Lepton 열화상 FLIR Lepton Long-Wave Infrared Sensor LWIR 8~14 μm 파장 대역의 복사열을 80×60 해상도로 감지해 조도 변화나 마네킹 오검출 없이 실제 인체 체온을 판별하는 열화상 센서."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "Coral EdgeTPU (EdgeTPU)", "hash": "glossary-sec", "keywords": "Coral EdgeTPU Google Coral Edge Tensor Processing Unit EdgeTPU INT8 양자화된 MobileNet SSD V1/V2 텐서플로 라이트 모델을 수 밀리초 내에 추론하는 저전력 USB/SoM 신경망 가속기."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "주행중 무선충전 전기버스 (OLEV)", "hash": "glossary-sec", "keywords": "주행중 무선충전 전기버스 On-Line Electric Vehicle OLEV 도로 매설 급전 세그먼트로부터 85 kHz 자기장을 통해 주행 또는 정차 중 무선으로 전력을 공급받는 KAIST 개발 전기버스 시스템."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "UTM 좌표 변환 (UTM)", "hash": "glossary-sec", "keywords": "UTM 좌표 변환 Universal Transverse Mercator Projection UTM WGS84 위경도 좌표를 미터(m) 단위의 2차원 평면 직교 좌표로 투영하여 차량 주행 거리, 속도, 급전소 접근 반경을 정밀 계산하는 측지 좌표계."}, {"type": "용어", "slug": "notes", "num": "04", "chTitle": "용어집 & 코드·논문·특허 정합성 검증 노트", "title": "동시 무선 정보 및 전력 전송 (SWIPT)", "hash": "glossary-sec", "keywords": "동시 무선 정보 및 전력 전송 Simultaneous Wireless Information and Power Transfer SWIPT 동일한 RF 신호를 전력 수확(Energy Harvesting)과 정보 복조(Information Decoding)에 동시 활용하며 시간 전환(TS) 또는 전력 분할(PS) 비율을 최적화하는 기술."}];

  const LOGO = `<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="11" height="11" rx="3" fill="#006ff2"/>
    <rect x="15" y="2" width="11" height="11" rx="3" fill="#2189ff"/>
    <rect x="2" y="15" width="11" height="11" rx="3" fill="#52525b"/>
    <rect x="15" y="15" width="11" height="11" rx="3" fill="#27272a"/>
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
  } catch {}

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
  SB.cssVar = function (name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  };
  SB.palette = function () {
    const dark = SB.isDark();
    return {
      dark,
      bg: SB.cssVar("--canvas-bg") || (dark ? "#0a0a0c" : "#ffffff"),
      text: SB.cssVar("--text") || (dark ? "#ffffff" : "#000000"),
      dim: SB.cssVar("--text-dim") || (dark ? "#a1a1a6" : "#555555"),
      faint: SB.cssVar("--text-faint") || (dark ? "#71717a" : "#757575"),
      border: SB.cssVar("--border") || (dark ? "#27272a" : "#e5e5e7"),
      surface: SB.cssVar("--surface") || (dark ? "#18181b" : "#f5f5f7"),
      accent: SB.cssVar("--accent") || (dark ? "#2189ff" : "#006ff2"),
      accent2: SB.cssVar("--accent-2") || (dark ? "#60a5fa" : "#1428a0"),
      ok: SB.cssVar("--ok") || (dark ? "#34d399" : "#0a7d46"),
      warn: SB.cssVar("--warn") || (dark ? "#fbbf24" : "#b45309"),
      bad: SB.cssVar("--bad") || (dark ? "#f87171" : "#d92d20"),
      red: SB.cssVar("--red") || (dark ? "#f87171" : "#d92d20"),
      green: SB.cssVar("--green") || (dark ? "#34d399" : "#0a7d46"),
      blue: SB.cssVar("--blue") || (dark ? "#2189ff" : "#006ff2"),
      grid: SB.cssVar("--grid") || "rgba(128,128,128,0.12)",
      axis: SB.cssVar("--axis") || "rgba(128,128,128,0.5)",
    };
  };

  // ---------- Mount Topbar + Drawer ----------
  function mountTopbar() {
    const root = rootPrefix();
    const slug = currentSlug();
    const cur = SB.CHAPTERS.find(c => c.slug === slug);

    const bar = document.createElement("header");
    bar.className = "sb-topbar";
    bar.innerHTML = `
      <button class="sb-iconbtn" id="sb-open-drawer" aria-label="목차 열기">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h12"/></svg>
        <span>${cur ? ("챕터 " + cur.num) : "목차"}</span>
      </button>
      <a class="sb-brand" href="${root}index.html">
        ${LOGO}
        <span>KAIST GRAD WORKS &amp; WORKSPACE <small>인터랙티브 아키텍처 가이드북</small></span>
      </a>
      <div class="sp"></div>
      <div class="book-search" id="book-search">
        <input type="search" class="book-search-input" id="book-search-input" placeholder="검색 (용어·시뮬레이터·섹션)…" autocomplete="off" aria-label="책 전체 검색">
        <div class="book-search-results" id="book-search-results" hidden></div>
      </div>
      <a class="sb-iconbtn series-link" href="https://scholar.google.com/citations?user=H3AQNpAAAAAJ" target="_blank" rel="noopener" title="Google Scholar — 출판 논문 및 등록 특허 원문 프로필">
        <span>🎓 Scholar</span>
      </a>
      <a class="sb-iconbtn series-link" href="https://yjqkrtk-ux.github.io/" target="_blank" rel="noopener" title="Yongjoon Song — Interactive Web Resume / CV">
        <span>📄 Resume</span>
      </a>
      <a class="sb-iconbtn series-link" href="${root}chapters/notes.html" title="용어집 및 코드·문서·아카이브 정합성 검증 노트">
        <span>용어집 · 검증</span>
      </a>
      <button class="sb-iconbtn sb-lang-toggle" id="sb-lang-btn" aria-label="한국어 정본 · Click to switch to English (EN)" title="한국어 정본 · Click to switch to English (EN)">
        <span class="lg-on">KO</span><span class="lg-dim">/</span><span class="lg-dim">EN</span>
      </button>
      <button class="sb-iconbtn" id="sb-theme" aria-label="테마 전환" title="라이트/다크 전환">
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
        <span>전체 목차 (4 Chapters · KAIST Ph.D.)</span>
        <button class="sb-iconbtn" id="sb-close-drawer">닫기</button>
      </div>
      <nav class="sb-drawer-list">
        <a href="${root}index.html" class="${slug === "index" ? "active" : ""}">
          <span class="num">HOME</span>
          <span>가이드북 홈 · KAIST 연구 로드맵</span>
        </a>
        ${SB.CHAPTERS.map(c => `
          <a href="${root}chapters/${c.slug}.html" class="${c.slug === slug ? "active" : ""}">
            <span class="num">CH.${c.num}</span>
            <span>${c.title}<div class="sub">${c.desc}</div></span>
          </a>
        `).join("")}
        <div style="margin:14px 10px 6px;padding-top:12px;border-top:1px solid var(--border);font-family:var(--mono);font-size:11px;font-weight:700;color:var(--accent);letter-spacing:.04em;">PUBLIC PAPERS · PATENTS · PROFILES ↗</div>
        <a href="https://scholar.google.com/citations?user=H3AQNpAAAAAJ" target="_blank" rel="noopener">
          <span class="num">GS</span>
          <span>Google Scholar 프로필<div class="sub">출판 논문 4편 · 한/미 특허 패밀리 전체 보기</div></span>
        </a>
        <a href="https://doi.org/10.1109/OJEMB.2021.3076156" target="_blank" rel="noopener">
          <span class="num">P1</span>
          <span>IEEE OJEMB (Apr 2021)<div class="sub">Local Alignment of DNA Sequence Based on DRL</div></span>
        </a>
        <a href="https://doi.org/10.1109/OJEMB.2021.3055424" target="_blank" rel="noopener">
          <span class="num">P2</span>
          <span>IEEE OJEMB (Jan 2021)<div class="sub">Pairwise Heuristic Sequence Alignment Based on DRL</div></span>
        </a>
        <a href="https://ieeexplore.ieee.org/document/8333425" target="_blank" rel="noopener">
          <span class="num">P3</span>
          <span>IEEE BHI (2018)<div class="sub">Evolutionary Distance Based on Word Frequency Variation</div></span>
        </a>
        <a href="https://ieeexplore.ieee.org/document/8037707" target="_blank" rel="noopener">
          <span class="num">P4</span>
          <span>IEEE EMBC (2017)<div class="sub">Classification of Genomic Sequences (Repeated K-Word)</div></span>
        </a>
        <a href="https://patents.google.com/patent/US12496917B2/en" target="_blank" rel="noopener">
          <span class="num">US</span>
          <span>US 12,496,917 B2 (Granted)<div class="sub">Vehicle Location-Based WPT Inverter Power Control</div></span>
        </a>
        <a href="https://patents.google.com/patent/KR102788256B1/en" target="_blank" rel="noopener">
          <span class="num">KR</span>
          <span>KR 10-2788256 B1 (Granted)<div class="sub">이미지 인식 기반 3D 무선전력전송 제어 장치 및 방법</div></span>
        </a>
        <a href="https://patents.google.com/patent/US20190385696A1/en" target="_blank" rel="noopener">
          <span class="num">US</span>
          <span>US 2019/0385696 A1<div class="sub">Predicting Disease Risk from Complex Genetic Info</div></span>
        </a>
        <a href="https://github.com/syjqkrtk" target="_blank" rel="noopener">
          <span class="num">GIT</span>
          <span>github.com/syjqkrtk<div class="sub">DQNalign · REminerII · ObjectDetectionForWPT 등 18개 공개 저장소</div></span>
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
        } catch {}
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
        ${prev ? `<a class="prev" href="${prev.slug}.html"><span class="dir">← 이전 챕터 · CH.${prev.num}</span><span class="t">${prev.title}</span></a>` : `<span></span>`}
        ${next ? `<a class="next" href="${next.slug}.html"><span class="dir">다음 챕터 · CH.${next.num} →</span><span class="t">${next.title}</span></a>` : `<a class="next" href="../index.html"><span class="dir">완독 🎉</span><span class="t">홈으로 돌아가기</span></a>`}
      `;
      main.appendChild(nav);

      const foot = document.createElement("footer");
      foot.className = "sb-foot";
      foot.innerHTML = `GoogleDrive Master Workspace (Development · Documents · Photos) · 인터랙티브 아키텍처 가이드북 · Build 2026-12-12 (<code>66cad82</code>) · <code>docs/build_spec_portal.py</code> 자동 생성`;
      main.appendChild(foot);
    });
  }

  // ---------- Collapsible Details ----------
  function mountDetails() {
    document.querySelectorAll(".detail").forEach(box => {
      if (box.querySelector(".detail-toggle")) return;
      const title = box.dataset.title || box.querySelector(".detail-title")?.textContent || "수식 유도 / 심화 설명 보기";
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

  // ---------- Canvas HiDPI + Theme Redraw Helper ----------
  SB.canvas = function (canvasOrId, aspectOrHeight, drawFn) {
    const c = typeof canvasOrId === "string" ? document.getElementById(canvasOrId.replace(/^#/, "")) : canvasOrId;
    if (!c) return { redraw() {} };
    const ctx = c.getContext("2d");
    let raf = 0;

    function resizeAndDraw() {
      const rect = c.parentElement.getBoundingClientRect();
      const w = Math.max(260, Math.floor(rect.width));
      const h = aspectOrHeight <= 2 ? Math.round(w * aspectOrHeight) : aspectOrHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.style.height = h + "px";
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      ctx.save();
      ctx.scale(dpr, dpr);
      const P = SB.palette();
      ctx.fillStyle = P.bg;
      ctx.fillRect(0, 0, w, h);
      drawFn(ctx, w, h, P);
      ctx.restore();
    }
    function schedule() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(resizeAndDraw);
    }
    window.addEventListener("resize", schedule);
    window.addEventListener("sb:theme", schedule);
    requestAnimationFrame(resizeAndDraw);
    return { redraw: schedule, canvas: c, ctx };
  };

  // ---------- Simple 2D Plot Helper ----------
  SB.chart = function (ctx, W, H, P, opts) {
    const pad = Object.assign({ l: 54, r: 18, t: 20, b: 36 }, opts.pad || {});
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;
    const [x0, x1] = opts.xDomain;
    const [y0, y1] = opts.yDomain;
    const xLog = !!opts.xLog;
    const yLog = !!opts.yLog;
    const tx = x => xLog ? (Math.log10(x) - Math.log10(x0)) / (Math.log10(x1) - Math.log10(x0)) : (x - x0) / (x1 - x0);
    const ty = y => yLog ? (Math.log10(y) - Math.log10(y0)) / (Math.log10(y1) - Math.log10(y0)) : (y - y0) / (y1 - y0);
    const px = x => pad.l + Math.max(0, Math.min(1, tx(x))) * pw;
    const py = y => pad.t + (1 - Math.max(0, Math.min(1, ty(y)))) * ph;

    ctx.strokeStyle = P.grid;
    ctx.lineWidth = 1;
    ctx.fillStyle = P.dim;
    ctx.font = "11px 'JetBrains Mono', monospace";

    const xTicks = opts.xTicks || 5;
    const xList = Array.isArray(xTicks) ? xTicks : Array.from({ length: xTicks + 1 }, (_, i) => x0 + (x1 - x0) * (i / xTicks));
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    xList.forEach(v => {
      const x = px(v);
      ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, pad.t + ph); ctx.stroke();
      const lbl = opts.xFormat ? opts.xFormat(v) : (Math.abs(v) >= 100 ? v.toFixed(0) : Number(v.toPrecision(3)));
      ctx.fillText(lbl, x, pad.t + ph + 6);
    });

    const yTicks = opts.yTicks || 4;
    const yList = Array.isArray(yTicks) ? yTicks : Array.from({ length: yTicks + 1 }, (_, i) => y0 + (y1 - y0) * (i / yTicks));
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    yList.forEach(v => {
      const y = py(v);
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + pw, y); ctx.stroke();
      const lbl = opts.yFormat ? opts.yFormat(v) : (Math.abs(v) >= 100 ? v.toFixed(0) : Number(v.toPrecision(3)));
      ctx.fillText(lbl, pad.l - 6, y);
    });

    ctx.strokeStyle = P.axis;
    ctx.strokeRect(pad.l, pad.t, pw, ph);

    ctx.fillStyle = P.dim;
    ctx.font = "11.5px Pretendard, sans-serif";
    if (opts.xLabel) {
      ctx.textAlign = "center"; ctx.textBaseline = "bottom";
      ctx.fillText(opts.xLabel, pad.l + pw / 2, H - 3);
    }
    if (opts.yLabel) {
      ctx.save();
      ctx.translate(13, pad.t + ph / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = "center"; ctx.textBaseline = "top";
      ctx.fillText(opts.yLabel, 0, 0);
      ctx.restore();
    }

    return {
      pad, pw, ph, px, py,
      line(points, color, width = 2.2, dash = []) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(pad.l, pad.t, pw, ph);
        ctx.clip();
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.setLineDash(dash);
        ctx.beginPath();
        points.forEach(([x, y], i) => {
          const X = px(x), Y = py(y);
          if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
        });
        ctx.stroke();
        ctx.restore();
      },
      fillUnder(points, color) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(pad.l, pad.t, pw, ph);
        ctx.clip();
        ctx.fillStyle = color;
        ctx.beginPath();
        points.forEach(([x, y], i) => {
          const X = px(x), Y = py(y);
          if (i === 0) ctx.moveTo(X, pad.t + ph);
          ctx.lineTo(X, Y);
        });
        if (points.length) ctx.lineTo(px(points[points.length - 1][0]), pad.t + ph);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      },
      dot(x, y, color, r = 4, label) {
        const X = px(x), Y = py(y);
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2); ctx.fill();
        if (label) {
          ctx.font = "600 11px 'JetBrains Mono', monospace";
          ctx.fillStyle = color;
          ctx.textAlign = "left"; ctx.textBaseline = "bottom";
          ctx.fillText(label, X + 6, Y - 4);
        }
      },
      vline(x, color, label) {
        const X = px(x);
        ctx.save();
        ctx.strokeStyle = color; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(X, pad.t); ctx.lineTo(X, pad.t + ph); ctx.stroke();
        if (label) {
          ctx.fillStyle = color; ctx.font = "11px 'JetBrains Mono', monospace";
          ctx.textAlign = "left"; ctx.textBaseline = "top";
          ctx.fillText(label, X + 4, pad.t + 4);
        }
        ctx.restore();
      }
    };
  };

  // ---------- Control Wiring ----------
  SB.range = function (id, outId, fmt, onChange) {
    const el = document.getElementById(id);
    const out = outId ? document.getElementById(outId) : null;
    if (!el) return () => 0;
    const update = () => {
      const v = parseFloat(el.value);
      if (out) out.textContent = fmt ? fmt(v) : v;
      if (onChange) onChange(v);
    };
    el.addEventListener("input", update);
    update();
    return () => parseFloat(el.value);
  };

  SB.seg = function (containerId, onChange) {
    const box = document.getElementById(containerId);
    if (!box) return () => "";
    let cur = box.querySelector("button.on")?.dataset.value || box.querySelector("button")?.dataset.value;
    box.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => {
        box.querySelectorAll("button").forEach(b => b.classList.toggle("on", b === btn));
        cur = btn.dataset.value;
        if (onChange) onChange(cur);
      });
    });
    return () => cur;
  };

  SB.stat = function (id, html) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  };

  // ---------- Three.js Lazy Loader + Scene Bootstrap ----------
  let threePromise = null;
  SB.loadThree = function () {
    if (window.THREE) return Promise.resolve(window.THREE);
    if (threePromise) return threePromise;
    threePromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js";
      s.onload = () => resolve(window.THREE);
      s.onerror = reject;
      document.head.appendChild(s);
    });
    return threePromise;
  };

  SB.three = async function (containerOrId, heightOrOpts, setupFn) {
    const host = typeof containerOrId === "string" ? document.getElementById(containerOrId) : containerOrId;
    if (!host) return null;
    const opts = typeof heightOrOpts === "number" ? { height: heightOrOpts } : (heightOrOpts || {});
    const H = opts.height || 340;
    host.style.height = H + "px";

    let THREE;
    try { THREE = await SB.loadThree(); }
    catch {
      host.innerHTML = `<div style="padding:24px;color:var(--text-dim)">3D 라이브러리를 불러오지 못했습니다.</div>`;
      return null;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 200);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    host.innerHTML = "";
    host.appendChild(renderer.domElement);

    const hint = document.createElement("div");
    hint.className = "sim-overlay";
    hint.textContent = opts.hint || "드래그: 회전 · 휠: 줌";
    host.appendChild(hint);

    const amb = new THREE.AmbientLight(0xffffff, 0.72);
    const dir1 = new THREE.DirectionalLight(0xffffff, 0.78);
    dir1.position.set(6, 9, 7);
    const dir2 = new THREE.DirectionalLight(0x88aaff, 0.32);
    dir2.position.set(-6, -4, -5);
    scene.add(amb, dir1, dir2);

    const state = {
      theta: opts.theta ?? 0.55,
      phi: opts.phi ?? 1.05,
      radius: opts.radius ?? 9.5,
      target: new THREE.Vector3(...(opts.target || [0, 0, 0])),
      autoRotate: opts.autoRotate ?? true,
      dragging: false, lx: 0, ly: 0,
    };
    function updateCamera() {
      const sp = Math.sin(state.phi), cp = Math.cos(state.phi);
      const st = Math.sin(state.theta), ct = Math.cos(state.theta);
      camera.position.set(
        state.target.x + state.radius * sp * st,
        state.target.y + state.radius * cp,
        state.target.z + state.radius * sp * ct
      );
      camera.lookAt(state.target);
    }
    updateCamera();

    const dom = renderer.domElement;
    dom.style.cursor = "grab";
    dom.addEventListener("pointerdown", e => {
      state.dragging = true; state.autoRotate = false;
      state.lx = e.clientX; state.ly = e.clientY;
      dom.setPointerCapture(e.pointerId);
      dom.style.cursor = "grabbing";
    });
    dom.addEventListener("pointermove", e => {
      if (!state.dragging) return;
      const dx = e.clientX - state.lx, dy = e.clientY - state.ly;
      state.lx = e.clientX; state.ly = e.clientY;
      state.theta -= dx * 0.008;
      state.phi = Math.max(0.18, Math.min(Math.PI - 0.18, state.phi - dy * 0.008));
      updateCamera();
    });
    const endDrag = () => { state.dragging = false; dom.style.cursor = "grab"; };
    dom.addEventListener("pointerup", endDrag);
    dom.addEventListener("pointercancel", endDrag);
    dom.addEventListener("wheel", e => {
      e.preventDefault();
      state.radius = Math.max(3.5, Math.min(26, state.radius * (1 + Math.sign(e.deltaY) * 0.08)));
      updateCamera();
    }, { passive: false });

    function makeLabel(text, color = "#ffffff", scale = 1.0) {
      const c = document.createElement("canvas");
      const ctx = c.getContext("2d");
      ctx.font = "600 28px 'Pretendard Variable', Pretendard, sans-serif";
      const m = ctx.measureText(text);
      const pad = 22;
      c.width = Math.ceil(m.width + pad * 2);
      c.height = 54;
      ctx.font = "600 26px 'Pretendard Variable', Pretendard, sans-serif";
      ctx.fillStyle = "rgba(17, 17, 19, 0.88)";
      const r = 14;
      ctx.beginPath();
      ctx.moveTo(r, 0); ctx.lineTo(c.width - r, 0);
      ctx.quadraticCurveTo(c.width, 0, c.width, r);
      ctx.lineTo(c.width, c.height - r);
      ctx.quadraticCurveTo(c.width, c.height, c.width - r, c.height);
      ctx.lineTo(r, c.height);
      ctx.quadraticCurveTo(0, c.height, 0, c.height - r);
      ctx.lineTo(0, r);
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, c.width / 2, c.height / 2 + 1);
      const tex = new THREE.CanvasTexture(c);
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
      const sp = new THREE.Sprite(mat);
      sp.scale.set((c.width / 120) * scale, (c.height / 120) * scale, 1);
      return sp;
    }

    function resize() {
      const w = Math.max(260, host.clientWidth);
      const h = Math.max(200, host.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    window.addEventListener("resize", resize);
    resize();

    const tickFns = [];
    const api = {
      THREE, scene, camera, renderer, state, updateCamera, makeLabel,
      onTick(fn) { tickFns.push(fn); },
      onFrame(fn) { tickFns.push((t, dt) => fn(dt, t)); },
      label(text, pos, color) {
        const sp = makeLabel(text, color || "#2189ff", 0.95);
        if (Array.isArray(pos)) sp.position.set(pos[0], pos[1], pos[2]);
        else if (pos) sp.position.copy(pos);
        scene.add(sp);
        return sp;
      },
      material(opts = {}) {
        return new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.35, metalness: 0.15 }, opts));
      }
    };
    if (setupFn) setupFn(api);

    let visible = true;
    const io = new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    io.observe(host);

    let t0 = performance.now();
    function loop(now) {
      requestAnimationFrame(loop);
      if (!visible) return;
      const dt = Math.min(0.05, (now - t0) / 1000);
      t0 = now;
      if (state.autoRotate && !state.dragging) {
        state.theta += dt * (opts.rotateSpeed ?? 0.22);
        updateCamera();
      }
      for (const fn of tickFns) fn(now * 0.001, dt);
      renderer.render(scene, camera);
    }
    requestAnimationFrame(loop);
    return api;
  };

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
      currentHits = scored.slice(0, 12).map(s => s.it);
      activeIdx = 0;

      if (!currentHits.length) {
        box.innerHTML = `<div class="sr-empty">"${q}" 검색 결과가 없습니다.</div>`;
        box.hidden = false;
        return;
      }
      box.innerHTML = currentHits.map((it, idx) => {
        const tc = (it.type === "시뮬레이터" || it.type === "Simulator") ? "sim" : ((it.type === "용어" || it.type === "Glossary") ? "gl" : "");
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
    } catch {}
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
