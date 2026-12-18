import type { LocalizedText } from '../i18n';

export interface AwardItem {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  organization: LocalizedText;
  date: string;
  description: LocalizedText;
  tags: string[];
}

export const awardsData: AwardItem[] = [
  {
    id: 'kci-journal-2026',
    badge: {
      ko: 'KCI 등재 (제1저자)',
      en: 'KCI Journal (1st Author)',
    },
    title: {
      ko: 'KCI 등재 학술지 논문 게재 (Vol. 24, No. 10)',
      en: 'Published in KCI-Indexed Academic Journal (Vol. 24, No. 10)',
    },
    subtitle: {
      ko: '외국인 근로자의 정보 격차 해소 및 정주 지원을 위한 커뮤니티 기반 다국어 통합 플랫폼 개발',
      en: 'A Community-based Multilingual Platform for Foreign Workers’ Information Access and Settlement Support',
    },
    organization: {
      ko: '한국정보기술학회논문지 (Journal of KIIT, pp. 265–276)',
      en: 'Journal of KIIT (KCI Indexed, pp. 265–276)',
    },
    date: '2026.10',
    description: {
      ko: '제1저자로 참여해 다국어 통합 플랫폼 아키텍처 설계, 구현 및 정량 검증을 수행하여 KCI 등재 학술지에 게재했습니다.',
      en: 'First-authored and published in a KCI-indexed journal, covering multilingual platform architecture, implementation, and quantitative validation.',
    },
    tags: ['KCI Indexed', '1st Author', 'Multilingual Platform', 'System Architecture'],
  },
  {
    id: 'kiit-bronze-2026',
    badge: {
      ko: '학술대회 동상',
      en: 'Bronze Award',
    },
    title: {
      ko: '2026 한국정보기술학회(KIIT) 추계 학술대회 동상',
      en: '2026 KIIT Fall Conference Bronze Award',
    },
    subtitle: {
      ko: '오프라인 환경에서 동작 가능한 로컬 모델 기반 RAG 시스템 (dograc)',
      en: 'Zero-Data-Egress Offline RAG Platform for Document Question Answering',
    },
    organization: {
      ko: '한국정보기술학회 (KIIT)',
      en: 'Korean Institute of Information Technology',
    },
    date: '2026.11',
    description: {
      ko: '외부 네트워크 전송 없이 동작하는 로컬 LLM·벡터DB 기반 RAG 시스템과 인라인 근거 감사 아키텍처 연구로 동상을 수상했습니다.',
      en: 'Awarded Bronze Prize for an offline local-model RAG system with inline citation auditing and zero external data egress.',
    },
    tags: ['KIIT Bronze', 'Offline RAG', 'Ollama', 'Qdrant', 'Zero Data Egress'],
  },
  {
    id: 'kiit-gold-2026',
    badge: {
      ko: '학술대회 금상',
      en: 'Gold Award',
    },
    title: {
      ko: '2026 한국정보기술학회(KIIT) 하계 학술대회 금상 (제1저자)',
      en: '2026 KIIT Summer Conference Gold Award (1st Author)',
    },
    subtitle: {
      ko: 'Instruction-Tuned 언어모델에서 DPO의 효과와 한계에 대한 실험적 분석',
      en: 'An Empirical Study on the Effectiveness and Limitations of DPO in Instruction-Tuned Language Models',
    },
    organization: {
      ko: '한국정보기술학회 (KIIT)',
      en: 'Korean Institute of Information Technology',
    },
    date: '2026',
    description: {
      ko: 'Gemma-4-E2B-it에 SFT(7,000+)와 DPO(~1,200쌍)를 순차 적용하고 200문항 자동·GPT-5-mini 평가로 이미 정렬된 모델에 대한 DPO 한계를 실증해 금상을 수상했습니다.',
      en: 'Awarded the Best Paper Gold Prize (1st author) for empirically quantifying SFT and DPO alignment boundaries on Gemma-4-E2B-it across 200 samples.',
    },
    tags: ['KIIT Gold', '1st Author', 'DPO', 'SFT', 'LLM-as-a-Judge'],
  },
  {
    id: 'kiit-edge-ocr-2025',
    badge: {
      ko: '산학연계 · 환경구축',
      en: 'Industry-Acad · Testbed',
    },
    title: {
      ko: '2025 ETRI 산학연계 과제(25ZD1170) · Jetson Orin Nano 실험 환경 구축',
      en: '2025 ETRI Industry-Academic Project & Jetson Orin Nano Testbed Setup',
    },
    subtitle: {
      ko: '마이크로피펫 실시간 OCR·모터 제어 파이프라인 개발 및 온디바이스 AI 실험 환경(Jetson·AI 모델) 구축 지원',
      en: 'Micro-Pipette Real-Time OCR & Motor Control + Jetson Orin Nano Experimental Environment Setup (Co-Author)',
    },
    organization: {
      ko: '한국전자통신연구원(ETRI) 산학연계 · KIIT · Jetson Orin Nano',
      en: 'ETRI Industry-Academic · KIIT · NVIDIA Jetson Orin Nano',
    },
    date: '2025.11',
    description: {
      ko: '산학연계 과제에서 YOLO+CNN+PaddleOCR 기반 마이크로피펫 인식 및 모터 제어 로직을 담당하고 TensorRT 최적화로 지연을 300ms→80ms(73.3%↓) 단축했으며, 연구실 온디바이스 AI 연구용 Jetson Orin Nano 및 AI 모델 실험 환경 세팅을 지원해 공저자로 참여했습니다.',
      en: 'Owned YOLO+CNN+PaddleOCR micro-pipette recognition and motor control logic (cutting latency 300ms→80ms via TensorRT), and set up Jetson Orin Nano hardware and AI model testbeds for lab research (co-author).',
    },
    tags: ['ETRI 25ZD1170', 'TensorRT', 'Motor Control', 'Jetson Orin Nano'],
  },
  {
    id: 'kiit-silver-2025',
    badge: {
      ko: '학술대회 은상',
      en: 'Silver Award',
    },
    title: {
      ko: '2025 한국정보기술학회(KIIT) 하계 학술대회 은상',
      en: '2025 KIIT Summer Conference Silver Award',
    },
    subtitle: {
      ko: 'LLM 파인튜닝을 통한 저속노화 식단 정보 통합 질의응답 시스템 개발',
      en: 'Domain-Specific Dataset Engineering and Lightweight LLM Fine-Tuning for Slow-Aging Knowledge',
    },
    organization: {
      ko: '한국정보기술학회 (KIIT)',
      en: 'Korean Institute of Information Technology',
    },
    date: '2025',
    description: {
      ko: '비정형 건강·식단 문헌을 정제해 도메인 특화 JSONL Q&A 데이터셋을 구축하고 Unsloth LoRA로 경량 파인튜닝한 연구로 은상을 수상했습니다.',
      en: 'Awarded the Silver Prize for domain dataset curation and parameter-efficient Gemma fine-tuning with Unsloth LoRA.',
    },
    tags: ['KIIT Silver', 'Gemma', 'Unsloth', 'LoRA', 'Dataset Pipeline'],
  },
  {
    id: 'kci-journal-paper',
    badge: {
      ko: 'KCI 등재 (제2저자)',
      en: 'KCI Journal (2nd Author)',
    },
    title: {
      ko: 'KCI 등재 학술지 논문 게재 (Vol. 23, No. 4)',
      en: 'Published in KCI-Indexed Academic Journal (Vol. 23, No. 4)',
    },
    subtitle: {
      ko: 'Chirp Aid: 물품 크롤링과 지역 맞춤형 서비스를 활용한 보육원 직접 기부 플랫폼',
      en: 'Chirp Aid: Direct Donation Platform for Orphanages using Item Crawling and Local Customized Service',
    },
    organization: {
      ko: '한국정보기술학회논문지 (Journal of KIIT, pp. 213–221)',
      en: 'Journal of KIIT (KCI Indexed, pp. 213–221)',
    },
    date: '2025.04',
    description: {
      ko: '보육원 필요 물품 사전 등록·크롤링과 지역 맞춤형 서비스를 결합해 기부 투명성을 높인 플랫폼 연구 논문이 KCI 등재 학술지에 게재되었습니다.',
      en: 'Published research in a KCI-indexed journal on a direct orphanage donation platform combining item crawling and localized services.',
    },
    tags: ['KCI Indexed', '2nd Author', 'Platform Architecture'],
  },
  {
    id: 'kiit-bronze-2024',
    badge: {
      ko: '학술대회 동상',
      en: 'Bronze Award',
    },
    title: {
      ko: '2024 한국정보기술학회(KIIT) 추계 학술대회 동상 (제1저자)',
      en: '2024 KIIT Fall Conference Bronze Award (1st Author)',
    },
    subtitle: {
      ko: '빅데이터 기반 다중 선형 회귀 모델을 통한 청년층의 지역별 문화·여가 선호도 분석',
      en: 'Analysis of Youth Regional Cultural and Leisure Preferences Using a Big Data-Based Multiple Linear Regression Model',
    },
    organization: {
      ko: '한국정보기술학회 (KIIT)',
      en: 'Korean Institute of Information Technology',
    },
    date: '2024.11',
    description: {
      ko: '제1저자로 지역별 인구·문화향수 실태조사 데이터를 결합해 다중 선형 회귀 모델을 구축·분석한 연구로 동상을 수상했습니다.',
      en: 'First-authored and awarded Bronze Prize for a big-data multiple linear regression analysis of regional youth cultural preferences.',
    },
    tags: ['KIIT Bronze', '1st Author', 'Multiple Linear Regression', 'Big Data'],
  },
  {
    id: 'lg-aimers',
    badge: {
      ko: '전문가 과정 수료',
      en: 'Certification',
    },
    title: {
      ko: 'LG Aimers 6기 과정 수료',
      en: 'LG Aimers 6th Intensive Certificate',
    },
    subtitle: {
      ko: '산업용 AI/머신러닝 문제 해결 및 고급 모델링 실무 교육',
      en: 'Industrial AI/ML Problem Solving and Advanced Modeling',
    },
    organization: {
      ko: 'LG AI Research',
      en: 'LG AI Research',
    },
    date: '2025',
    description: {
      ko: '머신러닝·딥러닝 이론 및 산업 현장 데이터 분석 해커톤 과정을 수료했습니다.',
      en: 'Completed the industrial AI/ML curriculum and data analysis hackathon.',
    },
    tags: ['LG Aimers', 'Machine Learning', 'Deep Learning'],
  },
];
