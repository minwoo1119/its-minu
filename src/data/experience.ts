import type { LocalizedText } from '../i18n';

export interface ExperienceItem {
  id: string;
  company: LocalizedText;
  companyEn: string;
  role: LocalizedText;
  domain: LocalizedText;
  period: LocalizedText;
  isCurrent: boolean;
  statusBadge: LocalizedText;
  location: LocalizedText;
  techStack: string[];
  summary: LocalizedText;
  responsibilities: LocalizedText[];
  note?: LocalizedText;
}

export const experienceData: ExperienceItem[] = [
  {
    id: 'synapse-imaging',
    company: {
      ko: '시냅스이미징 (Synapse Imaging)',
      en: 'Synapse Imaging',
    },
    companyEn: 'Synapse Imaging',
    role: {
      ko: 'Vision Software R&D Engineer',
      en: 'Vision Software R&D Engineer',
    },
    domain: {
      ko: 'Industrial Machine Vision SW & Vision Intelligence Platform',
      en: 'Industrial Machine Vision SW & Vision Intelligence Platform',
    },
    period: {
      ko: '2026.07 ~ 현재',
      en: '2026.07 ~ Present',
    },
    isCurrent: true,
    statusBadge: {
      ko: '재직 중',
      en: 'Current',
    },
    location: {
      ko: '대한민국',
      en: 'South Korea',
    },
    techStack: [
      'C++20',
      'Qt6',
      'MFC',
      'OpenCV',
      'HALCON',
      'Windows',
      'Multithreading',
      'Python',
      'C#',
      'WebSocket',
      'Windows IPC',
    ],
    summary: {
      ko: 'C++20 영상 정합·ROI 보정 연구, C++/MFC 검사 SW 최적화와 장비 연동 비전 플랫폼을 개발하고 있습니다.',
      en: 'Developing C++20 image registration and ROI correction, optimizing C++/MFC inspection software, and integrating an equipment-connected vision platform.',
    },
    responsibilities: [
      {
        ko: 'AlignmentLab: 7개 알고리즘 계열·6개 변환 모델·12개 정합 구성과 3개 보정 경로를 통합하고, 합성 4096² 영상·500×400 ROI에서 Local Warp p50 5.80ms 기록(보정 엔진 전용)',
        en: 'Architected AlignmentLab with seven algorithm families, six models, 12 configurations, and three correction paths; measured 5.80ms median Local Warp on a synthetic 4096² frame with a 500×400 ROI.',
      },
      {
        ko: 'C++/MFC 검사 SW: 파일 기반 불변 Capture Outbox, 단계적 시그니처 해제(COMPARE→SIMULATE→ENFORCE), 양품 조건 ROI·Variation 분리 로깅을 구현하고 HALCON 특징 계산 최적화(-41%)와 비동기 큐 분리로 검사 택타임을 보호',
        en: 'C++/MFC Inspection SW: Engineered a crash-safe Capture Outbox, staged signature enforcement (COMPARE→SIMULATE→ENFORCE), good-condition ROI/Variation logging, and HALCON optimization (-41%) with async worker offloading',
      },
      {
        ko: 'Vision Platform: WebSocket·Named Pipe IPC, 원자적 모델 배포와 로그 I/O 격리를 구현해 7개 호기·21대 PC에서 3개월간 현장 운용',
        en: 'Engineered WebSocket/Named Pipe IPC, atomic model deployment, and isolated log I/O for a vision platform operating across seven machines and 21 PCs for three months.',
      },
    ],
    note: {
      ko: '회사 보안 규정상 내부 소스코드, API 명세, 설비 식별 규칙 및 원시 데이터는 비공개입니다.',
      en: 'Internal source code, API specifications, equipment identification rules, and raw data are confidential per company policy.',
    },
  },
];
