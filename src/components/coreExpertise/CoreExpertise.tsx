import type { Language } from '../../i18n';
import { SectionHeading } from '../common/sectionHeading/SectionHeading';
import styles from './coreExpertise.module.scss';

interface CoreExpertiseProps {
  language: Language;
}

const expertise = [
  {
    title: { ko: 'Real-Time C++ Inspection SW', en: 'Real-Time C++ Inspection Software' },
    description: {
      ko: 'C++/MFC 검사 SW에 재시작 복구 가능한 Capture Outbox·단계적 시그니처 해제(COMPARE→ENFORCE)·양품 조건 ROI를 구축하고, HALCON 특징 백엔드 최적화(-41%) 및 작업 큐 비동기 분리로 검사 택타임을 보호했습니다.',
      en: 'Built crash-safe Capture Outbox, staged signature enforcement (COMPARE→ENFORCE), and good-condition ROI in C++/MFC, while optimizing HALCON feature extraction (-41%) and offloading non-critical work to async queues.',
    },
    tools: ['C++', 'MFC', 'Windows', 'Named Pipe IPC', 'DLL'],
  },
  {
    title: { ko: 'Debugging & System Reliability', en: 'Debugging & System Reliability' },
    description: {
      ko: '로그 표시 스레드 분리로 설비 Client UI 프리징을 해결하고, 모델 무결성 검증·원자적 교체·장애 복구를 구현했으며, 멀티스레드 결과 저장 구간의 Heap Corruption 원인을 분석하고 있습니다.',
      en: 'Resolved Client UI freezing via thread separation, implemented verified atomic model deployment and recovery, and am investigating heap corruption in multi-threaded result saving.',
    },
    tools: ['Multithreading', 'Debugging', 'Heap Diagnostics', 'Crash Recovery'],
  },
  {
    title: { ko: 'Metrology & Vision Algorithms', en: 'Metrology & Vision Algorithms' },
    description: {
      ko: 'CLAHE·Distance Transform·Watershed 기반 입자 분리와 캘리브레이션 기반 Feret Diameter 계측을 구현하고, HDBSCAN·Gaussian KDE 결함 분포 분석을 개발했습니다.',
      en: 'Implemented CLAHE, distance-transform, and Watershed particle separation with calibration-based Feret diameter measurement, plus HDBSCAN/Gaussian KDE defect-distribution analytics.',
    },
    tools: ['OpenCV', 'ONNX Runtime', 'TensorRT', 'HDBSCAN / KDE', 'PatchCore'],
  },
  {
    title: { ko: 'Inference Optimization & Edge AI', en: 'Inference Optimization & Edge AI' },
    description: {
      ko: 'YOLO·CNN·OCR 실시간 영상 인식을 TensorRT로 최적화해 300ms에서 80ms로 단축했습니다. PatchCore는 Jetson C++/TensorRT/CUDA 런타임과 15개 MVTec AD 범주 평가까지 확장했습니다.',
      en: 'Optimized real-time YOLO/CNN/OCR video recognition with TensorRT from 300ms to 80ms, and extended PatchCore through a Jetson C++/TensorRT/CUDA runtime and all 15 MVTec AD categories.',
    },
    tools: ['ONNX Runtime', 'TensorRT', 'PatchCore', 'Python', 'C++'],
  },
];

export const CoreExpertise = ({ language }: CoreExpertiseProps) => (
  <section className={styles.wrapper} aria-labelledby='expertise-title'>
    <div className={styles.container}>
      <SectionHeading
        id='expertise-title'
        title={language === 'ko' ? '계측·검사 R&D 핵심 역량' : 'Core Metrology & Inspection Skills'}
        description={
          language === 'ko'
            ? '산업용 검사 SW, 영상 계측, 시스템 안정화, 추론 최적화에서 직접 구현하거나 검증 중인 기술입니다.'
            : 'Technologies directly implemented or under validation across industrial inspection software, image metrology, system reliability, and inference optimization.'
        }
      />

      <div className={styles.grid}>
        {expertise.map((item) => (
          <div key={item.title.en} className={styles.item}>
            <h3 className={styles.title}>{item.title[language]}</h3>
            <p className={styles.description}>{item.description[language]}</p>
            <p className={styles.tools}>{item.tools.join(' · ')}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
