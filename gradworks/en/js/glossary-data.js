window.BOOK_GLOSSARY = {
  "version": 1,
  "generated_by": "docs/build_spec_portal.py (en)",
  "terms": [
    {
      "ko": "Separation of Concerns Charter",
      "en": "3-Pillar Repository Isolation Rule",
      "abbr": "SoC",
      "def": "Rule 1 of the GoogleDrive master workspace charter: strictly isolating research & engineering code in Development/, academic/career/administrative records in Documents/, and lifetime media originals in Photos/.",
      "chapters": [
        "overview",
        "notes"
      ]
    },
    {
      "ko": "Single Source of Truth",
      "en": "Build-Time Code & Archive Parsing Principle",
      "abbr": "SSOT",
      "def": "Engineering principle where all guidebook parameters, mathematical constants, and file paths are parsed and verified directly from actual Python/C++/MATLAB/JSON/Markdown sources at build time rather than copied by hand.",
      "chapters": [
        "overview",
        "notes"
      ]
    },
    {
      "ko": "KAIST Ph.D. Research Submodules",
      "en": "Git Submodule Research Monorepo (Themes 1 & 2)",
      "abbr": "GitSubmodule",
      "def": "Repository architecture at the root of Development/ (.gitmodules) synchronizing 28 KAIST doctoral research submodules across Theme 2 (Bioinformatics, 17) and Theme 1 (3D WPT & EV, 11).",
      "chapters": [
        "overview",
        "notes"
      ]
    },
    {
      "ko": "Deep RL Sequence Alignment",
      "en": "Deep Reinforcement Learning Sequence Alignment",
      "abbr": "DQNAlign",
      "def": "Linear-time O(L) sequence alignment framework (IEEE OJEMB 2021) that observes only a fixed local sub-alignment window (W×W) instead of the global O(N1·N2) DP grid, selecting Forward (0), Insertion (1), or Deletion (2) at each step.",
      "chapters": [
        "bio",
        "overview"
      ]
    },
    {
      "ko": "Markov Decision Process",
      "en": "Local Sliding-Window Alignment MDP",
      "abbr": "MDP",
      "def": "Mathematical decision model defining the alignment head coordinates (x, y) as state, the local W×W one-hot window tensor as observation, step direction a∈{0,1,2} as action, and match/mismatch/indel scores as reward.",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "Dueling Double DQN",
      "en": "Dueling Double Deep Q-Network",
      "abbr": "D3QN",
      "def": "Deep RL architecture that splits hidden features into state-value V(s) and action-advantage A(s,a) streams while decoupling action selection (mainQN) from value evaluation (targetQN) to suppress Q-value overestimation bias.",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "Exact Match Skip",
      "en": "Exact Match Fast-Forward Heuristic",
      "abbr": "Skip",
      "def": "Fast-forward heuristic (Agent.skip) that bypasses neural network inference and advances diagonally whenever consecutive nucleotide pairs match exactly, accelerating alignment by orders of magnitude.",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "Zipper Alignment",
      "en": "Profile-to-Profile Zipper MSA",
      "abbr": "Zipper",
      "def": "Extension of DQNAlign for Multiple Sequence Alignment (MSA) that progressively merges sequence profiles by interlocking local sliding windows like a zipper.",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "Seed-and-Extend",
      "en": "Seed-and-Extend Genomic Repeat Mining",
      "abbr": "REminerII",
      "def": "High-speed C++ genomic repeat mining algorithm combining fixed-length WORD_SIZE (14 bp) seed hashing and mismatch tolerance (ALLOW_SIZE=1) with bidirectional Greedy X-drop extension.",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "2-Bit Nucleotide Packing",
      "en": "2-Bit Nucleotide Bit-Packing",
      "abbr": "2-Bit",
      "def": "Encoding A, C, G, T bases as 2-bit integers to pack 4 nucleotides per byte and compute reverse-complement sequences at hardware speed via bitwise operations.",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "Jukes-Cantor Evolutionary Distance",
      "en": "Jukes-Cantor Substitution Correction Model",
      "abbr": "JC69",
      "def": "Phylogenetic model estimating true evolutionary distance d = -3/4 ln(1 - 4/3 p) from observed substitution proportion p by correcting for multiple superimposed mutations.",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "Neural Mutual Information",
      "en": "Neural Mutual Information Coevolution",
      "abbr": "NMI",
      "def": "Estimating coevolutionary mutual information between residue pairs in protein Multiple Sequence Alignments (MSAs) via neural networks to predict 3D contact maps.",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "Cancer Biomarker Selection",
      "en": "Cancer Biomarker Feature Selection & DNN",
      "abbr": "REDNN",
      "def": "Clinical genomics pipeline (US 2019/0385696 A1) selecting key somatic mutation and repeat-element markers via F-statistics, mutual information, and tree importance to classify cancer risk.",
      "chapters": [
        "bio"
      ]
    },
    {
      "ko": "Resonant Inductive WPT",
      "en": "Resonant Inductive Wireless Power Transfer",
      "abbr": "3D WPT",
      "def": "Wireless power transfer system delivering up to 1 kW across meter-scale air gaps via magnetic resonant coupling between multi-coil transmitters and a receiver coil.",
      "chapters": [
        "wpt",
        "overview"
      ]
    },
    {
      "ko": "Tsai Camera Calibration",
      "en": "Tsai Two-Stage 11-DoF Camera Calibration",
      "abbr": "Tsai 11-DoF",
      "def": "11-DoF pinhole camera calibration algorithm estimating the 3×4 projection matrix K and extrinsic pose from 3D world reference points and 2D pixel correspondences via least-squares pseudoinverse.",
      "chapters": [
        "wpt"
      ]
    },
    {
      "ko": "Binocular Skew-Ray Triangulation",
      "en": "Binocular Skew-Ray Midpoint Triangulation",
      "abbr": "3D Stereo",
      "def": "3D localization method that back-projects 2D pixel coordinates from two calibrated cameras into 3D rays and computes the closest midpoint between the two skew rays to reconstruct (X,Y,Z).",
      "chapters": [
        "wpt"
      ]
    },
    {
      "ko": "Multimodal Edge Safety Interlock",
      "en": "Multimodal Edge Vision Safety Interlock",
      "abbr": "WPT-Safety",
      "def": "Patented safety loop (US 12,496,917 B2) fusing Coral EdgeTPU RGB MobileNet SSD detection with FLIR Lepton LWIR (80×60) thermal imaging to immediately cut transmitter power upon human entry into high-EMF zones.",
      "chapters": [
        "wpt",
        "overview"
      ]
    },
    {
      "ko": "FLIR Lepton Thermal Sensor",
      "en": "FLIR Lepton Long-Wave Infrared Sensor",
      "abbr": "LWIR",
      "def": "Long-wave infrared (8–14 μm) 80×60 thermal imaging sensor that detects human body temperature robustly regardless of ambient illumination or visual clutter.",
      "chapters": [
        "wpt"
      ]
    },
    {
      "ko": "Coral EdgeTPU",
      "en": "Google Coral Edge Tensor Processing Unit",
      "abbr": "EdgeTPU",
      "def": "Low-power ASIC neural accelerator executing INT8-quantized MobileNet SSD V1/V2 TensorFlow Lite object detection models in a few milliseconds.",
      "chapters": [
        "wpt"
      ]
    },
    {
      "ko": "On-Line Electric Vehicle",
      "en": "85 kHz Dynamic Wireless Charging EV Bus",
      "abbr": "OLEV",
      "def": "KAIST-developed electric bus system receiving wireless power at 85 kHz from road-embedded segmented power rails while in motion or stationary.",
      "chapters": [
        "wpt"
      ]
    },
    {
      "ko": "UTM Coordinate Projection",
      "en": "Universal Transverse Mercator Projection",
      "abbr": "UTM",
      "def": "Geodetic projection mapping WGS84 latitude/longitude into metric 2D Cartesian coordinates (meters) for accurate lane deviation, velocity, and inverter pre-heating ETA calculations.",
      "chapters": [
        "wpt"
      ]
    },
    {
      "ko": "Simultaneous Wireless Info & Power",
      "en": "Simultaneous Wireless Information and Power Transfer",
      "abbr": "SWIPT",
      "def": "Co-optimizing RF energy harvesting and information decoding over a shared wireless waveform via optimal time-switching (TS) or power-splitting (PS) ratios.",
      "chapters": [
        "wpt"
      ]
    }
  ]
};
