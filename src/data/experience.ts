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
      'C++',
      'MFC',
      'Windows',
      'Multithreading',
      'Debugging',
      'Python',
      'C#',
      'WebSocket',
      'Windows IPC',
      'HDBSCAN / KDE',
    ],
    summary: {
      ko: '산업용 계측·검사 환경의 C++/MFC Vision SW에서 ROI 판정·결과 구조·멀티스레드 안정성을 개선하고, 통합 비전 플랫폼의 결함 분석과 AI 모델 실험·배포 흐름을 장비 Client·서버·AI Worker까지 연결하고 있습니다.',
      en: 'Improving ROI decisions, result structures, and multithreaded reliability in C++/MFC vision software for industrial metrology and inspection, while connecting defect analytics and AI experimentation/deployment across equipment clients, servers, and AI workers.',
    },
    responsibilities: [
      {
        ko: 'C++/MFC 검사 SW: 기존 ROI 판정·실행 경로를 추적해 양품조건 ROI와 Variation 분리 로깅을 구현하고, HALCON 특징 백엔드의 330개 후보 처리 p50을 76.3ms에서 44.8ms로 41% 단축',
        en: 'C++/MFC Inspection SW: Added backward-compatible good-condition ROI decisions and separated Variation logging, then cut HALCON feature-backend p50 for 330 candidates from 76.3ms to 44.8ms (41%).',
      },
      {
        ko: '검사 SW 안정화 및 이상 탐지 검토(진행 중): 결과 저장 스레드의 Heap Corruption·비정상 종료 원인 분석 진행 중, EfficientAD·PatchCore 기반 이상 탐지 적용 가능성 연구',
        en: 'SW Reliability & Anomaly Detection (In Progress): Investigating heap corruption and abnormal termination in the result-saving thread, and evaluating EfficientAD/PatchCore feasibility.',
      },
      {
        ko: 'Monitoring & 설비 Client: WebSocket·Windows Named Pipe IPC, 원자적 모델 교체·스트리밍과 로그 I/O 격리를 구현해 UI 프리징을 해결하고 7개 호기·총 21대 PC를 연결해 3개월간 현장 운용',
        en: 'Monitoring & Equipment Client: Implemented WebSocket/Named Pipe IPC, atomic model replacement, streaming, and isolated log I/O; connected seven inspection machines and 21 PCs for three months of field operation.',
      },
      {
        ko: 'Teaching & Engineering: HDBSCAN·Gaussian KDE 결함 분포와 핫스팟을 시각화하고 검사 SW DLL과 연동했으며, DINOv2·DINOv3 Encoder·GOOD/NG Head·Experiment Lab을 운영 레시피까지 연결 — 현장 데이터 정량 평가는 진행 중',
        en: 'Teaching & Engineering: Integrated HDBSCAN/Gaussian KDE analytics with inspection software and connected DINOv2/DINOv3 encoders, GOOD/NG heads, and Experiment Lab workflows to operational recipes; field-data evaluation is in progress.',
      },
    ],
    note: {
      ko: '회사 보안 규정상 내부 소스코드, API 명세, 설비 식별 규칙 및 원시 데이터는 비공개입니다.',
      en: 'Internal source code, API specifications, equipment identification rules, and raw data are confidential per company policy.',
    },
  },
];
