import type { Language } from '../../i18n';
import { SectionHeading } from '../common/sectionHeading/SectionHeading';
import styles from './about.module.scss';

interface AboutProps {
  language: Language;
}

const FOCUS_CONTENT = {
  ko: {
    title: '계측·검사 R&D 집중 영역',
    description:
      '광학·노이즈·연산 한계를 문제로 정의하고, 영상 알고리즘과 실시간 SW 아키텍처로 해결한 뒤 정량 검증하는 데 집중합니다.',
    pillars: [
      {
        title: 'Real-Time C++ Inspection SW',
        detail:
          'C++/MFC 검사 경로에 ROI 판정·Variation 분리 로깅을 구현하고, HALCON 특징 백엔드의 330개 후보 처리 p50을 76.3ms에서 44.8ms로 41% 단축했습니다.',
      },
      {
        title: 'Metrology & Vision Algorithms',
        detail:
          'CLAHE·Watershed·Distance Transform 기반 입자 분리와 캘리브레이션 기반 Feret Diameter 계측, 저대비·노이즈 영상 분석을 수행합니다.',
      },
      {
        title: 'Inference Optimization & Equipment Integration',
        detail:
          'ONNX Runtime·TensorRT로 실측 지연을 300ms에서 80ms로 단축하고, Python Client·WebSocket·Windows Named Pipe IPC·C# DLL로 장비와 AI 워크플로를 연결합니다.',
      },
    ],
  },
  en: {
    title: 'Metrology & Inspection R&D Focus',
    description:
      'Focused on defining optical, noise, and compute constraints, solving them through vision algorithms and real-time software architecture, and validating the result quantitatively.',
    pillars: [
      {
        title: 'Real-Time C++ Inspection Software',
        detail:
          'Extended a C++/MFC inspection pipeline with ROI decisions and separated Variation logging, cutting HALCON feature-backend p50 for 330 candidates from 76.3ms to 44.8ms (41%).',
      },
      {
        title: 'Metrology & Vision Algorithms',
        detail:
          'Applied CLAHE, Watershed, and distance transforms for particle separation, followed by calibration-based Feret diameter and geometric measurement.',
      },
      {
        title: 'Inference Optimization & Equipment Integration',
        detail:
          'Reduced measured inference latency from 300 ms to 80 ms with ONNX Runtime and TensorRT, and connected equipment through Python clients, WebSocket/Named Pipe IPC, and C# DLLs.',
      },
    ],
  },
};

export const About = ({ language }: AboutProps) => {
  const content = FOCUS_CONTENT[language];

  return (
    <section className={styles.wrapper} aria-labelledby='engineering-focus-title'>
      <div className={styles.container}>
        <SectionHeading
          id='engineering-focus-title'
          title={content.title}
          description={content.description}
          compact
        />

        <div className={styles.grid}>
          {content.pillars.map((pillar) => (
            <div key={pillar.title} className={styles.column}>
              <h3>{pillar.title}</h3>
              <p>{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
