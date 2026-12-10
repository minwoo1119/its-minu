import type { LocalizedText } from '../i18n';

export type TrackId =
  | 'ai-service-engineer'
  | 'computer-vision'
  | 'app-dev'
  | 'software-engineer';

export interface ProjectCardInfo {
  id: number;
  category: string;
  imgUrl: string;
  title: LocalizedText;
  description: LocalizedText;
  period?: LocalizedText;
  statusBadge?: LocalizedText;
  techs: string[];
}

export interface TechItem {
  name: string;
  icon: string;
}

export interface TrackData {
  id: TrackId;
  canonicalPath: string;
  aliases: string[];
  navTitle: LocalizedText;
  badge: LocalizedText;
  portalDescription: LocalizedText;
  heroTags: string[];
  intro: {
    title: LocalizedText;
    role: LocalizedText;
    name: LocalizedText;
    sub: LocalizedText;
  };
  competencies: {
    mini: LocalizedText;
    title: LocalizedText;
    items: {
      icon: string;
      title: LocalizedText;
      description: LocalizedText;
    }[];
  };
  techs: {
    options: string[];
    labels: Record<string, LocalizedText>;
    subText: LocalizedText;
    stacks: Record<string, TechItem[]>;
  };
  projects: {
    subText: LocalizedText;
    titleText: LocalizedText;
    categoryOptions: string[];
    categoryLabels: Record<string, LocalizedText>;
    items: ProjectCardInfo[];
    otherProjects?: {
      subText: LocalizedText;
      titleText: LocalizedText;
      categoryOptions: string[];
      categoryLabels: Record<string, LocalizedText>;
      items: ProjectCardInfo[];
    };
  };
  printableResume: {
    role: LocalizedText;
    bio: LocalizedText;
    summary: LocalizedText[];
    skills: {
      title: LocalizedText;
      items: string;
    }[];
    projects: {
      title: string;
      role: string;
      tech: string;
      bullets: LocalizedText[];
    }[];
    research?: LocalizedText[];
  };
  pdfFilename: {
    ko: string;
    en: string;
  };
}

// -------------------------------------------------------------
// All Project Card Definitions
// -------------------------------------------------------------
const allCards = {
  // Vision & Industrial C++
  industrialVision: (category: string): ProjectCardInfo => ({
    id: 20,
    category,
    imgUrl: '/img/tech/industrial_vision_mfc.png',
    title: {
      ko: 'Industrial Machine Vision Software : 산업용 비전 검사장비 C++ 소프트웨어 개발',
      en: 'Industrial Machine Vision Software : Production C++ Inspection System',
    },
    description: {
      ko: '산업용 비전 검사장비의 기존 C++ 코드베이스를 분석하고 신규 검사 기능 및 SW 기능을 개발 (Professional Experience @ Synapse Imaging · 보안상 소스코드 비공개)',
      en: 'Analyzing legacy C++ codebases for industrial vision inspection equipment and developing new inspection algorithms and features (Professional Experience @ Synapse Imaging · Source code confidential).',
    },
    techs: ['C++', 'MFC', 'OpenCV', 'HALCON', 'Multithreading', 'Synapse Imaging'],
  }),

  edgeAnomaly: (category: string): ProjectCardInfo => ({
    id: 21,
    category,
    imgUrl: '',
    title: {
      ko: 'PatchCore-Based Visual Anomaly Detection',
      en: 'PatchCore-Based Visual Anomaly Detection',
    },
    description: {
      ko: '정상 이미지 기반 비지도 이상 탐지 프로젝트. 사전학습 CNN 특징 추출·Memory Bank·Coreset Sampling과 ONNX/TensorRT C++17·CUDA 런타임을 구현해 MVTec AD 15개 카테고리 macro image AUROC 0.9833, bottle 기준 CPU 대비 end-to-end 28.43× 가속을 기록했습니다.',
      en: 'Unsupervised visual anomaly detection with pretrained CNN features, Memory Bank, Coreset Sampling, and an ONNX/TensorRT C++17 + CUDA runtime; recorded 0.9833 macro image AUROC across 15 MVTec AD categories and a 28.43× end-to-end speedup over CPU on bottle.',
    },
    statusBadge: {
      ko: '논문 정리 중',
      en: 'Benchmark Done',
    },
    techs: ['Python', 'PyTorch', 'PatchCore', 'ONNX', 'TensorRT', 'C++17', 'CUDA'],
  }),

  pipetOcr: (category: string): ProjectCardInfo => ({
    id: 1,
    category,
    imgUrl: '/img/tech/pipet_detection.png',
    title: {
      ko: 'Micro-Pipette Detection & OCR System',
      en: 'Micro-Pipette Detection & OCR System',
    },
    description: {
      ko: '학부연구생 시절 수행한 영상 인식 프로젝트. YOLO 객체 탐지, Custom CNN, PaddleOCR 파이프라인에 ONNX Runtime·TensorRT 추론 최적화를 적용해 실측 처리 시간을 300ms에서 80ms로 약 73.3% 단축했습니다.',
      en: 'Undergraduate vision research combining YOLO detection, Custom CNN, and PaddleOCR, optimized with ONNX Runtime and TensorRT to reduce measured latency from 300ms to 80ms (~73.3% reduction).',
    },
    period: {
      ko: '2025.05 ~ 2026.02',
      en: '2025.05 ~ 2026.02',
    },
    techs: ['Python', 'YOLO', 'Custom CNN', 'PaddleOCR', 'ONNX Runtime', 'TensorRT'],
  }),

  semParticle: (category: string): ProjectCardInfo => ({
    id: 2,
    category,
    imgUrl: '/img/tech/sem_analyzer_dashboard.png',
    title: {
      ko: 'SEM Particle Analyzer : 전자현미경 입자 정량 분석 소프트웨어',
      en: 'SEM Particle Analyzer : SEM Image Particle Quantitative Analysis',
    },
    description: {
      ko: 'OpenCV Watershed 입자 분할, 거리 변환(Distance Transform) 및 적응형 CLAHE 기반 나노/마이크로 응집 입자 분리 및 Feret Diameter 정량 계측',
      en: 'Automated SEM nano/micro particle quantitative analyzer applying OpenCV Watershed, Distance Transform, and CLAHE to measure Feret Diameters.',
    },
    techs: ['OpenCV', 'Watershed', 'Image Processing', 'CLAHE', 'C# .NET 8', 'ScottPlot'],
  }),

  sevenSegmentOcr: (category: string): ProjectCardInfo => ({
    id: 3,
    category,
    imgUrl: '/img/tech/seven_segment_ocr_dashboard.png',
    title: {
      ko: 'VideOCR : 7-Segment 동영상 OCR 데스크톱 도구',
      en: 'VideOCR: Video-based 7-Segment OCR Tool',
    },
    description: {
      ko: '.NET 10·WPF·Clean Architecture 기반 동영상 7-Segment OCR 앱 — 다중 ROI, 로컬 ONNX Runtime(Tinnci LightSVTR), 시간 보정·검토 워크플로, ScottPlot 5 그래프 및 Velopack 자동 업데이트',
      en: 'Windows .NET 10/WPF Clean Architecture desktop tool for 7-segment video OCR with multi-ROI, local ONNX Runtime (Tinnci LightSVTR), temporal validation, ScottPlot 5 graphing, and Velopack auto-updates.',
    },
    techs: ['C# .NET 10', 'WPF', 'ONNX Runtime', 'OpenCvSharp', 'ScottPlot 5', 'Velopack'],
  }),

  qlogAnalyzer: (category: string): ProjectCardInfo => ({
    id: 4,
    category,
    imgUrl: '/img/tech/qlog_dashboard.png',
    title: {
      ko: 'Q-Log Analyzer & Vision System Utilities',
      en: 'Q-Log Analyzer & Vision System Utilities',
    },
    description: {
      ko: '산업용 비전 검사장비의 대용량 실시간 진단 로그 정규식 파싱, 이상 발생 통계 시각화 및 분석 리포트 자동 생성 유틸리티',
      en: 'High-throughput vision log parsing engine, real-time statistical anomaly visualization, and automated inspection report generator.',
    },
    techs: ['C#', 'WPF', 'Regex Engine', 'Vision Utilities', 'Data Visualization', 'Excel Export'],
  }),

  llmAlignment: (category: string): ProjectCardInfo => ({
    id: 5,
    category,
    imgUrl: '/img/tech/llm_alignment_pipeline.png',
    title: {
      ko: 'Instruction-Tuned 언어모델에서 DPO의 효과와 한계 연구',
      en: 'DPO Effectiveness & Limits in Instruction-Tuned LLMs',
    },
    description: {
      ko: 'Gemma 모델 기반 SFT와 DPO 정렬 효과를 MMLU, KLUE 및 LLM-as-a-Judge로 정량 검증한 연구',
      en: 'Empirical research analyzing SFT and DPO alignment boundaries using Gemma, KLUE, and LLM-as-a-Judge.',
    },
    techs: ['Python', 'PyTorch', 'Gemma', 'Unsloth', 'DPO', 'SFT', 'HuggingFace'],
  }),

  slowAgingLlm: (category: string): ProjectCardInfo => ({
    id: 15,
    category,
    imgUrl: '/img/tech/unsloth.png',
    title: {
      ko: '저속노화 데이터셋 기반 LLM 파인튜닝',
      en: 'Slow-Aging Domain LLM Fine-Tuning',
    },
    description: {
      ko: '의학·건강 문헌을 정제한 도메인 특화 JSONL 데이터셋 구축 및 Unsloth LoRA 경량 파인튜닝 연구',
      en: 'Domain Q&A dataset pipeline and lightweight LoRA fine-tuning for health literature.',
    },
    techs: ['Python', 'Gemma', 'Unsloth', 'LoRA', 'JSONL', 'PyTorch'],
  }),

  // Mobile App Projects
  geumpumta: (category: string): ProjectCardInfo => ({
    id: 7,
    category,
    imgUrl: '/img/tech/geumpumta_wifi_ranking.png',
    title: {
      ko: '금품타 : 대학생 학습시간 인증 및 실시간 랭킹 모바일 앱',
      en: 'Geumpumta: Study Time Tracker & Live Leaderboard App',
    },
    description: {
      ko: 'iOS / Android 양대 마켓 출시. 교내 Wi-Fi IP 게이트웨이 인증, Heartbeat 무오차 타이머, iOS Screen Time API 연동',
      en: 'Live on App Store & Google Play. Campus Wi-Fi IP verification, zero-drift heartbeat timer, and Screen Time API.',
    },
    techs: ['Flutter', 'Dart', 'Riverpod', 'iOS Screen Time', 'App Store', 'Play Store'],
  }),

  uhdyl: (category: string): ProjectCardInfo => ({
    id: 8,
    category,
    imgUrl: '/img/tech/uhdyl.png',
    title: {
      ko: 'UhDyL : 못난이 농산물 모바일 직거래 커머스 플랫폼',
      en: 'UhDyL: Ugly Produce Direct-to-Consumer Mobile Commerce',
    },
    description: {
      ko: 'React Native & Expo 기반 농가-소비자 직거래 앱. Zustand 장바구니 전역 상태, 무한 스크롤 및 결제 UX',
      en: 'React Native & Expo direct-trade mobile app. Global Zustand cart management and infinite scroll pagination.',
    },
    techs: ['React Native', 'Expo', 'TypeScript', 'Zustand', 'Mobile UX'],
  }),

  chirpaid: (category: string): ProjectCardInfo => ({
    id: 9,
    category,
    imgUrl: '/img/tech/chripaid.png',
    title: {
      ko: 'Chirp-aid : 투명성을 강조한 보육원 기부 & 채팅 앱 (KCI 논문)',
      en: 'Chirp-aid: Transparent Orphanage Donation & Chat App (KCI Paper)',
    },
    description: {
      ko: '기부 투명성 제고를 위한 Flutter 모바일 앱. 1:1 실시간 채팅, 영수증 인증 피드 (KCI 등재 학술지 논문 게재)',
      en: 'Flutter mobile app ensuring donation transparency with real-time chat and verified feeds (KCI-indexed paper).',
    },
    techs: ['Flutter', 'Dart', 'Riverpod', 'WebSocket', 'KCI Indexed'],
  }),

  yeSang: (category: string): ProjectCardInfo => ({
    id: 16,
    category,
    imgUrl: '/img/tech/yesang_main.png',
    title: {
      ko: '예상 (Yesang) : 경조사 금전 기록 및 일정 관리 모바일 장부 앱',
      en: 'Yesang: Family Event Expense & Schedule Management Mobile App',
    },
    description: {
      ko: 'React Native & Expo Router 기반 개인 장부 앱. 서버 API / 게스트 모드 SecureStore 도메인 추상화, TanStack Query, Zod 폼 검증',
      en: 'React Native & Expo Router personal expense ledger with unified domain abstraction for server APIs and guest SecureStore caching.',
    },
    techs: ['React Native', 'Expo', 'TypeScript', 'Zustand', 'TanStack Query', 'SecureStore', 'Zod'],
  }),

  saSang: (category: string): ProjectCardInfo => ({
    id: 17,
    category,
    imgUrl: '',
    title: {
      ko: 'SaSang (사상) : 사진으로 기록하는 개인 여행 지도 모바일 앱',
      en: 'SaSang: Personalized Photo Travel Map Mobile App',
    },
    description: {
      ko: 'GIS 행정경계 벡터 데이터와 react-native-svg ClipPath를 활용해 방문 지역을 여행 사진으로 채우는 인터랙티브 여행 지도 앱',
      en: 'Interactive React Native travel map dynamically clipping photos into GIS vector boundaries using SVG ClipPath and Reanimated.',
    },
    techs: ['React Native', 'Expo', 'TypeScript', 'react-native-svg', 'Reanimated', 'Zustand', 'Turborepo'],
  }),

  // Software Engineering & Full-stack Projects
  platePicks: (category: string): ProjectCardInfo => ({
    id: 10,
    category,
    imgUrl: '/img/tech/plate_picks.png',
    title: {
      ko: 'Plate Picks : 회식 메뉴 익명 투표 및 통계 분석 풀스택 플랫폼',
      en: 'Plate Picks: Anonymous Dining Vote & Statistical Analytics Platform',
    },
    description: {
      ko: 'React + NestJS + MySQL + Docker 풀스택 시스템. JWT 인증, 동시성 트랜잭션 격리, 실시간 차트 통계 분석',
      en: 'Full-stack platform in React, NestJS, MySQL, and Docker with JWT auth, ACID voting transactions, and live charts.',
    },
    techs: ['React', 'TypeScript', 'NestJS', 'MySQL', 'Docker', 'TypeORM'],
  }),

  jobForeigner: (category: string): ProjectCardInfo => ({
    id: 6,
    category,
    imgUrl: '/img/tech/jobforeigner.png',
    title: {
      ko: 'JobForeigner (JobTalk) : 외국인 구인구직 다국어 채용 플랫폼',
      en: 'JobForeigner (JobTalk): Multilingual Employment Platform',
    },
    description: {
      ko: 'React + TS + FastAPI 기반 외국인 대상 다국어 채용 플랫폼. Kakao Map 기반 위치 필터링, TanStack Query 캐싱',
      en: 'Multilingual job portal in React, TS, and FastAPI with Kakao Map geospatial filtering and TanStack Query.',
    },
    techs: ['React', 'TypeScript', 'FastAPI', 'TanStack Query', 'Kakao Map'],
  }),

  joinUs: (category: string): ProjectCardInfo => ({
    id: 11,
    category,
    imgUrl: '/img/tech/joinus.png',
    title: {
      ko: 'JoinUs : 참여형 IT 트랙 추천 및 동아리 리크루팅 웹 서비스',
      en: 'JoinUs: Interactive IT Track Recommendation & Recruiting Service',
    },
    description: {
      ko: '동아리 지원자를 위한 성향 진단 및 트랙 추천 웹 서비스. 전년 대비 지원자 160% 증가 달성',
      en: 'Interactive personality assessment and track recommendation web app, boosting applicants by 160%.',
    },
    techs: ['React', 'TypeScript', 'TailwindCSS', 'Vite'],
  }),

  babzip: (category: string): ProjectCardInfo => ({
    id: 12,
    category,
    imgUrl: '/img/tech/babzip.png',
    title: {
      ko: 'Babzip : 나만의 맛집 저장 및 지도 아카이빙 웹 서비스',
      en: 'Babzip: Personal Restaurant Archive & Map-based Web Service',
    },
    description: {
      ko: 'Kakao Map API와 Zustand를 활용한 개인화 맛집 아카이빙 서비스. 장소 검색, 카테고리별 마커 클러스터링',
      en: 'Personalized food archive with Kakao Map API and Zustand, supporting search and marker clustering.',
    },
    techs: ['React', 'TypeScript', 'Zustand', 'Kakao Map API'],
  }),

  cakeWorkshop: (category: string): ProjectCardInfo => ({
    id: 13,
    category,
    imgUrl: '/img/tech/cake.png',
    title: {
      ko: '케이크공작소 : 해커톤 소셜 인터랙션 & 롤링페이퍼 플랫폼',
      en: 'Cake Workshop: Hackathon Social Interaction Platform',
    },
    description: {
      ko: '커스텀 캘린더와 반응형 편지 인터랙션을 제공하는 이벤트 플랫폼. 무중단 해커톤 배포 및 트래픽 대응',
      en: 'Event platform with custom calendar and responsive letter UI, deployed during a fast-paced hackathon.',
    },
    techs: ['React', 'JavaScript', 'Styled-components', 'Vite'],
  }),

  dograc: (category: string): ProjectCardInfo => ({
    id: 18,
    category,
    imgUrl: '/img/tech/dograc_chat_evidence.png',
    title: {
      ko: 'Offline RAG Platform for Document Question Answering',
      en: 'Offline RAG Platform for Document Question Answering',
    },
    description: {
      ko: '외부 데이터 유출 제로(Zero Data Egress)를 지향하는 통합 .NET 10/WPF + FastAPI 로컬 RAG 워크스페이스(dograc v0.3.3). 인라인 인용·Evidence 감사·PDF 미리보기, External/Managed 서비스 오케스트레이션, Docker/SQLite 폴백 및 Velopack 자동 업데이트 구현.',
      en: 'Zero Data Egress unified .NET 10/WPF + FastAPI local RAG workspace (dograc v0.3.3) with inline citations, Evidence/PDF preview, External/Managed service orchestration, Docker/SQLite fallback, and Velopack auto-updates.',
    },
    period: {
      ko: '2026.07 – 2026.11',
      en: '2026.07 – 2026.11',
    },
    techs: ['C# .NET 10', 'WPF', 'FastAPI', 'Qdrant', 'Ollama', 'Velopack'],
  }),

  chwieolUpAi: (category: string): ProjectCardInfo => ({
    id: 19,
    category,
    imgUrl: '/img/tech/chwieolup_ai_main.png',
    title: {
      ko: '취얼업 AI (ChwieolUp-AI) : 채용 메일 분류 & 맞춤형 면접 회고 질문 생성 AI 서빙 시스템',
      en: 'ChwieolUp-AI: Recruitment Email Classification & Interview Retrospective AI Microservice',
    },
    description: {
      ko: 'Ollama(Gemma) & FastAPI 기반 채용 메일 전형 분석, 칸반 이동 추천 및 면접 회고 질문 생성 AI 서버 (Ubuntu Server 24.04 LTS / Docker 배포)',
      en: 'FastAPI & Ollama AI microservice for recruitment email stage classification, kanban updates, and retrospective question generation on Ubuntu Server & Docker.',
    },
    techs: ['Python', 'FastAPI', 'Ollama', 'Gemma', 'Pydantic v2', 'Docker', 'Ubuntu Server'],
  }),
};

// -------------------------------------------------------------
// Tracks Data
// -------------------------------------------------------------
export const tracksData: Record<TrackId, TrackData> = {
  // 0. Edge AI & AI Systems (SECONDARY)
  'ai-service-engineer': {
    id: 'ai-service-engineer',
    canonicalPath: '/ai-service-engineer',
    aliases: ['ai', 'applied-ai', 'ai-engineer', 'ai-service', 'ai-solution', 'llm', 'ax', 'ai-systems'],
    navTitle: {
      ko: 'Edge AI & AI Systems',
      en: 'Edge AI & AI Systems',
    },
    badge: {
      ko: 'Secondary Track · AI Systems',
      en: 'Secondary Track · AI Systems',
    },
    portalDescription: {
      ko: 'FastAPI/Docker 온프레미스 AI 서빙(ChwieolUp-AI), 엔터프라이즈 RAG 플랫폼(dograc), LLM SFT/DPO 정렬 연구(KIIT 금상)',
      en: 'On-premise AI serving microservices with FastAPI & Docker, enterprise RAG platforms, and LLM SFT/DPO alignment research.',
    },
    heroTags: ['LLM Fine-Tuning', 'RAG / Vector DB', 'FastAPI', 'Docker & Ubuntu', 'Ollama & vLLM', 'TensorRT'],
    intro: {
      title: {
        ko: '비전 엔지니어링을 확장하여 AI 서빙과 시스템을 완성하는 ',
        en: 'Scaling Vision Systems into On-Premise AI Serving Pipelines, ',
      },
      role: {
        ko: 'Edge AI & AI Systems Engineer',
        en: 'Edge AI & AI Systems Engineer',
      },
      name: {
        ko: ' 이민우입니다.',
        en: ' Minwoo Lee.',
      },
      sub: {
        ko: 'C++ 및 비전 엔지니어링을 바탕으로, 온프레미스 AI 서빙(FastAPI, Docker, Ubuntu)과 LLM 파인튜닝/RAG 시스템을 구축하는 확장 역량입니다. 외부 클라우드 API 종속과 비용 없이 로컬 GPU와 온프레미스 인프라 상에서 안정적으로 동작하는 엔드투엔드 AI 시스템을 구현합니다.',
        en: 'Extending core C++ and vision expertise into on-premise AI serving (FastAPI, Docker, Ubuntu) and LLM fine-tuning/RAG pipelines, delivering self-hosted, air-gapped AI solutions without cloud token overhead.',
      },
    },
    competencies: {
      mini: {
        ko: 'Core Competencies',
        en: 'Core Competencies',
      },
      title: {
        ko: '주요 역량',
        en: 'Key Strengths',
      },
      items: [
        {
          icon: 'LLM',
          title: {
            ko: 'LLM Fine-Tuning & Alignment',
            en: 'LLM Fine-Tuning & Alignment',
          },
          description: {
            ko: 'Gemma 기반 LoRA/QLoRA 4-bit 경량 파인튜닝, SFT 및 DPO 선호도 정렬, 환각(Hallucination) 분석 및 LLM-as-a-Judge 자동 평가 프레임워크 구축 (2026 KIIT 학술대회 금상 수상)',
            en: 'Gemma-based LoRA/QLoRA fine-tuning, SFT & DPO preference alignment, hallucination analysis, and LLM-as-a-Judge automated evaluation pipelines (2026 KIIT Gold Award).',
          },
        },
        {
          icon: 'FastAPI',
          title: {
            ko: 'RAG Pipeline & Model Serving',
            en: 'RAG Pipeline & Model Serving',
          },
          description: {
            ko: '문서 업로드 → 파싱 → 임베딩(bge-m3) → Qdrant Vector DB → RAG 검색 → LLM 응답 인라인 인용 추적(Trace) 파이프라인 단독 구축. FastAPI 비동기 서빙 및 Pydantic v2 데이터 검증',
            en: 'Engineered modular RAG pipelines: document parsing, bge-m3 embedding, Qdrant Vector DB retrieval, and citation tracing. High-throughput async FastAPI serving with Pydantic v2.',
          },
        },
        {
          icon: 'Docker',
          title: {
            ko: '인프라 배포 & 실서비스 시스템 통합',
            en: 'Infra Deployment & Service Integration',
          },
          description: {
            ko: 'Ubuntu Server 24.04 LTS 및 Docker 기반의 컨테이너화 배포, Ollama 온프레미스 런타임 최적화. Next.js/React 프론트엔드 및 Spring Boot 백엔드와의 유기적 AI 서빙 연동',
            en: 'Orchestrating Ubuntu Server 24.04 LTS & Docker containerization with local Ollama runtimes, integrating AI microservices seamlessly with Next.js/React and Spring Boot systems.',
          },
        },
      ],
    },
    techs: {
      options: ['aiLlm', 'servingBackend', 'edgeVision'],
      labels: {
        aiLlm: {
          ko: 'LLM & AI Core',
          en: 'LLM & AI Core',
        },
        servingBackend: {
          ko: 'Serving & Infrastructure',
          en: 'Serving & Infrastructure',
        },
        edgeVision: {
          ko: 'Vision AI & Edge',
          en: 'Vision AI & Edge',
        },
      },
      subText: {
        ko: 'AI 모델 파인튜닝부터 서빙, 클라우드/온프레미스 배포, 서비스 통합에 활용되는 기술 스택입니다.',
        en: 'Tech stack applied across AI fine-tuning, model serving, Docker/Ubuntu deployment, and full-stack integration.',
      },
      stacks: {
        aiLlm: [
          { name: 'Ollama', icon: 'ollama' },
          { name: 'Qdrant', icon: 'qdrant' },
          { name: 'bge-m3', icon: 'huggingface' },
          { name: 'PyTorch', icon: 'pytorch' },
          { name: 'Unsloth', icon: 'python' },
          { name: 'Gemma', icon: 'google' },
          { name: 'LoRA / QLoRA', icon: 'python' },
          { name: 'SFT / DPO', icon: 'pytorch' },
          { name: 'HuggingFace', icon: 'huggingface' },
          { name: 'vLLM', icon: 'python' },
        ],
        servingBackend: [
          { name: 'FastAPI', icon: 'fastapi' },
          { name: 'Python', icon: 'python' },
          { name: 'Docker', icon: 'docker' },
          { name: 'Ubuntu Server', icon: 'ubuntu' },
          { name: 'PostgreSQL', icon: 'postgresql' },
          { name: 'MinIO', icon: 'minio' },
          { name: 'NestJS', icon: 'nestjs' },
          { name: 'Redis', icon: 'redis' },
          { name: 'Nginx', icon: 'nginx' },
          { name: 'Git', icon: 'git' },
        ],
        edgeVision: [
          { name: 'YOLO', icon: 'yolo' },
          { name: 'TensorRT', icon: 'nvidia' },
          { name: 'ONNX', icon: 'onnx' },
          { name: 'OpenCV', icon: 'opencv' },
          { name: 'PaddleOCR', icon: 'baidu' },
          { name: 'CUDA', icon: 'nvidia' },
          { name: 'C++', icon: 'cplusplus' },
        ],
      },
    },
    projects: {
      subText: {
        ko: '모델 파인튜닝, RAG 파이프라인, 서빙 서버 및 서비스 개발 프로젝트 포트폴리오입니다.',
        en: 'AI model fine-tuning, modular RAG pipelines, serving microservices, and end-to-end applications.',
      },
      titleText: {
        ko: 'AI 서비스 프로젝트 포트폴리오',
        en: 'AI Service Project Portfolio',
      },
      categoryOptions: ['all'],
      categoryLabels: {
        all: { ko: '전체', en: 'All' },
      },
      items: [
        allCards.dograc('all'),
        allCards.chwieolUpAi('all'),
        allCards.llmAlignment('all'),
        allCards.slowAgingLlm('all'),
        allCards.jobForeigner('all'),
      ],
    },
    printableResume: {
      role: {
        ko: 'AI 서비스 개발자 (Applied AI Engineer / AI Solution Developer)',
        en: 'AI Service Developer (Applied AI Engineer / AI Solution Developer)',
      },
      bio: {
        ko: 'AI 모델 파인튜닝/최적화부터 FastAPI 서빙, Docker/Ubuntu 온프레미스 인프라 배포, 사용자 서비스 연동까지 전 과정을 하나의 파이프라인으로 연결하는 AI 서비스 개발자 이민우입니다.',
        en: 'Applied AI Engineer specializing in bridging AI models to real-world services: from LLM fine-tuning to high-throughput FastAPI serving, Docker/Ubuntu deployment, and frontend integration.',
      },
      summary: [
        {
          ko: '.NET 10/WPF + FastAPI + Qdrant + Ollama 기반 사내 기밀 유출 제로(Zero Data Egress) 통합 데스크톱 RAG 플랫폼 "dograc v0.3.3" 단독 구축 (Docker/SQLite 폴백, Velopack 자동 업데이트, xUnit 50 + pytest 68 통과)',
          en: 'Solely architected Zero Data Egress unified .NET 10/WPF + FastAPI RAG workspace "dograc v0.3.3" with Qdrant, Ollama, Docker/SQLite fallback, and Velopack auto-updates (50 xUnit + 68 pytest passing).',
        },
        {
          ko: 'Ubuntu Server 24.04 LTS 및 Docker 기반 Ollama(Gemma) 채용 메일 전형 분석 & 면접 회고 질문 생성 AI 서빙 서버 "ChwieolUp-AI" 구축 및 백엔드 연동',
          en: 'Engineered & deployed Ollama AI microservice "ChwieolUp-AI" on Ubuntu Server 24.04 LTS via Docker for email analysis and question generation.',
        },
        {
          ko: 'Gemma 기반 SFT / DPO 선호도 정렬 및 LLM-as-a-Judge 자동 평가 연구로 한국정보기술학회(KIIT) 2026 하계 금상, 2025 추계 은상 2년 연속 수상',
          en: 'Won consecutive KIIT Best Paper Awards (2026 Gold, 2025 Silver) for empirical Gemma SFT/DPO alignment and LLM-as-a-Judge evaluation.',
        },
        {
          ko: 'YOLO, Custom CNN, PaddleOCR 파이프라인의 ONNX 및 TensorRT FP16/INT8 가속 엔진 최적화를 통한 추론 지연 시간 73% 단축 (300ms → 80ms)',
          en: 'Accelerated YOLO/OCR pipelines by 73% (300ms -> 80ms) using ONNX Runtime and TensorRT FP16/INT8 engines on edge environments.',
        },
        {
          ko: 'FastAPI / NestJS 백엔드 API, Docker 컨테이너 오케스트레이션, React / Flutter 크로스플랫폼을 아우르는 엔드투엔드 서비스 통합 역량 보유',
          en: 'Demonstrated end-to-end integration across FastAPI/NestJS backends, Docker orchestration, and React/Flutter client applications.',
        },
      ],
      skills: [
        {
          title: { ko: 'AI & LLM Engineering', en: 'AI & LLM Engineering' },
          items: 'Ollama, vLLM, Qdrant (Vector DB), BAAI/bge-m3, RAG Pipeline, Gemma, LoRA/QLoRA (Unsloth), SFT/DPO, PyTorch, HuggingFace',
        },
        {
          title: { ko: 'Model Serving & Backend', en: 'Model Serving & Backend' },
          items: 'FastAPI, Pydantic v2, Python, NestJS, PostgreSQL, MySQL, MinIO, RESTful API, Redis, TypeORM',
        },
        {
          title: { ko: 'Vision AI & Edge Acceleration', en: 'Vision AI & Edge Acceleration' },
          items: 'YOLO, TensorRT, ONNX Runtime, OpenCV, PaddleOCR, CUDA, C++',
        },
        {
          title: { ko: 'Infrastructure & Deployment', en: 'Infrastructure & Deployment' },
          items: 'Docker, Docker Compose, Ubuntu Server 24.04 LTS, Nginx, Linux, Git, GitHub Actions',
        },
      ],
      projects: [
        {
          title: 'dograc v0.3.3 (사내 기밀 유출 제로 통합 WPF 데스크톱 RAG 워크스페이스)',
          role: 'Systems & AI Engineer (1인 단독 개발, 100%)',
          tech: 'C# .NET 10, WPF, WebView2, FastAPI 0.115, PostgreSQL 16, Qdrant, Ollama(Qwen2.5), bge-m3, Velopack, Docker/SQLite',
          bullets: [
            {
              ko: '사내 기밀 유출 제로(Zero Data Egress) 원칙 하에 .NET 10/WPF 통합 데스크톱 앱(6개 페이지·Light/Dark KDS UI·WebView2 PDF 미리보기)과 FastAPI RAG 백엔드 단독 구축',
              en: 'Solely built a Zero Data Egress unified .NET 10/WPF desktop app (6 pages, Light/Dark KDS UI, WebView2 PDF preview) backed by async FastAPI.',
            },
            {
              ko: 'External/Managed 로컬 서비스 오케스트레이션, Docker/SQLite 자동 폴백, 인라인 인용·Evidence 감사 및 Velopack 원클릭 자동 업데이트 구현 (xUnit 50 + pytest 68 통과)',
              en: 'Implemented External/Managed service orchestration, Docker/SQLite auto-fallback, inline citation Evidence audit, and Velopack auto-updates (50 xUnit + 68 pytests passing).',
            },
          ],
        },
        {
          title: 'ChwieolUp-AI (취업 준비 플랫폼 AI 서빙 마이크로서비스)',
          role: 'AI Engineer & MLOps (AI 서빙 전담)',
          tech: 'Python, FastAPI, Ollama, Gemma, Pydantic v2, Docker, Ubuntu Server 24.04 LTS',
          bullets: [
            {
              ko: 'Ollama(Gemma) 기반 채용 메일 전형 단계 자동 분류 및 맞춤형 면접 회고 질문 생성 파이프라인 개발',
              en: 'Developed Ollama (Gemma) pipeline for recruitment email stage classification and interview retrospective question generation.',
            },
            {
              ko: 'Ubuntu Server 24.04 LTS 환경에서 Docker 컨테이너화 배포 및 Spring Boot 백엔드 연동 지원',
              en: 'Containerized and deployed on Ubuntu Server 24.04 LTS via Docker, integrating with Spring Boot backend.',
            },
          ],
        },
        {
          title: 'LLM Alignment & Domain Fine-Tuning Research',
          role: 'AI Researcher (KIIT 금상/은상 2년 연속 수상)',
          tech: 'Python, PyTorch, Gemma, Unsloth, DPO, SFT, LoRA, HuggingFace',
          bullets: [
            {
              ko: 'Instruction-Tuned Gemma 모델 SFT 및 DPO 선호도 정렬 효과 실증 분석 (2026 KIIT 하계 학술대회 금상)',
              en: 'Empirical analysis on SFT and DPO preference alignment in Gemma instruction-tuned models (2026 KIIT Gold Award).',
            },
            {
              ko: '저속노화 의학 문헌 도메인 특화 JSONL 데이터셋 정제 및 LoRA 경량 파인튜닝 연구 (2025 KIIT 추계 은상)',
              en: 'Domain-specific JSONL dataset curation and lightweight LoRA fine-tuning for health literature (2025 KIIT Silver Award).',
            },
          ],
        },
        {
          title: 'Micro-pipette Detection & Hybrid OCR System',
          role: 'AI & Vision Engineer (100%)',
          tech: 'Python, OpenCV, PyTorch, YOLO, PaddleOCR, TensorRT, ONNX',
          bullets: [
            {
              ko: 'YOLO 객체 검출과 Custom CNN/PaddleOCR 결합 하이브리드 파이프라인 설계',
              en: 'Designed hybrid vision pipeline combining YOLO object detection with custom CNN and PaddleOCR.',
            },
            {
              ko: 'ONNX 변환 및 TensorRT FP16/INT8 최적화를 통한 추론 시간 73% 단축 (300ms → 80ms)',
              en: 'Accelerated edge inference by 73% (300ms -> 80ms) via ONNX Runtime and TensorRT FP16/INT8 optimization.',
            },
          ],
        },
        {
          title: 'JobForeigner (JobTalk) 다국어 채용 플랫폼',
          role: 'Frontend & API Integration Lead',
          tech: 'React, TypeScript, FastAPI, TanStack Query, Kakao Map',
          bullets: [
            {
              ko: 'FastAPI 백엔드와 연동된 외국인 구인구직 및 Kakao Map 공간 필터링 프론트엔드 총괄',
              en: 'Led frontend development for multilingual employment platform integrated with FastAPI and Kakao Maps.',
            },
          ],
        },
      ],
      research: [
        {
          ko: '2026 한국정보기술학회(KIIT) 하계 학술대회 금상 (DPO 정렬 연구)',
          en: '2026 KIIT Summer Conference Best Paper Gold Award (DPO Alignment)',
        },
        {
          ko: '2025 한국정보기술학회(KIIT) 추계 학술대회 은상 (저속노화 도메인 LLM 파인튜닝)',
          en: '2025 KIIT Fall Conference Best Paper Silver Award (Domain LLM Fine-Tuning)',
        },
        {
          ko: 'KCI 등재 학술지 논문 게재 (모바일 기부 플랫폼 투명성 연구)',
          en: 'KCI-Indexed Journal Publication (Mobile Transparency Architecture)',
        },
      ],
    },
    pdfFilename: {
      ko: '이민우_AI_Service_Developer_Applied_AI_Engineer.pdf',
      en: 'Minwoo_Lee_Applied_AI_Engineer.pdf',
    },
  },

  // 1. Computer Vision & C++ Software Engineer (PRIMARY)
  'computer-vision': {
    id: 'computer-vision',
    canonicalPath: '/computer-vision',
    aliases: ['computervision', 'vision', 'cv', 'cpp-vision'],
    navTitle: {
      ko: '계측·검사 알고리즘 엔지니어',
      en: 'Metrology & Inspection Algorithm Engineer',
    },
    badge: {
      ko: 'Primary Track · Metrology / Inspection / Real-Time Vision',
      en: 'Primary Track · Metrology / Inspection / Real-Time Vision',
    },
    portalDescription: {
      ko: '산업용 계측·검사 환경에서 C++/MFC 실시간 Vision SW, 영상 계측 알고리즘, 멀티스레드 안정화 및 AI 추론 최적화를 수행합니다.',
      en: 'Developing real-time C++/MFC vision software, image metrology algorithms, multithreaded reliability, and optimized AI inference for industrial inspection systems.',
    },
    heroTags: [
      'C++',
      'Computer Vision',
      'OpenCV',
      'Multithreading',
      'TensorRT',
      'Jetson Orin Nano',
      'HALCON',
      'Real-Time Systems',
    ],
    intro: {
      title: {
        ko: '계측·검사 알고리즘을 실시간 Vision SW로 구현합니다.',
        en: 'Engineering metrology and inspection algorithms for real-time vision systems.',
      },
      role: {
        ko: '',
        en: '',
      },
      name: {
        ko: '',
        en: '',
      },
      sub: {
        ko: '광학·노이즈·연산 제약이 있는 산업용 검사 환경에서 영상처리와 치수 계측, C++/Windows 실시간 처리, 장비 연동 및 AI 추론 최적화를 연결합니다.',
        en: 'I connect image processing and dimensional measurement with real-time C++/Windows execution, equipment integration, and AI inference optimization under optical, noise, and compute constraints.',
      },
    },
    competencies: {
      mini: {
        ko: 'Core Competencies',
        en: 'Core Competencies',
      },
      title: {
        ko: '핵심 기술 역량',
        en: 'Core Technical Skills',
      },
      items: [
        {
          icon: 'C++',
          title: {
            ko: 'Real-Time Inspection SW & C++',
            en: 'Real-Time Inspection Software & C++',
          },
          description: {
            ko: '기존 C++/MFC 검사 실행 경로를 추적해 ROI 판정과 Variation 분리 로깅을 구현하고, HALCON 특징 백엔드 330개 후보 처리 p50을 76.3ms에서 44.8ms로 41% 단축(288개 합성 변형 bit-identical 검증)했습니다.',
            en: 'Extended ROI decisions and separated Variation logging in a legacy C++/MFC inspection pipeline, and cut HALCON feature-backend p50 for 330 candidates from 76.3 ms to 44.8 ms (41%) with bit-identical output across 288 synthetic variants.',
          },
        },
        {
          icon: 'OpenCV',
          title: {
            ko: 'Precision Computer Vision & Measurement',
            en: 'Precision Computer Vision & Measurement',
          },
          description: {
            ko: '저대비·응집 입자 영상에 CLAHE, Distance Transform, Watershed를 적용하고 캘리브레이션 기반 Feret Diameter와 형상 지표를 산출했습니다.',
            en: 'Applied CLAHE, distance transforms, and Watershed to low-contrast aggregated-particle images, then computed calibration-based Feret diameters and geometric metrics.',
          },
        },
        {
          icon: 'TensorRT',
          title: {
            ko: 'Inference Optimization & Edge AI',
            en: 'Inference Optimization & Edge AI',
          },
          description: {
            ko: 'YOLO·CNN·OCR 파이프라인을 ONNX Runtime·TensorRT로 최적화해 실측 지연을 300ms에서 80ms로 단축했습니다. PatchCore ONNX/TensorRT C++·CUDA 런타임에서는 bottle 기준 end-to-end 28.43× 가속(MVTec AD 15개 카테고리 macro image AUROC 0.9833)을 기록했습니다.',
            en: 'Optimized a YOLO/CNN/OCR pipeline with ONNX Runtime and TensorRT, reducing measured latency from 300 ms to 80 ms. In the PatchCore ONNX/TensorRT C++ + CUDA runtime, achieved a 28.43× end-to-end speedup over CPU on bottle (0.9833 macro image AUROC across 15 MVTec AD categories).',
          },
        },
        {
          icon: 'C++',
          title: {
            ko: 'Debugging & Software Reliability',
            en: 'Debugging & Software Reliability',
          },
          description: {
            ko: '멀티스레드 처리 흐름과 로그를 추적해 UI 프리징을 개선하고 메모리 손상과 비정상 종료 원인을 분석하고 있습니다.',
            en: 'Traced multithreaded execution and logs to address UI freezing and am investigating memory corruption and abnormal termination.',
          },
        },
      ],
    },
    techs: {
      options: ['coreCpp', 'visionAi', 'inspection', 'systems'],
      labels: {
        coreCpp: {
          ko: 'Core C++ & Systems (실무 주력)',
          en: 'Core C++ & Systems',
        },
        visionAi: {
          ko: 'Vision AI & Edge (로봇/엣지 가속)',
          en: 'Vision AI & Edge',
        },
        inspection: {
          ko: 'Computer Vision & Inspection (영상 계측)',
          en: 'Vision & Inspection',
        },
        systems: {
          ko: 'Systems & Integration (시스템/연동)',
          en: 'Systems & Infrastructure',
        },
      },
      subText: {
        ko: 'C++/MFC 기반 Windows 소프트웨어 개발을 중심으로 컴퓨터 비전, 디버깅, 클라이언트·서버 연동 경험을 정리했습니다.',
        en: 'C++/MFC Windows development with experience in computer vision, debugging, and client–server integration.',
      },
      stacks: {
        coreCpp: [
          { name: 'C++ (C++17/20)', icon: 'cplusplus' },
          { name: 'Multithreading', icon: 'cplusplus' },
          { name: 'Memory Optimization', icon: 'cplusplus' },
          { name: 'OpenCV', icon: 'opencv' },
          { name: 'MFC', icon: 'cplusplus' },
          { name: 'Visual Studio', icon: 'visualstudio' },
          { name: 'Win32 API', icon: 'windows' },
        ],
        visionAi: [
          { name: 'TensorRT (FP16/INT8)', icon: 'nvidia' },
          { name: 'CUDA', icon: 'nvidia' },
          { name: 'Jetson Orin Nano', icon: 'nvidia' },
          { name: 'ONNX Runtime', icon: 'onnx' },
          { name: 'YOLO', icon: 'yolo' },
          { name: 'PyTorch', icon: 'pytorch' },
          { name: 'Python', icon: 'python' },
        ],
        inspection: [
          { name: 'HALCON', icon: 'opencv' },
          { name: 'Watershed / Morphology', icon: 'opencv' },
          { name: 'Sub-pixel Measurement', icon: 'opencv' },
          { name: 'Ring Buffer Pipeline', icon: 'cplusplus' },
          { name: 'PaddleOCR', icon: 'python' },
          { name: 'Defect Inspection', icon: 'opencv' },
        ],
        systems: [
          { name: 'Linux / Ubuntu', icon: 'linux' },
          { name: 'CMake', icon: 'cmake' },
          { name: 'Git', icon: 'git' },
          { name: 'Socket / IPC', icon: 'linux' },
          { name: 'Docker', icon: 'docker' },
          { name: 'C# / WPF', icon: 'dotnet' },
        ],
      },
    },
    projects: {
      subText: {
        ko: '광학·노이즈·연산 제약을 정의하고 영상 알고리즘, 추론 런타임, 검증 지표로 해결한 선별 R&D 프로젝트입니다.',
        en: 'Selected R&D projects that define optical, noise, and compute constraints and address them through vision algorithms, inference runtimes, and measurable validation.',
      },
      titleText: {
        ko: '개인·연구 프로젝트',
        en: 'Selected Projects',
      },
      categoryOptions: ['all'],
      categoryLabels: {
        all: { ko: '전체', en: 'All' },
      },
      items: [
        allCards.pipetOcr('all'),
        allCards.edgeAnomaly('all'),
        allCards.dograc('all'),
      ],
      otherProjects: {
        subText: {
          ko: '이전 영상처리 유틸리티, LLM 연구, 모바일 앱 및 웹 개발 프로젝트 아카이브입니다.',
          en: 'Archive of earlier image-processing utilities, LLM research, mobile apps, and web systems.',
        },
        titleText: {
          ko: '기타 작업 (Other Work)',
          en: 'Other Work',
        },
        categoryOptions: ['all', 'vision', 'ai', 'mobile', 'web'],
        categoryLabels: {
          all: { ko: '전체', en: 'All' },
          vision: { ko: '영상처리 & 유틸리티', en: 'Vision & Utilities' },
          ai: { ko: 'AI / LLM 연구', en: 'AI & Research' },
          mobile: { ko: '모바일 앱', en: 'Mobile Apps' },
          web: { ko: '웹 시스템', en: 'Web Systems' },
        },
        items: [
          // Earlier Vision & Utilities
          allCards.semParticle('vision'),
          allCards.sevenSegmentOcr('vision'),
          allCards.qlogAnalyzer('vision'),
          // AI & Research
          allCards.chwieolUpAi('ai'),
          allCards.llmAlignment('ai'),
          allCards.slowAgingLlm('ai'),
          // Mobile Apps
          allCards.geumpumta('mobile'),
          allCards.yeSang('mobile'),
          allCards.saSang('mobile'),
          allCards.uhdyl('mobile'),
          allCards.chirpaid('mobile'),
          // Web Systems
          allCards.jobForeigner('web'),
          allCards.joinUs('web'),
          allCards.babzip('web'),
          allCards.cakeWorkshop('web'),
        ],
      },
    },
    printableResume: {
      role: {
        ko: 'Metrology & Inspection Algorithm Engineer | Real-Time C++ Vision | Edge AI',
        en: 'Metrology & Inspection Algorithm Engineer | Real-Time C++ Vision | Edge AI',
      },
      bio: {
        ko: '산업용 계측·검사 시스템에서 영상처리와 치수 계측 알고리즘을 C++/Windows 실시간 SW로 구현하고, 장비 연동과 AI 추론 최적화까지 연결하는 R&D 엔지니어 이민우입니다.',
        en: 'R&D engineer implementing image-processing and dimensional-metrology algorithms in real-time C++/Windows inspection software, with experience spanning equipment integration and optimized AI inference.',
      },
      summary: [
        {
          ko: '시냅스이미징(Synapse Imaging)에서 C++/MFC 기반 산업용 비전 검사 SW 개발(양품조건 ROI 판정 통합, Variation 결과 분리 로깅) 및 멀티스레드 메모리 오류 분석(진행 중)·이상 탐지 검토 수행',
          en: 'Developing C++/MFC industrial vision inspection SW at Synapse Imaging (good-condition ROI, separated Variation logging), investigating multi-threaded memory errors (in progress), and evaluating anomaly detection models.',
        },
        {
          ko: 'Industrial Vision Intelligence Platform(Monitoring·Teaching·Engineering 영역 및 설비 Client·서버·AI Worker 일부): Python Client TUI, WebSocket·Windows Named Pipe IPC, C# HDBSCAN·Gaussian KDE(DLL 연동), DINOv2·DINOv3 AI Experiment Lab 구현',
          en: 'Industrial Vision Intelligence Platform (Monitoring, Teaching, Engineering, equipment Client, server & AI Worker): Python Client TUI, WebSocket/Windows Named Pipe IPC, C# HDBSCAN/KDE via DLL, and DINOv2/DINOv3 AI Experiment Lab.',
        },
        {
          ko: '학부연구생 프로젝트로 YOLO + Custom CNN + PaddleOCR 파이프라인을 구축하고 ONNX Runtime·TensorRT 추론 최적화를 통해 실측 처리 시간 300ms → 80ms(약 73.3% 감소) 달성',
          en: 'Built a YOLO + Custom CNN + PaddleOCR vision pipeline during undergraduate research, reducing measured latency from 300ms to 80ms (~73.3% reduction) via ONNX Runtime and TensorRT.',
        },
        {
          ko: 'PatchCore 기반 비지도 이상 탐지(ONNX/TensorRT C++17·CUDA 런타임, MVTec AD 15개 카테고리 macro image AUROC 0.9833·bottle 28.43× 가속) 및 로컬 RAG 통합 WPF 데스크톱 플랫폼(dograc v0.3.3, .NET 10/WPF·FastAPI·스토리지 폴백·Velopack, 2026.07~2026.11) 개발',
          en: 'Built PatchCore visual anomaly detection (ONNX/TensorRT C++17 + CUDA runtime, 0.9833 macro image AUROC across 15 MVTec AD categories, 28.43× bottle speedup) and an Offline RAG Platform (dograc v0.3.3, .NET 10/WPF, FastAPI, storage fallback & Velopack, 2026.07–2026.11).',
        },
        {
          ko: '한국정보기술학회(KIIT) 2년 연속 우수논문상(2026 금상, 2025 은상) 수상 및 KCI 등재 학술지 논문 게재',
          en: 'Won consecutive KIIT Best Paper Awards (2026 Gold, 2025 Silver) and published in a KCI-indexed journal.',
        },
      ],
      skills: [
        {
          title: { ko: 'C++ & Windows Systems', en: 'C++ & Windows Systems' },
          items: 'C++, MFC, Windows, Multithreading, Debugging, Windows Named Pipe IPC, DLL Interface',
        },
        {
          title: { ko: 'Computer Vision & AI Inference', en: 'Computer Vision & AI Inference' },
          items: 'OpenCV, YOLO, PaddleOCR, ONNX Runtime, TensorRT, PatchCore, EfficientAD, HDBSCAN, Gaussian KDE',
        },
        {
          title: { ko: 'Platform & Backend Integration', en: 'Platform & Backend Integration' },
          items: 'Python, C#, WebSocket, REST API, FastAPI, Velopack, DINOv2 / DINOv3',
        },
        {
          title: { ko: 'Development Environment', en: 'Development Environment' },
          items: 'Visual Studio, Git, Linux / Ubuntu, Docker, SQLite, Qdrant',
        },
      ],
      projects: [
        {
          title: 'Micro-Pipette Detection & OCR System (2025.05 ~ 2026.02)',
          role: 'Undergraduate Research Project',
          tech: 'Python, YOLO, Custom CNN, PaddleOCR, ONNX Runtime, TensorRT, OpenCV',
          bullets: [
            {
              ko: 'YOLO 객체 탐지, Custom CNN, PaddleOCR를 결합한 마이크로피펫 분주량 인식 파이프라인 구축',
              en: 'Built a micro-pipette volume recognition pipeline combining YOLO detection, Custom CNN, and PaddleOCR.',
            },
            {
              ko: 'ONNX Runtime 및 TensorRT 추론 최적화를 통해 실측 처리 시간 300ms → 80ms(약 73.3% 감소) 달성',
              en: 'Reduced measured inference latency from 300ms to 80ms (~73.3% reduction) using ONNX Runtime and TensorRT.',
            },
          ],
        },
        {
          title: 'PatchCore-Based Visual Anomaly Detection (2026)',
          role: 'Personal / Vision R&D Project',
          tech: 'Python, PyTorch, PatchCore, ONNX, TensorRT, C++17, CUDA, Jetson Orin Nano',
          bullets: [
            {
              ko: '정상 이미지만으로 학습하는 PatchCore 파이프라인에서 사전학습 CNN 특징 추출, Memory Bank, Coreset Sampling 및 해시 추적 ONNX/TensorRT C++17·CUDA 런타임 구현',
              en: 'Implemented pretrained CNN feature extraction, Memory Bank, Coreset Sampling, and a hash-traced ONNX/TensorRT C++17 + CUDA runtime for normal-only PatchCore anomaly detection.',
            },
            {
              ko: 'MVTec AD 15개 카테고리 macro image AUROC 0.9833(pixel 0.9798), 비동기 타일 CUDA로 bottle 기준 CPU 대비 end-to-end 28.43× 가속 및 4,000프레임 연속 운전(1.964 images/s, 최대 GPU 63.9°C) 검증',
              en: 'Recorded 0.9833 macro image AUROC (0.9798 pixel) across 15 MVTec AD categories, a 28.43× end-to-end speedup over CPU on bottle via async tiled CUDA, and a 4,000-frame sustained run (1.964 images/s, max GPU 63.9°C).',
            },
          ],
        },
        {
          title: 'Offline RAG Platform for Document Question Answering (2026.07 – 2026.11)',
          role: 'Solo Systems & AI Project (dograc v0.3.3)',
          tech: 'C# .NET 10, WPF, FastAPI, PostgreSQL, Qdrant, Ollama, SQLite, Velopack',
          bullets: [
            {
              ko: '외부 데이터 유출 제로(Zero Data Egress) 통합 .NET 10/WPF 데스크톱 앱과 FastAPI 로컬 RAG 파이프라인(인라인 인용·Evidence 감사·WebView2 PDF 미리보기) 단독 구현',
              en: 'Built a Zero Data Egress unified .NET 10/WPF desktop app and async FastAPI local RAG pipeline with inline citations, Evidence audit, and WebView2 PDF preview.',
            },
            {
              ko: 'External/Managed 로컬 서비스 오케스트레이션, Docker/SQLite 자동 폴백, xUnit 50·pytest 68 테스트 및 Velopack v0.3.3 자동 업데이트 배포 구축',
              en: 'Implemented External/Managed service orchestration, adaptive Docker/SQLite fallback, 50 xUnit + 68 pytest suites, and Velopack v0.3.3 auto-update releases.',
            },
          ],
        },
      ],
      research: [
        {
          ko: '2026 한국정보기술학회(KIIT) 하계 학술대회 금상 (DPO 정렬 연구)',
          en: '2026 KIIT Summer Conference Best Paper Gold Award (DPO Alignment)',
        },
        {
          ko: '2025 한국정보기술학회(KIIT) 추계 학술대회 은상 (도메인 특화 LLM 파인튜닝)',
          en: '2025 KIIT Fall Conference Best Paper Silver Award (Domain LLM Fine-Tuning)',
        },
        {
          ko: 'KCI 등재 학술지 논문 게재 (한국정보기술학회논문지)',
          en: 'KCI-Indexed Journal Publication (KIIT Journal)',
        },
        {
          ko: 'LG Aimers 6기 과정 수료 (LG AI Research)',
          en: 'LG Aimers 6th Generation AI Professional Certificate (LG AI Research)',
        },
      ],
    },
    pdfFilename: {
      ko: '이민우_Computer_Vision_CPP_Software_Engineer.pdf',
      en: 'Minwoo_Lee_Computer_Vision_Engineer.pdf',
    },
  },

  // 2. Previous Work — Mobile Applications
  'app-dev': {
    id: 'app-dev',
    canonicalPath: '/app-dev',
    aliases: ['app', 'mobile', 'appdev'],
    navTitle: {
      ko: '모바일 앱',
      en: 'Mobile Apps',
    },
    badge: {
      ko: 'Mobile Apps',
      en: 'Mobile Apps',
    },
    portalDescription: {
      ko: 'Flutter & React Native 크로스플랫폼, iOS Screen Time 연동, 양대 마켓 정식 출시 및 실서비스 운영 경험',
      en: 'Cross-platform mobile applications in Flutter & React Native, dual app store launches, iOS Screen Time integration, and production operation.',
    },
    heroTags: ['Flutter', 'React Native', 'Riverpod', 'Zustand', 'iOS Screen Time', 'App Store'],
    intro: {
      title: {
        ko: '실제 사용자를 위한 서비스를 배포하고 운영한 ',
        en: 'Shipping and Operating Production Mobile Services, ',
      },
      role: {
        ko: 'Mobile Application Developer',
        en: 'Mobile Application Developer',
      },
      name: {
        ko: ' 이민우입니다.',
        en: ' Minwoo Lee.',
      },
      sub: {
        ko: 'Flutter 및 React Native를 기반으로 iOS와 Android 양대 마켓에 정식 출시된 실서비스를 구축하고 운영했습니다. 실제 사용자를 대상으로 한 모바일 소프트웨어 배포, Riverpod/Zustand 상태 관리, 네이티브 OS API(iOS Screen Time) 연동 경험을 보유하고 있습니다.',
        en: 'Shipped production mobile applications to both App Store and Google Play using Flutter and React Native. Demonstrates proven ability to ship, maintain, and operate user-facing software at scale.',
      },
    },
    competencies: {
      mini: {
        ko: 'Core Competencies',
        en: 'Core Competencies',
      },
      title: {
        ko: '주요 역량',
        en: 'Key Strengths',
      },
      items: [
        {
          icon: 'Flutter',
          title: {
            ko: '크로스플랫폼 모바일 아키텍처',
            en: 'Cross-Platform Architecture',
          },
          description: {
            ko: 'Flutter(Riverpod) 및 React Native(Zustand) 기반 계층형 MVVM 구조 설계. 상태와 비즈니스 로직을 완벽 분리하여 안정적인 UI 렌더링 보장',
            en: 'Designing layered MVVM architecture in Flutter and React Native, cleanly isolating business logic from UI rendering.',
          },
        },
        {
          icon: 'iOS',
          title: {
            ko: '네이티브 연동 & 시스템 API',
            en: 'Native Integration & System APIs',
          },
          description: {
            ko: 'iOS Screen Time(FamilyControls/ManagedSettings) 네이티브 채널 연동, 교내 Wi-Fi IP 게이트웨이 검증 및 무오차 백그라운드 타이머 구현',
            en: 'Integrating native iOS Screen Time APIs, campus Wi-Fi IP gateway verification, and drift-free background timer synchronization.',
          },
        },
        {
          icon: 'App Store',
          title: {
            ko: '양대 마켓 배포 & 프로덕션 운영',
            en: 'Store Deployment & Production Ops',
          },
          description: {
            ko: 'App Store Connect & Google Play Console 심사 가이드라인 대응, 인증서/프로비저닝 프로파일 관리 및 유저 피드백 기반 지속적 업데이트',
            en: 'Managing end-to-end App Store and Play Store releases, handling store review guidelines, signing certificates, and iterative updates.',
          },
        },
      ],
    },
    techs: {
      options: ['mobileCore', 'platformApi', 'mobileTools'],
      labels: {
        mobileCore: {
          ko: 'Mobile Core & State',
          en: 'Mobile Core & State',
        },
        platformApi: {
          ko: 'Platform & APIs',
          en: 'Platform & APIs',
        },
        mobileTools: {
          ko: 'DevOps & Tooling',
          en: 'DevOps & Tooling',
        },
      },
      subText: {
        ko: '모바일 애플리케이션 개발 및 마켓 출시에 사용되는 기술 스택입니다.',
        en: 'Tech stack for cross-platform app development and store delivery.',
      },
      stacks: {
        mobileCore: [
          { name: 'Flutter', icon: 'flutter' },
          { name: 'Dart', icon: 'dart' },
          { name: 'React Native', icon: 'react' },
          { name: 'Expo', icon: 'expo' },
          { name: 'TypeScript', icon: 'typescript' },
          { name: 'Riverpod', icon: 'flutter' },
          { name: 'Zustand', icon: 'react' },
        ],
        platformApi: [
          { name: 'iOS', icon: 'apple' },
          { name: 'Android', icon: 'android' },
          { name: 'WebSocket', icon: 'socketdotio' },
          { name: 'REST API', icon: 'fastapi' },
          { name: 'SQLite', icon: 'sqlite' },
        ],
        mobileTools: [
          { name: 'App Store', icon: 'apple' },
          { name: 'Google Play', icon: 'googleplay' },
          { name: 'Figma', icon: 'figma' },
          { name: 'Git', icon: 'git' },
          { name: 'GitHub', icon: 'github' },
        ],
      },
    },
    projects: {
      subText: {
        ko: '주요 모바일 앱 및 기타 프로젝트 개발 경험입니다.',
        en: 'Featured mobile apps and cross-domain engineering projects.',
      },
      titleText: {
        ko: '모바일 프로젝트 포트폴리오',
        en: 'Mobile Projects Portfolio',
      },
      categoryOptions: ['all'],
      categoryLabels: {
        all: { ko: '전체', en: 'All' },
      },
      items: [
        allCards.geumpumta('all'),
        allCards.uhdyl('all'),
        allCards.chirpaid('all'),
        allCards.yeSang('all'),
        allCards.saSang('all'),
      ],
    },
    printableResume: {
      role: {
        ko: '모바일 애플리케이션 개발자 (Flutter & React Native)',
        en: 'Mobile Application Developer (Flutter & React Native)',
      },
      bio: {
        ko: 'Flutter와 React Native 크로스플랫폼을 기반으로 양대 마켓에 서비스를 배포하고 사용자 가치를 창출하는 모바일 앱 개발자 이민우입니다.',
        en: 'Mobile developer experienced in deploying production apps to App Store & Google Play using Flutter and React Native with clean MVVM state architectures.',
      },
      summary: [
        {
          ko: 'Flutter 기반 대학생 학습 인증 및 랭킹 서비스 "금품타" iOS/Android 양대 마켓 정식 출시 및 서비스 운영',
          en: 'Shipped & maintained "Geumpumta" study-tracking app on App Store & Google Play using Flutter.',
        },
        {
          ko: 'iOS Screen Time API(ManagedSettings) 네이티브 채널 연동 및 교내 Wi-Fi IP 게이트웨이 검증 아키텍처 구축',
          en: 'Integrated iOS Screen Time APIs and campus Wi-Fi IP validation architecture.',
        },
        {
          ko: 'React Native & Expo 기반 못난이 농산물 모바일 커머스 "UhDyL" 장바구니 전역 상태(Zustand) 및 무한 스크롤 구현',
          en: 'Engineered React Native / Expo direct-trade commerce app "UhDyL" with Zustand global state.',
        },
        {
          ko: 'KCI 등재 학술지 논문 게재 (기부 투명성 모바일 애플리케이션 아키텍처 연구)',
          en: 'Published in KCI-indexed journal on transparent mobile donation architectures.',
        },
      ],
      skills: [
        {
          title: { ko: 'Mobile Technologies', en: 'Mobile Technologies' },
          items: 'Flutter, Dart, React Native, Expo, TypeScript, Riverpod, Zustand, Provider',
        },
        {
          title: { ko: 'Platform & APIs', en: 'Platform & APIs' },
          items: 'iOS Screen Time API, FamilyControls, Android Services, REST API, WebSocket, SQLite',
        },
        {
          title: { ko: 'Deployment & Tools', en: 'Deployment & Tools' },
          items: 'App Store Connect, Google Play Console, TestFlight, Figma, Git, GitHub',
        },
      ],
      projects: [
        {
          title: 'Geumpumta (금품타)',
          role: 'Lead Mobile Developer',
          tech: 'Flutter, Dart, Riverpod, iOS Screen Time API, Wi-Fi Verification',
          bullets: [
            {
              ko: 'App Store & Google Play 양대 마켓 정식 출시 및 서비스 운영',
              en: 'Launched and operated on both App Store and Google Play.',
            },
            {
              ko: 'Heartbeat 기반 무오차 백그라운드 타이머 및 교내 IP 게이트웨이 인증 시스템 구축',
              en: 'Implemented zero-drift heartbeat background timer and campus IP verification.',
            },
          ],
        },
        {
          title: 'UhDyL (어딜)',
          role: 'Mobile Frontend Developer',
          tech: 'React Native, Expo, TypeScript, Zustand',
          bullets: [
            {
              ko: '못난이 농산물 모바일 직거래 커머스 플랫폼 프론트엔드 구축',
              en: 'Built mobile D2C agricultural commerce platform in React Native.',
            },
            {
              ko: 'Zustand 기반 장바구니 전역 상태 관리 및 인터랙티브 결제 UX 구현',
              en: 'Engineered global Zustand cart state and smooth checkout interaction.',
            },
          ],
        },
        {
          title: 'Chirp-aid',
          role: 'Mobile App Developer',
          tech: 'Flutter, Dart, Riverpod, WebSocket',
          bullets: [
            {
              ko: '보육원 기부 투명성 모바일 앱 개발 및 KCI 등재 학술지 논문 게재',
              en: 'Developed transparent donation app and published paper in KCI journal.',
            },
          ],
        },
        {
          title: 'Yesang (예상)',
          role: 'Solo Mobile Developer (100%)',
          tech: 'React Native, Expo, TypeScript, Zustand, TanStack Query, SecureStore',
          bullets: [
            {
              ko: '경조사 금전 기록 모바일 장부 앱 개발 및 서버 API / 게스트 모드 공통 도메인 추상화',
              en: 'Architected mobile expense ledger with unified domain abstraction for server APIs and guest SecureStore.',
            },
            {
              ko: 'React Query 캐싱, Zod 폼 검증, Axios 토큰 갱신 및 AdMob 수익화 연동',
              en: 'Integrated React Query caching, Zod form validations, token rotation, and AdMob monetization.',
            },
          ],
        },
        {
          title: 'SaSang (사상)',
          role: 'Solo Mobile Developer (100%)',
          tech: 'React Native, Expo, TypeScript, SVG, Reanimated, Zustand, Turborepo',
          bullets: [
            {
              ko: 'GIS 행정경계 벡터 데이터 전처리 파이프라인 및 SVG ClipPath 기반 커스텀 포토 렌더러 개발',
              en: 'Engineered GIS vector pre-processing pipeline and SVG ClipPath custom photo-first map renderer.',
            },
            {
              ko: 'Reanimated 60fps 핀치 줌/팬 제스처 인터랙션 및 Local-first 오프라인 사진 아카이브 구축',
              en: 'Delivered 60fps pinch-and-pan gestures with Reanimated and local-first offline photo storage.',
            },
          ],
        },
      ],
      research: [
        {
          ko: 'KCI 등재 학술지 논문 게재 (모바일 기부 플랫폼 투명성 연구)',
          en: 'KCI-Indexed Journal Publication (Mobile Transparency Architecture)',
        },
        {
          ko: '2026 한국정보기술학회(KIIT) 하계 학술대회 금상',
          en: '2026 KIIT Summer Conference Best Paper Gold Award',
        },
      ],
    },
    pdfFilename: {
      ko: '이민우_Mobile_App_Developer.pdf',
      en: 'Minwoo_Lee_Mobile_App_Developer.pdf',
    },
  },

  // 3. Previous Work — Web & Full-Stack Projects
  'software-engineer': {
    id: 'software-engineer',
    canonicalPath: '/software-engineer',
    aliases: ['software-enginner', 'softwareengineer', 'software', 'se', 'web-fullstack'],
    navTitle: {
      ko: '웹 & 풀스택',
      en: 'Web & Full-Stack',
    },
    badge: {
      ko: 'Web & Full-Stack',
      en: 'Web & Full-Stack',
    },
    portalDescription: {
      ko: 'React/TypeScript 프론트엔드부터 NestJS/FastAPI 백엔드, MySQL ACID 트랜잭션, Docker 배포까지의 풀스택 시스템 아키텍처',
      en: 'Full-stack software engineering spanning React/TypeScript, NestJS/FastAPI backends, MySQL ACID transactions, and Docker containerization.',
    },
    heroTags: ['React', 'TypeScript', 'NestJS', 'FastAPI', 'Docker', 'MySQL', 'Full-Stack'],
    intro: {
      title: {
        ko: '사용자 인터페이스부터 백엔드 인프라까지 구축한 ',
        en: 'Delivering Cohesive Software Architectures from UI to Backend, ',
      },
      role: {
        ko: 'Web & Full-Stack Software Engineer',
        en: 'Web & Full-Stack Software Engineer',
      },
      name: {
        ko: ' 이민우입니다.',
        en: ' Minwoo Lee.',
      },
      sub: {
        ko: '사용자 친화적 React/TypeScript 웹 프론트엔드와 NestJS/FastAPI 기반의 모듈형 백엔드, MySQL 데이터 모델링 및 Docker 컨테이너 배포를 아우르는 풀스택 시스템 구축 경험입니다.',
        en: 'Full-stack software engineering background covering modular React/TS frontends, RESTful backends, relational data modeling, and containerized deployments.',
      },
    },
    competencies: {
      mini: {
        ko: 'Core Competencies',
        en: 'Core Competencies',
      },
      title: {
        ko: '주요 역량',
        en: 'Key Strengths',
      },
      items: [
        {
          icon: 'React',
          title: {
            ko: '견고한 웹 & 프론트엔드 아키텍처',
            en: 'Modern Frontend Architecture',
          },
          description: {
            ko: 'React, TypeScript, TanStack Query 기반 선언형 데이터 패칭 및 캐싱 최적화. 모듈형 컴포넌트 설계와 접근성 높은 반응형 UI 구현',
            en: 'Declarative data fetching and caching with React, TS, and TanStack Query, paired with modular component design and responsive UX.',
          },
        },
        {
          icon: 'NestJS',
          title: {
            ko: '모듈형 백엔드 & 동시성 제어',
            en: 'Modular Backend & Concurrency',
          },
          description: {
            ko: 'NestJS, FastAPI, MySQL, TypeORM 기반의 RESTful API 설계. 트랜잭션 격리 수준을 고려한 안전한 투표 동시성 제어 및 인증 시스템 구축',
            en: 'Designing scalable RESTful APIs with NestJS, FastAPI, and MySQL, handling concurrent transactions and JWT auth with ACID guarantees.',
          },
        },
        {
          icon: 'Docker',
          title: {
            ko: '클라우드 인프라 & AI 파이프라인',
            en: 'Cloud DevOps & AI Integration',
          },
          description: {
            ko: 'Docker 기반 컨테이너화 및 Nginx 리버스 프록시 구성. PyTorch / ONNX / TensorRT / Unsloth 모델 파인튜닝 및 서빙 파이프라인 연동',
            en: 'Docker containerization, Nginx reverse proxying, and integrating fine-tuned PyTorch/ONNX/TensorRT AI serving pipelines.',
          },
        },
      ],
    },
    techs: {
      options: ['frontendWeb', 'backendCloud', 'aiSystems'],
      labels: {
        frontendWeb: {
          ko: 'Frontend & Mobile',
          en: 'Frontend & Mobile',
        },
        backendCloud: {
          ko: 'Backend & DevOps',
          en: 'Backend & DevOps',
        },
        aiSystems: {
          ko: 'AI & Systems',
          en: 'AI & Systems',
        },
      },
      subText: {
        ko: '풀스택 소프트웨어 엔지니어링 전반에 활용되는 기술 스택입니다.',
        en: 'Full-stack software engineering technologies and infrastructure.',
      },
      stacks: {
        frontendWeb: [
          { name: 'React', icon: 'react' },
          { name: 'TypeScript', icon: 'typescript' },
          { name: 'JavaScript', icon: 'javascript' },
          { name: 'Flutter', icon: 'flutter' },
          { name: 'React Native', icon: 'react' },
          { name: 'TanStack Query', icon: 'reactquery' },
          { name: 'Zustand', icon: 'react' },
          { name: 'TailwindCSS', icon: 'tailwindcss' },
        ],
        backendCloud: [
          { name: 'FastAPI', icon: 'fastapi' },
          { name: 'NestJS', icon: 'nestjs' },
          { name: 'Python', icon: 'python' },
          { name: 'PostgreSQL', icon: 'postgresql' },
          { name: 'MySQL', icon: 'mysql' },
          { name: 'Docker', icon: 'docker' },
          { name: 'MinIO', icon: 'minio' },
          { name: 'Nginx', icon: 'nginx' },
          { name: 'TypeORM', icon: 'typeorm' },
        ],
        aiSystems: [
          { name: 'Qdrant', icon: 'qdrant' },
          { name: 'Ollama', icon: 'ollama' },
          { name: 'PyTorch', icon: 'pytorch' },
          { name: 'ONNX', icon: 'onnx' },
          { name: 'TensorRT', icon: 'nvidia' },
          { name: 'OpenCV', icon: 'opencv' },
          { name: 'C++', icon: 'cplusplus' },
          { name: 'C# WPF', icon: 'csharp' },
        ],
      },
    },
    projects: {
      subText: {
        ko: '웹, 백엔드, 풀스택 및 AI 연구 프로젝트 포트폴리오입니다.',
        en: 'Full-stack web, backend systems, and AI research projects.',
      },
      titleText: {
        ko: '소프트웨어 프로젝트 포트폴리오',
        en: 'Software Projects Portfolio',
      },
      categoryOptions: ['all'],
      categoryLabels: {
        all: { ko: '전체', en: 'All' },
      },
      items: [
        allCards.dograc('all'),
        allCards.jobForeigner('all'),
        allCards.joinUs('all'),
        allCards.babzip('all'),
        allCards.cakeWorkshop('all'),
      ],
    },
    printableResume: {
      role: {
        ko: '소프트웨어 엔지니어 (Full-Stack & Systems)',
        en: 'Software Engineer (Full-Stack & Systems)',
      },
      bio: {
        ko: 'React/TypeScript 프론트엔드부터 NestJS/FastAPI 백엔드, Docker 인프라, AI 파이프라인 연동까지 유기적으로 시스템을 완성하는 소프트웨어 엔지니어 이민우입니다.',
        en: 'Full-stack software engineer delivering end-to-end systems from React/TS frontends to NestJS/FastAPI backends, Docker environments, and AI serving pipelines.',
      },
      summary: [
        {
          ko: '.NET 10/WPF + FastAPI + Qdrant 기반 사내 기밀 유출 제로(Zero Data Egress) 통합 데스크톱 RAG 플랫폼 "dograc v0.3.3" 단독 구축 (Docker/SQLite 자동 폴백, Velopack 자동 업데이트)',
          en: 'Solely architected Zero Data Egress unified .NET 10/WPF + FastAPI RAG workspace "dograc v0.3.3" with Qdrant, Docker/SQLite fallback, and Velopack auto-updates.',
        },
        {
          ko: 'Ubuntu Server 24.04 LTS 및 Docker 기반 채용 메일 분석·회고 질문 생성 AI 서버 "ChwieolUp-AI" 구축 및 백엔드 연동',
          en: 'Engineered & deployed Ollama AI microservice "ChwieolUp-AI" on Ubuntu Server 24.04 LTS via Docker for backend integration.',
        },
        {
          ko: 'FastAPI / NestJS 백엔드 API, Docker 컨테이너 오케스트레이션, React / Flutter 풀스택 및 서비스 연동 역량',
          en: 'Comprehensive full-stack engineering across FastAPI/NestJS backends, Docker containers, and React/Flutter clients.',
        },
        {
          ko: '외국인 다국어 채용 플랫폼 "JobForeigner" 프론트엔드 총괄 (TanStack Query, Kakao Map 공간 필터링)',
          en: 'Led frontend for multilingual job portal "JobForeigner" with TanStack Query and Kakao Maps.',
        },
        {
          ko: '한국정보기술학회(KIIT) 2년 연속 우수논문상(2026 금상, 2025 은상) 수상 및 KCI 등재 학술지 논문 게재',
          en: 'Won consecutive KIIT Best Paper Awards (2026 Gold, 2025 Silver) and published in KCI journal.',
        },
        {
          ko: 'Flutter 모바일 실서비스 양대 마켓(App Store & Google Play) 정식 출시 및 배포 운영 경험',
          en: 'Shipped production Flutter applications to both App Store and Google Play.',
        },
      ],
      skills: [
        {
          title: { ko: 'Frontend & Mobile', en: 'Frontend & Mobile' },
          items: 'React, TypeScript, JavaScript, Flutter, React Native, TanStack Query, Zustand, TailwindCSS',
        },
        {
          title: { ko: 'Backend & Cloud', en: 'Backend & Cloud' },
          items: 'FastAPI, NestJS, Python, PostgreSQL, MySQL, Qdrant, MinIO, Docker, Ubuntu Server, Nginx, TypeORM, RESTful API, JWT',
        },
        {
          title: { ko: 'AI & Systems', en: 'AI & Systems' },
          items: 'Ollama, vLLM, BAAI/bge-m3, RAG Pipeline, PyTorch, TensorRT, ONNX, OpenCV, C++, C# WPF, Git, GitHub Actions',
        },
      ],
      projects: [
        {
          title: 'dograc v0.3.3 (사내 기밀 유출 제로 통합 WPF 데스크톱 RAG 워크스페이스)',
          role: 'Full-Stack & AI Engineer (1인 단독 개발, 100%)',
          tech: 'C# .NET 10, WPF, WebView2, FastAPI 0.115, PostgreSQL 16, Qdrant, Ollama, bge-m3, Velopack, Docker/SQLite',
          bullets: [
            {
              ko: '외부 전송 데이터 0 바이트 보장 .NET 10/WPF 통합 데스크톱 앱과 FastAPI RAG 백엔드 단독 구축 및 Velopack v0.3.3 원클릭 설치/자동 업데이트 배포',
              en: 'Solely built a Zero Data Egress unified .NET 10/WPF desktop app and FastAPI backend with Velopack v0.3.3 installer and auto-update releases.',
            },
            {
              ko: 'External/Managed 서비스 오케스트레이션, Docker/SQLite 자동 폴백, 인라인 인용·Evidence·PDF 미리보기 개발 (xUnit 50 + pytest 68 통과)',
              en: 'Developed External/Managed service orchestration, adaptive Docker/SQLite fallback, and inline citation/Evidence/PDF preview (50 xUnit + 68 pytests passing).',
            },
          ],
        },
        {
          title: 'ChwieolUp-AI (취업 준비 플랫폼 AI 서빙 마이크로서비스)',
          role: 'AI Engineer & MLOps (AI 서빙 전담 개발)',
          tech: 'Python, FastAPI, Ollama, Gemma, Pydantic v2, Docker, Ubuntu Server 24.04 LTS',
          bullets: [
            {
              ko: 'Ollama(Gemma) 기반 채용 메일 전형 단계 자동 분류 및 맞춤형 면접 회고 질문 생성 파이프라인 개발',
              en: 'Developed Ollama (Gemma) pipeline for recruitment email stage classification and interview retrospective question generation.',
            },
            {
              ko: 'Ubuntu Server 24.04 LTS 환경에서 Docker 컨테이너화 배포 및 Spring Boot 백엔드 연동 지원',
              en: 'Containerized and deployed on Ubuntu Server 24.04 LTS via Docker, integrating with Spring Boot backend.',
            },
          ],
        },
        {
          title: 'JoinUs (참여형 IT 동아리 트랙 추천 서비스)',
          role: 'Frontend & UI Engineer',
          tech: 'React, TypeScript, TailwindCSS, Vite',
          bullets: [
            {
              ko: 'MBTI형 문답 인터랙션 및 가중치 계산 엔진 설계로 동아리 지원자 전환율 160% 달성',
              en: 'Designed interactive question flow and scoring engine, achieving 160% growth in applicant conversion.',
            },
            {
              ko: '카카오톡 동적 결과 공유 연동 및 순수 함수 기반 문답 데이터 파서 분리로 유지보수성 확보',
              en: 'Implemented dynamic Kakao share cards and decoupled scoring logic into pure functions.',
            },
          ],
        },
        {
          title: 'JobForeigner (JobTalk)',
          role: 'Frontend Lead',
          tech: 'React, TypeScript, FastAPI, TanStack Query, Kakao Map',
          bullets: [
            {
              ko: '외국인 구인구직 다국어 채용 플랫폼 프론트엔드 구축',
              en: 'Built multilingual job search platform with location-based filtering.',
            },
            {
              ko: 'TanStack Query 캐싱 최적화로 불필요한 네트워크 요청 40% 절감',
              en: 'Reduced redundant network queries by 40% via TanStack Query caching.',
            },
          ],
        },
        {
          title: 'LLM Alignment & Domain Fine-Tuning Research',
          role: 'AI Researcher (KIIT Gold & Silver Awards)',
          tech: 'Python, PyTorch, Gemma, Unsloth, DPO, SFT, LoRA',
          bullets: [
            {
              ko: 'DPO 정렬 한계 분석 및 도메인 Q&A 모델 학습 연구로 KIIT 학술대회 2년 연속 수상',
              en: 'Won 2026 Gold and 2025 Silver at KIIT for empirical LLM alignment and fine-tuning research.',
            },
          ],
        },
      ],
      research: [
        {
          ko: '2026 한국정보기술학회(KIIT) 하계 학술대회 금상 (DPO 정렬 연구)',
          en: '2026 KIIT Summer Conference Best Paper Gold Award (DPO Alignment)',
        },
        {
          ko: '2025 한국정보기술학회(KIIT) 추계 학술대회 은상 (저속노화 도메인 LLM 파인튜닝)',
          en: '2025 KIIT Fall Conference Best Paper Silver Award (Domain LLM Fine-Tuning)',
        },
        {
          ko: 'KCI 등재 학술지 논문 게재 (모바일 기부 플랫폼 투명성 연구)',
          en: 'KCI-Indexed Journal Publication (Mobile Transparency Architecture)',
        },
      ],
    },
    pdfFilename: {
      ko: '이민우_Software_Engineer.pdf',
      en: 'Minwoo_Lee_Software_Engineer.pdf',
    },
  },
};
