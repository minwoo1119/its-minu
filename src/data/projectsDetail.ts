import type { LocalizedText } from '../i18n';

export interface TechChoice {
  name: string;
  reason: LocalizedText;
}

export interface ProjectImage {
  imageUrl: string;
  caption: LocalizedText;
}

export interface FeatureItem {
  title: LocalizedText;
  description: LocalizedText;
  images: ProjectImage[];
}

export interface TroubleShootingItem {
  problem: LocalizedText;
  solution: LocalizedText;
  result: LocalizedText;
}

export interface ResultMetric {
  label: LocalizedText;
  value: LocalizedText;
  description: LocalizedText;
}

export interface ProjectLinkResource {
  label: LocalizedText;
  url?: string;
  note?: LocalizedText;
}

export interface ConstraintItem {
  type: LocalizedText;
  description: LocalizedText;
}

export interface ArchitectureStep {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface PerformanceComparisonItem {
  metric: LocalizedText;
  before: LocalizedText;
  after: LocalizedText;
  improvement: LocalizedText;
}

export interface ProjectDetailInfo {
  id: number;
  category: string;
  title: LocalizedText;
  oneLiner: LocalizedText;
  overview: LocalizedText;
  problemStatement?: LocalizedText;
  constraints?: ConstraintItem[];
  architectureSteps?: ArchitectureStep[];
  performanceComparisons?: PerformanceComparisonItem[];
  startDate: Date | null;
  endDate: Date | null;
  periodText?: LocalizedText;
  isInProgress?: boolean;
  affiliation?: LocalizedText;
  teamInfo: LocalizedText;
  contribution: LocalizedText;
  images: ProjectImage[];
  techChoices: TechChoice[];
  keyFeatures: FeatureItem[];
  roleDetails: LocalizedText[];
  troubleshooting: TroubleShootingItem[];
  resultMetrics: ResultMetric[];
  lessonsLearned: LocalizedText[];
  limitations: LocalizedText[];
  nextSteps: LocalizedText[];
  links: ProjectLinkResource[];
}

const privateRepoNote: LocalizedText = {
  ko: '저장소는 비공개이거나 정리 후 공개 예정입니다.',
  en: 'The repository is private or will be published after cleanup.',
};

const noDocYetNote: LocalizedText = {
  ko: '관련 자료는 포트폴리오 공개 범위에 맞춰 정리 중입니다.',
  en: 'Related materials are being organized for the portfolio release scope.',
};

const image = (imageUrl: string, ko: string, en: string): ProjectImage => ({
  imageUrl,
  caption: { ko, en },
});

export const projectsDetailData: ProjectDetailInfo[] = [
  {
    id: 1,
    category: 'featuredVision',
    title: {
      ko: 'Micro-Pipette Detection & OCR System',
      en: 'Micro-Pipette Detection & OCR System',
    },
    oneLiner: {
      ko: '회전 로봇 팔 환경에서 YOLO 검출·EfficientNet-B0+PaddleOCR 하이브리드 인식(정확도 98.7%)과 TensorRT 최적화(300→80ms)·폐루프 모터 제어를 통합한 산학연계 비전 시스템',
      en: 'Industry-academic vision & control system combining YOLO detection, hybrid EfficientNet-B0+PaddleOCR (98.7% accuracy), TensorRT optimization (300→80 ms), and closed-loop motor control.',
    },
    overview: {
      ko: '로봇 팔 회전축에 의해 카메라 앞 마이크로피펫이 실시간으로 교체·이동하는 환경에서 분주량을 자동 인식하고 제어한 산학연계 프로젝트입니다. 실험실 실데이터를 직접 수집·라벨링해 YOLO 객체 검출 및 크롭 파이프라인과 EfficientNet-B0 기반 OCR 모델을 학습했으며, 조명 편차 보완을 위해 PaddleOCR을 하이브리드로 결합해 98.7% 정확도를 달성했습니다. 또한 TensorRT 최적화로 지연을 300ms에서 80ms로 단축(73.3%↓)하고, 목표값-현재값 차이 기반 순차 폐루프 모터 제어 로직을 구현했습니다.',
      en: 'An industry-academic project automating volume readout and dial actuation for moving micro-pipettes rotated by a robotic arm axis. Collected and manually labeled real lab imagery to train a YOLO ROI detector/cropper and an EfficientNet-B0 OCR model, then paired it with PaddleOCR in a hybrid pipeline to handle lighting variance—achieving 98.7% accuracy. Optimized inference with TensorRT (300 ms → 80 ms, 73.3%↓) and implemented closed-loop iterative motor control reducing target-minus-current error.',
    },
    problemStatement: {
      ko: '실험실 및 바이오 공정 환경에서 작업자가 마이크로피펫의 분주량 눈금을 수동으로 확인하면 오독과 작업 병목이 발생합니다. 곡면 투명창의 반사광과 조명 변화 속에서 숫자를 안정적으로 검출·판독하는 동시에, 300ms 수준이던 초기 추론 지연을 실시간 운용 가능한 수준으로 단축해야 했습니다.',
      en: 'Manual verification of micro-pipette volume dials introduces human error and workflow bottlenecks. The system needed to detect and read digits reliably despite curved-window reflections and lighting variations, while reducing the initial ~300ms inference latency for real-time operation.',
    },
    constraints: [
      {
        type: { ko: '추론 지연 시간', en: 'Inference Latency' },
        description: {
          ko: '초기 300ms 수준의 추론 지연을 실시간 처리 가능한 100ms 이하로 단축 (실측 80ms 달성)',
          en: 'Reduce initial ~300ms latency below 100ms for real-time responsiveness (measured 80ms achieved).',
        },
      },
      {
        type: { ko: '광학적 왜곡 & 조명', en: 'Optical & Lighting' },
        description: {
          ko: '투명 곡면 표시창의 반사광, LED 조명 변화 및 제한된 소규모 도메인 데이터 환경 대응',
          en: 'Handling specular reflections on curved acrylic indicator windows, LED lighting shifts, and limited domain datasets.',
        },
      },
    ],
    architectureSteps: [
      {
        step: '01',
        title: { ko: 'YOLO Object & Digit Region Detection', en: 'YOLO Object & Digit Region Detection' },
        description: {
          ko: '직접 구축·라벨링한 피펫 눈금 데이터셋으로 학습한 YOLO 모델로 숫자 표시 영역 ROI 검출',
          en: 'Detecting pipette scale indicator regions using a YOLO model trained on a custom-labeled dataset.',
        },
      },
      {
        step: '02',
        title: { ko: 'OpenCV 전처리 및 ROI 정규화', en: 'OpenCV Preprocessing & ROI Normalization' },
        description: {
          ko: '검출된 숫자 ROI 정렬과 대비 보정 전처리를 통해 반사광과 조명 편차 영향 완화',
          en: 'Aligning detected digit ROIs and applying contrast preprocessing to mitigate reflections and illumination variance.',
        },
      },
      {
        step: '03',
        title: { ko: 'EfficientNet-B0 & PaddleOCR Hybrid + Closed-Loop Motor Control', en: 'EfficientNet-B0 & PaddleOCR Hybrid + Closed-Loop Motor Control' },
        description: {
          ko: '실데이터 학습 EfficientNet-B0 OCR과 PaddleOCR 하이브리드 결합(정확도 98.7%) 및 목표값-현재값 오차 기반 순차 모터 제어 연동',
          en: 'Combining lab-trained EfficientNet-B0 OCR with PaddleOCR (98.7% accuracy) and closed-loop target-minus-current iterative motor control.',
        },
      },
      {
        step: '04',
        title: { ko: 'ONNX Runtime & TensorRT 추론 최적화', en: 'ONNX Runtime & TensorRT Inference Optimization' },
        description: {
          ko: '모델을 ONNX로 변환하고 TensorRT 엔진으로 최적화해 실측 처리 시간을 300ms에서 80ms로 약 73.3% 단축',
          en: 'Exporting models to ONNX and optimizing with TensorRT engines, reducing measured latency from 300ms to 80ms (~73.3% reduction).',
        },
      },
    ],
    performanceComparisons: [
      {
        metric: { ko: '실측 처리 시간 (Latency)', en: 'Measured Inference Latency' },
        before: { ko: '300 ms (초기 파이프라인)', en: '300 ms (Initial Baseline)' },
        after: { ko: '80 ms (ONNX Runtime / TensorRT 최적화)', en: '80 ms (ONNX Runtime / TensorRT)' },
        improvement: { ko: '약 73.3% 감소', en: '~73.3% Reduction' },
      },
    ],
    startDate: new Date('2025-05-01'),
    endDate: new Date('2026-02-28'),
    periodText: {
      ko: '2025.05 ~ 2026.02',
      en: '2025.05 ~ 2026.02',
    },
    affiliation: {
      ko: '학부연구생 프로젝트',
      en: 'Undergraduate Research Project',
    },
    teamInfo: { ko: '학부연구생 영상 인식 프로젝트', en: 'Undergraduate Vision Research' },
    contribution: {
      ko: '실험실 실데이터 수집·라벨링, 움직이는 피펫 YOLO 검출·크롭, EfficientNet-B0+PaddleOCR 하이브리드 OCR(98.7%), TensorRT 최적화(300→80ms) 및 오차 기반 모터 제어 로직을 구현했습니다.',
      en: 'Owned lab dataset collection/labeling, YOLO moving-pipette detection/crop, hybrid EfficientNet-B0+PaddleOCR (98.7%), TensorRT optimization (300→80 ms), and error-driven motor control.',
    },
    images: [
      image('/img/tech/pipet_detection.png', '피펫 눈금 데이터셋 라벨링 및 YOLO 검출 결과', 'Pipette scale labeling and YOLO detection output'),
      image('/img/tech/pipet_ocr_inference.png', 'LED 조명 환경 데이터 수집 및 분류 모델 비교 실험', 'LED lighting dataset collection and classifier evaluation'),
      image('/img/tech/pipet_tensorrt_benchmark.png', 'Jetson Orin Nano 환경 TensorRT 엔진 실시간 추론 구동 화면', 'Real-time TensorRT engine execution on Jetson Orin Nano'),
    ],
    techChoices: [
      {
        name: 'YOLO + Custom CNN + PaddleOCR',
        reason: {
          ko: '일반 공개 숫자 데이터셋만으로는 피펫 특유의 곡면 폰트와 LED 조명 반사에 한계가 있어, 검출(YOLO)과 인식(Custom CNN·PaddleOCR)을 결합한 파이프라인으로 구성했습니다.',
          en: 'Generic digit datasets struggled with curved pipette fonts and LED glare, so detection (YOLO) was combined with Custom CNN and PaddleOCR recognition.',
        },
      },
      {
        name: 'ONNX Runtime & TensorRT',
        reason: {
          ko: '학습 프레임워크 기반 추론의 지연 병목(300ms)을 해소하고 엣지 장비(Jetson Orin Nano)에서 실시간 응답이 가능하도록 추론 엔진을 최적화했습니다.',
          en: 'Eliminated baseline framework latency bottlenecks (300ms) by exporting to ONNX and building TensorRT engines for real-time execution on Jetson Orin Nano.',
        },
      },
      {
        name: 'OpenCV & Python',
        reason: {
          ko: 'ROI 추출, 조명 반사 완화 전처리, 멀티스레드 프레임 드롭·배치 추론 구동을 구현하기 위해 사용했습니다.',
          en: 'Used for ROI extraction, lighting preprocessing, and multi-threaded frame handling during real-time inference.',
        },
      },
    ],
    keyFeatures: [
      {
        title: { ko: '피펫 눈금 데이터셋 구축 및 YOLO 객체 탐지', en: 'Custom Pipette Dataset & YOLO Detection' },
        description: {
          ko: '실제 피펫 분주량 이미지를 촬영하고 라벨링해 YOLO 모델을 학습했으며, 입력 영상에서 개별 숫자 영역 ROI를 빠르게 검출하도록 구현했습니다.',
          en: 'Captured and labeled real pipette volume dial images to train YOLO for fast per-digit ROI localization.',
        },
        images: [
          image('/img/tech/pipet_detection.png', '피펫 눈금 데이터셋 라벨링 및 YOLO 검출 결과', 'Pipette scale labeling and YOLO detection output'),
        ],
      },
      {
        title: { ko: 'Custom CNN & PaddleOCR 결합 인식 파이프라인', en: 'Hybrid Custom CNN & PaddleOCR Pipeline' },
        description: {
          ko: 'LED 조명 부착 환경에서 숫자 클래스별 데이터를 수집하고, 경량 백본(EfficientNet-B0, MobileNetV3, ResNet 계열 비교)과 PaddleOCR를 조합해 인식 안정성을 개선했습니다.',
          en: 'Collected per-digit training data under LED lighting and evaluated lightweight CNN backbones alongside PaddleOCR to stabilize numeric recognition.',
        },
        images: [
          image('/img/tech/pipet_ocr_inference.png', 'LED 조명 환경 데이터 수집 및 분류 모델 비교 실험', 'LED lighting dataset collection and classifier evaluation'),
        ],
      },
      {
        title: { ko: 'ONNX Runtime·TensorRT 기반 추론 최적화', en: 'ONNX Runtime & TensorRT Inference Optimization' },
        description: {
          ko: 'ONNX 변환과 TensorRT 엔진 빌드를 적용하고 멀티스레드 입력 처리 구조를 구성해 실측 처리 시간을 300ms에서 80ms로 약 73.3% 단축했습니다.',
          en: 'Converted models to ONNX and TensorRT engines with multi-threaded frame handling, reducing measured end-to-end latency from 300ms to 80ms (~73.3% reduction).',
        },
        images: [
          image('/img/tech/pipet_tensorrt_benchmark.png', 'Jetson Orin Nano 환경 TensorRT 엔진 실시간 추론 구동 화면', 'Real-time TensorRT engine execution on Jetson Orin Nano'),
        ],
      },
    ],
    roleDetails: [
      {
        ko: '피펫 분주량 이미지 직접 촬영 및 라벨링(makesense.ai)을 통한 도메인 데이터셋 구축',
        en: 'Captured real pipette scale images and built a labeled domain dataset.',
      },
      {
        ko: 'YOLO 객체 탐지 + Custom CNN + PaddleOCR 결합 인식 파이프라인 설계 및 백본 비교 실험',
        en: 'Designed the YOLO + Custom CNN + PaddleOCR recognition pipeline and compared candidate CNN backbones.',
      },
      {
        ko: 'ONNX Runtime 및 TensorRT 엔진 변환·최적화를 통한 실측 처리 시간 300ms → 80ms(약 73.3% 감소) 달성',
        en: 'Reduced measured inference latency from 300ms to 80ms (~73.3% reduction) via ONNX Runtime and TensorRT optimization.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: '곡면 투명창의 조명 반사와 범용 OCR의 도메인 폰트 한계로 특정 각도·조도에서 숫자 오인식이 발생했습니다.',
          en: 'Curved window glare and domain-specific pipette dial fonts caused misreads with off-the-shelf OCR.',
        },
        solution: {
          ko: 'LED 조명 조건에서 숫자별 도메인 데이터를 직접 수집하고, ROI 전처리와 Custom CNN·PaddleOCR 결합 구조로 인식 단계를 보완했습니다.',
          en: 'Collected domain digit samples under controlled LED lighting and combined ROI preprocessing with a domain-trained Custom CNN and PaddleOCR.',
        },
        result: {
          ko: '실시간 카메라 입력 환경에서도 숫자 검출 및 판독 안정성을 개선했습니다.',
          en: 'Improved digit detection and recognition stability under live camera feeds.',
        },
      },
      {
        problem: {
          ko: '초기 파이프라인은 프레임에서 숫자를 읽어내는 지연 시간이 300ms에 달해, 인식 결과를 바탕으로 목표값-현재값 오차를 줄이는 모터 제어 루프의 응답 속도가 떨어졌습니다.',
          en: 'Initial per-frame digit readout took ~300ms, limiting how fast the closed-loop motor controller could reduce target-minus-current error.',
        },
        solution: {
          ko: 'PyTorch → ONNX → TensorRT 변환과 입력 스레드·프레임 드롭 구조를 적용해 실시간 OCR 추론 병목을 제거하고 폐루프 모터 제어와 연동했습니다.',
          en: 'Converted PyTorch → ONNX → TensorRT and added multi-threaded frame handling to remove OCR inference bottlenecks for responsive closed-loop motor control.',
        },
        result: {
          ko: '프레임당 OCR 지연 시간을 300ms에서 80ms로 약 73.3%(3.75×) 단축해 모터 제어 로직이 목표 분주량에 빠르게 수렴할 수 있는 실시간 운용 기반을 확보했습니다.',
          en: 'Cut per-frame OCR latency from 300ms to 80ms (~73.3%, 3.75×), enabling responsive closed-loop motor convergence to the target volume.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: '실측 처리 시간', en: 'Measured Latency' },
        value: { ko: '300ms → 80ms', en: '300ms → 80ms' },
        description: {
          ko: 'ONNX Runtime·TensorRT 추론 최적화를 통해 처리 시간 약 73.3% 감소',
          en: '~73.3% latency reduction via ONNX Runtime and TensorRT optimization',
        },
      },
      {
        label: { ko: '하이브리드 OCR 정확도', en: 'Hybrid OCR Accuracy' },
        value: { ko: '98.7% (EfficientNet-B0 + PaddleOCR)', en: '98.7% (EfficientNet-B0 + PaddleOCR)' },
        description: {
          ko: '실데이터 학습 EfficientNet-B0·PaddleOCR 하이브리드 및 오차 기반 순차 모터 제어 연동',
          en: 'Lab-trained EfficientNet-B0 + PaddleOCR hybrid with closed-loop error-driven motor control',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: '영상 인식 시스템은 모델 학습 자체만큼 실제 실행 환경에서의 추론 지연 최적화(ONNX Runtime·TensorRT)와 데이터 수집 조건 설계가 중요함을 경험했습니다.',
        en: 'Learned that practical vision systems depend as much on runtime inference optimization (ONNX Runtime, TensorRT) and controlled data collection as on model training.',
      },
    ],
    limitations: [
      {
        ko: '심하게 마모된 구형 피펫 눈금이나 극단적인 비정면 촬영 각도에서는 별도 기하 보정이 추가로 필요합니다.',
        en: 'Heavily worn pipette dials and extreme off-axis camera angles still require additional geometric rectification.',
      },
    ],
    nextSteps: [],
    links: [
      {
        label: { ko: 'GitHub 저장소', en: 'GitHub Repository' },
        note: privateRepoNote,
      },
    ],
  },
  {
    id: 2,
    category: 'featuredVision',
    title: {
      ko: 'SEM Particle Analyzer',
      en: 'SEM Particle Analyzer',
    },
    oneLiner: {
      ko: 'OpenCvSharp 기반 SEM 미세입자 자동 검출, Watershed 분리, 형상 정량 분석 솔루션',
      en: 'A WPF solution for SEM particle detection, watershed touching separation, and calibrated shape analysis.',
    },
    overview: {
      ko: '전자현미경(SEM) 이미지에서 미세 입자를 자동 검출하고, 뭉쳐진 접촉 입자를 Distance Transform과 Watershed로 정밀 분리한 후 캘리브레이션 기반 면적, 둘레, Feret 직경, Circularity 등 정량 형상 지표를 산출하는 C# WPF 데스크톱 분석 솔루션입니다.',
      en: 'A C# WPF desktop analysis application that automatically detects fine particles in SEM images, separates touching particles using distance transform and watershed algorithms, and computes calibrated quantitative metrics such as area, perimeter, Feret diameter, and circularity.',
    },
    problemStatement: {
      ko: '반도체 및 나노 신소재 분야의 전자현미경(SEM) 이미지 분석에서 서로 뭉쳐 있는 응집 입자를 연구원이 수동으로 분리 계측하는 것은 시간 소모가 막대하고 연구자마다 주관적 편차가 발생했습니다. 접촉 입자를 알고리즘적으로 분리하고, 스케일바를 통한 물리적 단위(μm, nm) 캘리브레이션과 Feret Diameter 등 공학적 형상 지표를 자동 산출하는 비전 분석 SW가 필요했습니다.',
      en: 'Manual measurement of touching particles in semiconductor and nanomaterial SEM images was laborious and researcher-dependent. A calibrated vision analysis tool was required to separate clumped particles and calculate quantitative physical metrics such as Feret diameter and circularity with test-backed numerical consistency.',
    },
    constraints: [
      {
        type: { ko: '형상 분리 정밀도', en: 'Separation Precision' },
        description: {
          ko: '응집된 나노/마이크로 입자의 경계 과분할(Over-segmentation) 방지 및 단일 객체 보존',
          en: 'Preventing over-segmentation while accurately delineating overlapping particle boundaries.',
        },
      },
      {
        type: { ko: '물리 계측 무결성', en: 'Physical Metric Rigor' },
        description: {
          ko: '픽셀 스케일바 보정과 X/Y 축척 불일치 가드를 통한 면적·둘레·Feret 직경의 물리 단위 환산',
          en: 'Physical-unit conversion for area, perimeter, and Feret diameter with scale-bar calibration and an X/Y scale-consistency guard.',
        },
      },
      {
        type: { ko: '산업용 장비 UI/UX', en: 'Desktop Responsiveness' },
        description: {
          ko: '고해상도 SEM 이미지 분석과 UI 책임을 분리하는 비동기 MVVM 파이프라인',
          en: 'Asynchronous WPF MVVM pipeline separating high-resolution image analysis from UI responsibilities.',
        },
      },
    ],
    architectureSteps: [
      {
        step: '01',
        title: { ko: 'Image Import & CLAHE', en: 'Image Import & CLAHE' },
        description: {
          ko: 'SEM 원본 영상 로드 및 조명 불균일 해소를 위한 대비 제한 적응형 히스토그램 평활화',
          en: 'Loading raw SEM images and CLAHE adaptive histogram equalization for contrast.',
        },
      },
      {
        step: '02',
        title: { ko: 'Otsu Threshold & Morphology', en: 'Otsu Threshold & Morphology' },
        description: {
          ko: '적응형 이진화 및 모폴로지 오프닝/클로징으로 배경 노이즈 제거 및 마스크 생성',
          en: 'Otsu binarization and morphological opening/closing noise suppression.',
        },
      },
      {
        step: '03',
        title: { ko: 'Distance Transform & Watershed', en: 'Distance Transform & Watershed' },
        description: {
          ko: '유클리드 거리 변환 국소 최대점 마커 추출 및 워터셰드 기반 응집 입자 정밀 분리',
          en: 'Euclidean distance transform peak extraction and marker-controlled watershed segmentation.',
        },
      },
      {
        step: '04',
        title: { ko: 'Calibrated Metric Computation', en: 'Calibrated Metric Computation' },
        description: {
          ko: '픽셀 스케일바 연동으로 실제 Feret 직경, 둘레, 원형도 산출 및 통계 차트 시각화',
          en: 'Scale-calibrated computation of Feret diameter, area, circularity, and distribution charts.',
        },
      },
    ],
    performanceComparisons: [
      {
        metric: { ko: '계측 워크플로 (Workflow)', en: 'Measurement Workflow' },
        before: { ko: '수작업 육안 계측 및 수기 기록', en: 'Manual visual inspection & spreadsheet entry' },
        after: { ko: '자동 전처리·분할·형상 지표 산출', en: 'Automated preprocessing, segmentation & metric export' },
        improvement: { ko: '결정론적 반복 계측 파이프라인 구축', en: 'Deterministic repeatable measurement pipeline' },
      },
      {
        metric: { ko: '알고리즘 검증 (Validation)', en: 'Algorithm Validation' },
        before: { ko: '단위/합성 검증 체계 부재', en: 'No automated unit or synthetic test suite' },
        after: { ko: 'xUnit 51개 메서드 (59개 케이스) + L1–L5 합성 스위트', en: '51 xUnit methods (59 cases) + L1–L5 synthetic suite' },
        improvement: { ko: '합성 5영상·18개 GT 기준 Macro F1 > 0.70 통과 기준', en: 'Macro F1 > 0.70 gate across 5 synthetic images & 18 GT objects' },
      },
    ],
    startDate: new Date('2026-08-01'),
    endDate: new Date('2026-09-30'),
    teamInfo: { ko: 'Vision Software Developer', en: 'Vision Software Developer' },
    contribution: {
      ko: 'C# WPF MVVM 아키텍처 설계, OpenCvSharp 분할 파이프라인 구현, 형상 지표 정량화 및 51개 xUnit 단위 테스트 메서드(59개 케이스) 작성을 전담했습니다.',
      en: 'Owned C# WPF MVVM architecture, OpenCvSharp segmentation pipeline, quantitative metric calculation, and 51 xUnit test methods (59 cases).',
    },
    images: [
      image('/img/tech/sem_analyzer_dashboard.png', 'SEM Particle Analyzer 분석 화면', 'SEM Particle Analyzer analysis interface'),
    ],
    techChoices: [
      {
        name: 'C# .NET 8 WPF (MVVM)',
        reason: {
          ko: '산업용 장비 환경에서 안정적인 UI 반응성과 비동기 이미지 처리 구조를 구성하기 위해 선택했습니다.',
          en: 'Chosen for reliable UI responsiveness and asynchronous image processing in industrial software environments.',
        },
      },
      {
        name: 'OpenCvSharp / Distance Transform & Watershed',
        reason: {
          ko: '접촉된 미세 입자의 경계를 정확히 분리하고 형상 기하학적 지표를 고속 계산하기 위해 적용했습니다.',
          en: 'Applied to accurately segment touching particles and quickly compute geometric shape metrics.',
        },
      },
      {
        name: 'xUnit 단위 테스트',
        reason: {
          ko: '알고리즘 산출 지표와 이미지 처리 파이프라인의 수치 정합성을 검증하기 위해 51개 테스트 메서드(59개 실행 케이스)와 L1–L5 합성 벤치마크를 작성했습니다.',
          en: 'Authored 51 test methods (59 executable cases) and an L1–L5 synthetic benchmark to verify numerical consistency across the image pipeline.',
        },
      },
    ],
    keyFeatures: [
      {
        title: { ko: 'Distance Transform & Watershed 접촉 입자 분리', en: 'Distance Transform & Watershed Particle Separation' },
        description: {
          ko: '붙어 있는 미세 입자를 거리 변환 기반 로컬 최대점과 워터셰드 알고리즘으로 개별 객체로 정밀 분리합니다.',
          en: 'Separates clumped particles into individual objects using distance-transform local maxima and watershed segmentation.',
        },
        images: [
          image('/img/tech/sem_segmentation_result.png', '입자 분할 결과 시각화', 'Particle segmentation visualization'),
        ],
      },
      {
        title: { ko: '스케일바 캘리브레이션 및 형상 정량 분석 대시보드', en: 'Scale-bar Calibration & Quantitative Metrics Dashboard' },
        description: {
          ko: '현미경 스케일바를 픽셀 단위로 보정하여 실제 물리 단위(μm, nm)로 면적, Feret 직경, 원형도(Circularity)를 자동 산출하고 분포 차트 및 통계 테이블로 시각화합니다.',
          en: 'Calibrates microscope scale bars into physical units (μm, nm) to automatically calculate area, Feret diameter, and circularity, visualized in distribution charts and tables.',
        },
        images: [
          image('/img/tech/sem_quantitative_metrics_1.png', '정량 분석 지표 대시보드 1', 'Quantitative metrics dashboard 1'),
          image('/img/tech/sem_quantitative_metrics_2.png', '정량 분석 지표 대시보드 2', 'Quantitative metrics dashboard 2'),
        ],
      },
      {
        title: { ko: '미세 입자 전처리 및 분석 조건 설정', en: 'Particle Preprocessing & Analysis Condition Setup' },
        description: {
          ko: 'CLAHE 명암 대비 보정, 이진화 임계값, 모폴로지 노이즈 제거 필터 등 입자 특성에 맞는 분석 파라미터를 유연하게 설정할 수 있습니다.',
          en: 'Provides flexible configuration of analysis parameters including CLAHE contrast enhancement, binarization thresholds, and morphological noise filtering.',
        },
        images: [
          image('/img/tech/sem_condition_settings.png', '분석 조건 설정', 'Analysis condition settings'),
        ],
      },
    ],
    roleDetails: [
      {
        ko: 'CLAHE, Adaptive Threshold, Morphology, Watershed로 이어지는 전처리-분할 파이프라인 개발',
        en: 'Developed preprocessing-segmentation pipeline with CLAHE, adaptive thresholding, morphology, and watershed.',
      },
      {
        ko: 'Feret 직경, 둘레, 면적, Circularity 형상 지표 계산 공식 구현 및 xUnit 51개 테스트 메서드(59개 케이스) 작성',
        en: 'Implemented Feret diameter, perimeter, area, and circularity calculations with 51 xUnit test methods (59 executable cases).',
      },
      {
        ko: 'WPF MVVM 패턴을 적용하여 UI와 비전 엔진의 완전한 책임 분리 달성',
        en: 'Applied WPF MVVM pattern to achieve complete separation of concerns between UI and vision engine.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: '미세입자가 심하게 밀집된 영역에서 과분할(Over-segmentation) 현상이 발생해 단일 입자가 여러 개로 쪼개지는 문제가 있었습니다.',
          en: 'Over-segmentation occurred in dense particle clusters, erroneously splitting single particles into multiple pieces.',
        },
        solution: {
          ko: 'Distance Transform 맵에 Gaussian Smoothing을 적용하고 h-minima transform 기반 마커 억제 임계값을 동적으로 조절했습니다.',
          en: 'Applied Gaussian smoothing to the distance-transform map and dynamically adjusted marker suppression thresholds based on h-minima.',
        },
        result: {
          ko: '과분할 완화 파이프라인을 구현하고 L1–L5 결정론적 합성 스위트(5영상·18개 GT 객체)에서 Macro F1 > 0.70 기준을 충족했습니다. 실사 SEM 데이터셋 벤치마크는 추가 확보 예정입니다.',
          en: 'Implemented the over-segmentation mitigation pipeline and met the Macro F1 > 0.70 gate on the deterministic L1–L5 synthetic suite (5 images, 18 GT objects); real-SEM dataset benchmarking remains pending.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: '단위 테스트', en: 'Unit Tests' },
        value: { ko: '51 메서드 / 59 케이스', en: '51 Methods / 59 Cases' },
        description: {
          ko: '수치 계산 및 경계 조건 검증 (저장소 핸드오프 기준 59/59 통과, TRX 리포트 보관 예정)',
          en: 'Numerical and boundary verification (59/59 passing in repo handoff; persisted TRX report pending)',
        },
      },
      {
        label: { ko: '합성 벤치마크 기준', en: 'Synthetic Benchmark' },
        value: { ko: 'L1–L5 Macro F1 > 0.70', en: 'L1–L5 Macro F1 > 0.70' },
        description: {
          ko: '결정론적 합성 5영상·18개 GT 객체 기준 (실사 SEM 벤치마크는 별도 확보 필요)',
          en: 'Deterministic 5-image, 18-GT-object synthetic suite (real-SEM benchmark pending)',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: '전통적 영상처리 파이프라인에서 단계별 파라미터 튜닝과 단위 테스트 기반의 수치 검증이 분석 소프트웨어의 신뢰도를 결정함을 배웠습니다.',
        en: 'Learned that stepwise parameter tuning and unit test-based numerical verification determine the reliability of analytical vision software.',
      },
    ],
    limitations: [
      {
        ko: '입자 내부의 복잡한 텍스처 노이즈가 심한 경우 추가적인 텍스처 필터링이 필요합니다.',
        en: 'Heavy interior texture noise requires additional texture filtering before segmentation.',
      },
    ],
    nextSteps: [
      {
        ko: '딥러닝 기반 세그멘테이션(SAM)과 워터셰드를 결합한 하이브리드 입자 분리 파이프라인으로 확장을 계획 중입니다.',
        en: 'Planning a hybrid particle separation pipeline combining deep learning (SAM) and classical watershed.',
      },
    ],
    links: [
      {
        label: { ko: 'GitHub 저장소', en: 'GitHub Repository' },
        note: privateRepoNote,
      },
    ],
  },
  {
    id: 3,
    category: 'featuredVision',
    title: {
      ko: 'VideOCR : 7-Segment 동영상 OCR 데스크톱 도구',
      en: 'VideOCR: Video-based 7-Segment OCR Tool',
    },
    oneLiner: {
      ko: '동영상 속 7-Segment 디스플레이 숫자를 다중 ROI, 로컬 ONNX Runtime(Tinnci LightSVTR), 시간 보정·검토 워크플로로 추출·시각화하는 .NET 10/WPF 데스크톱 애플리케이션',
      en: 'A .NET 10/WPF Windows desktop application that extracts and visualizes 7-segment display values from video using multi-ROI, local ONNX Runtime (Tinnci LightSVTR), and temporal validation.',
    },
    overview: {
      ko: '계측기, 전원 공급 장치, 실험 장비 등에 표시되는 7-Segment 숫자를 동영상에서 일정 시간 간격으로 자동 추출·기록하는 Windows 데스크톱 OCR 도구입니다. Domain·Application·Infrastructure·Presentation(WPF) 4계층 Clean Architecture로 영상 디코딩(OpenCvSharp), 로컬 ONNX 추론(Tinnci LightSVTR), 시간 보정·검토 워크플로, ScottPlot 5 시각화, CSV/JSON 및 .vocr 프로젝트 저장, Velopack 자동 업데이트까지 엔드투엔드로 구현했습니다.',
      en: 'A Windows desktop OCR tool that automatically extracts and logs 7-segment display readings from video recordings of power supplies, meters, and lab instruments at configurable time intervals. Built with 4-layer Clean Architecture (Domain, Application, Infrastructure, WPF Presentation) combining OpenCvSharp frame extraction, local ONNX Runtime inference (Tinnci LightSVTR), temporal validation, ScottPlot 5 plotting, CSV/JSON/.vocr persistence, and Velopack auto-updates.',
    },
    problemStatement: {
      ko: '실험 및 장비 측정 동영상에서 7-Segment 수치를 수동으로 받아 적는 작업은 반복 부담과 오기 위험이 큽니다. 반면 일반 OCR을 단순 적용하면 LED 플리커(깜빡임), 조명 편차, 저신뢰 프레임으로 인해 순간 오인식이 발생하고, 다채널 계측기(전압·전류 등)의 복수 영역을 동시에 관리하거나 오인식 항목만 선별 검토·수정하며 원본 의미를 보존하는 작업 흐름이 부족했습니다.',
      en: 'Manually transcribing 7-segment readings from instrument video recordings is tedious and error-prone, while naive single-frame OCR suffers from LED flicker, brightness variation, and low-confidence frames. A practical engineering tool needed multi-ROI channel management (e.g., voltage and current), local offline inference, temporal validation for suspicious frames, and an auditable review/correction workflow that never silently replaces failures with zeros.',
    },
    constraints: [
      {
        type: { ko: '100% 로컬 오프라인 추론', en: '100% Local Offline Inference' },
        description: {
          ko: '동영상과 측정 데이터를 외부 API로 전송하지 않고 로컬 ONNX Runtime CPU 환경에서 안정적으로 추론 및 모델 교체 지원',
          en: 'Runs all video decoding and ONNX Runtime inference locally without external API calls, supporting drop-in model folders.',
        },
      },
      {
        type: { ko: 'LED 플리커 및 저신뢰 대응', en: 'Flicker & Low-Confidence Handling' },
        description: {
          ko: '깜빡임·신뢰도 저하·자릿수 변화·급격한 수치 변동을 이상 신호로 감지하고 인접 프레임 재검증 및 검토 상태를 구분',
          en: 'Detects flicker, low confidence, digit-count shifts, and sudden value jumps, re-checking neighboring frames and flagging items for review.',
        },
      },
      {
        type: { ko: '원본 데이터 무결성 보존', en: 'Data Integrity Preservation' },
        description: {
          ko: '인식 실패나 결측값을 임의의 0으로 치환하지 않고 원문·신뢰도·보정 근거·수동 수정 이력을 명확히 보존',
          en: 'Preserves raw OCR text, confidence, temporal evidence, and manual overrides without ever silently substituting 0 for failed readings.',
        },
      },
      {
        type: { ko: 'Clean Architecture 계층 분리', en: 'Clean Architecture Isolation' },
        description: {
          ko: 'Domain·Application 계층이 WPF, OpenCvSharp, ONNX Runtime 구체 구현에 의존하지 않도록 포트·어댑터 구조 유지',
          en: 'Keeps Domain and Application layers independent of WPF, OpenCvSharp, and ONNX Runtime via port/adapter interfaces.',
        },
      },
    ],
    architectureSteps: [
      {
        step: '01',
        title: { ko: 'Multi-ROI & OpenCvSharp Frame Extraction', en: 'Multi-ROI & OpenCvSharp Frame Extraction' },
        description: {
          ko: '원본 해상도 기준 정규화 좌표로 복수 ROI(이름·단위·임계값·모드·전처리)를 관리하고, 타임스탬프별 프레임 추출 후 Clone() 기반 연속 메모리 버퍼로 크롭',
          en: 'Manages multiple resolution-independent ROIs (name, unit, threshold, mode, preprocessing) and extracts contiguous cropped frame buffers via OpenCvSharp Clone().',
        },
      },
      {
        step: '02',
        title: { ko: 'Preprocess & Tinnci LightSVTR ONNX Inference', en: 'Preprocess & Tinnci LightSVTR ONNX Inference' },
        description: {
          ko: 'ROI별 전처리 프리셋(Original/MinMax/CLAHE/AdaptiveThreshold)과 높이 128 비율 리사이즈·우측 패딩([1,1,128,256] NCHW) 후 ONNX Runtime 추론 및 CTC Greedy 디코딩 수행',
          en: 'Applies per-ROI preprocessing presets, height-128 aspect-preserving resize with right zero-padding ([1,1,128,256] NCHW), local ONNX Runtime inference, and CTC greedy decoding.',
        },
      },
      {
        step: '03',
        title: { ko: 'Anomaly Detection & Temporal Validation', en: 'Anomaly Detection & Temporal Validation' },
        description: {
          ko: 'RecognitionAnomalyDetector가 저신뢰·자릿수 변화·급변동을 탐지하고, TemporalCorrectionEvaluator가 인접 시점(±오프셋) 프레임 합의로 보정 또는 ReviewRequired 판정',
          en: 'RecognitionAnomalyDetector flags low confidence, digit-count changes, or sudden jumps; TemporalCorrectionEvaluator cross-checks ±offset neighboring frames or marks ReviewRequired.',
        },
      },
      {
        step: '04',
        title: { ko: 'WPF 3-Pane Workspace, ScottPlot 5 & Velopack', en: 'WPF 3-Pane Workspace, ScottPlot 5 & Velopack' },
        description: {
          ko: '라이트/다크 3-Pane UI, 레코드 검사기 수동 수정·원본 복원, 영상-그래프 타임라인 양방향 동기화(ScottPlot 5), CSV/JSON/.vocr 저장 및 Velopack 자동 업데이트 연동',
          en: 'Provides a light/dark 3-pane workspace, record inspector for manual edits/revert, video-synchronized ScottPlot 5 charts, CSV/JSON/.vocr persistence, and Velopack auto-updates.',
        },
      },
    ],
    startDate: new Date('2026-08-06'),
    endDate: new Date('2026-11-30'),
    periodText: { ko: '2026.08 – 2026.11', en: '2026.08 – 2026.11' },
    teamInfo: { ko: '개인 프로젝트 (1인 개발)', en: 'Solo Project' },
    contribution: {
      ko: '4계층 Clean Architecture 설계, OpenCvSharp 영상·크롭 서비스, Tinnci LightSVTR ONNX 전처리·CTC 디코더, 시간 보정·검토 파이프라인, 상용형 WPF 3-Pane 라이트/다크 UI, ScottPlot 5 그래프, xUnit 테스트 및 Velopack 릴리스 자동화 전체를 구현했습니다.',
      en: 'Designed and built the entire 4-layer Clean Architecture app, OpenCvSharp frame/crop services, Tinnci LightSVTR ONNX preprocessing & CTC decoder, temporal validation pipeline, light/dark 3-pane WPF UI, ScottPlot 5 charts, xUnit test suite, and Velopack GitHub Releases automation.',
    },
    images: [
      image(
        '/img/tech/seven_segment_ocr_dashboard.png',
        'VideOCR 라이트 테마 3-Pane 메인 워크스페이스 (Multi-ROI Voltage·Current 인식, 결과표 및 레코드 검사기)',
        'VideOCR light-theme 3-pane workspace with Multi-ROI (Voltage/Current), results table, and record inspector'
      ),
    ],
    techChoices: [
      {
        name: 'C# · .NET 10 · WPF (CommunityToolkit.Mvvm)',
        reason: {
          ko: 'Windows 데스크톱 환경에서 비동기 분석 실행(UI 스레드 분리), MVVM 데이터 바인딩, 접이식 3-Pane 레이아웃과 라이트/다크 테마를 안정적으로 구현하기 위해 선택했습니다.',
          en: 'Enabled responsive Windows desktop UI with background async analysis, MVVM binding, collapsible 3-pane layout, and light/dark themes.',
        },
      },
      {
        name: 'ONNX Runtime 1.28 · Tinnci LightSVTR',
        reason: {
          ko: '외부 API 없이 로컬에서 7-Segment 숫자를 고속 추론하고, models/ 디렉터리 메타데이터(model.json, labels.json) 기반으로 인식 모델을 교체·확장할 수 있도록 구성했습니다.',
          en: 'Provided local offline 7-segment inference with pluggable model directories driven by model.json and labels.json metadata.',
        },
      },
      {
        name: 'OpenCvSharp 4.13',
        reason: {
          ko: 'MP4·AVI·MOV·MKV 등 다양한 동영상의 타임스탬프 기반 프레임 추출, 정규화 ROI 크롭 및 대비 스트레칭·CLAHE·적응형 이진화 전처리를 일관되게 처리했습니다.',
          en: 'Handled multi-format video decoding, timestamp-based frame seeking, normalized ROI cropping, and contrast/threshold preprocessing.',
        },
      },
      {
        name: 'ScottPlot 5 · Serilog · xUnit · Velopack 1.2',
        reason: {
          ko: 'ScottPlot 5로 영상 타임라인과 동기화된 고성능 수치 그래프(PNG/JPEG/SVG 저장)를 구현하고, xUnit 3계층 테스트와 GitHub Actions + Velopack으로 Setup.exe/Portable/자동 업데이트 배포를 자동화했습니다.',
          en: 'Delivered video-synchronized ScottPlot 5 plotting (PNG/JPEG/SVG export), 3-layer xUnit automated testing, and GitHub Actions + Velopack installer/portable auto-update releases.',
        },
      },
    ],
    keyFeatures: [
      {
        title: {
          ko: '다중 ROI 탐색기, ROI별 개별 설정 및 라이트·다크 테마',
          en: 'Multi-ROI Explorer, Per-ROI Config & Light/Dark Themes',
        },
        description: {
          ko: '하나의 계측기 영상에서 Voltage(V), Current(A) 등 복수 ROI를 정규화 좌표로 동시에 정의하고, ROI마다 단위·신뢰도 임계값·인식 모드(StableValue 등)·전처리 프리셋을 개별 지정할 수 있습니다. 접이식 사이드 패널과 라이트/다크 테마를 지원합니다.',
          en: 'Define multiple resolution-independent ROIs (e.g., Voltage, Current) on a single video with per-ROI unit, confidence threshold, recognition mode (StableValue), and preprocessing preset, inside a collapsible light/dark desktop workspace.',
        },
        images: [
          image(
            '/img/tech/seven_segment_roi_streaming.png',
            '다크 테마 UI 및 좌측 ROI 탐색기·ROI 속성(단위, 임계값, 인식 모드, 전처리, 정규화 좌표)',
            'Dark-theme workspace showing the ROI Explorer and per-ROI properties (unit, threshold, mode, preprocessing, normalized coordinates)'
          ),
        ],
      },
      {
        title: {
          ko: '시간 보정(Temporal Validation) 및 레코드 검사·수정 워크플로',
          en: 'Temporal Validation & Record Review/Correction Workflow',
        },
        description: {
          ko: '신뢰도 미만, 자릿수 변화, 급격한 수치 변동이 감지되면 인접 시점(±오프셋) 프레임을 재인식해 합의 결과를 근거와 함께 기록합니다. 우측 결과 패널의 전체·검토 필요·보정·수정 필터 탭과 레코드 검사기에서 OCR 원문을 보존한 채 최종값을 수동 수정하거나 원본으로 복원할 수 있습니다.',
          en: 'Re-evaluates neighboring frames (±offset) when low confidence, digit-count shifts, or sudden jumps occur. Filter tabs (All / Needs Review / Corrected) and the Record Inspector allow manual overrides and one-click revert while preserving raw OCR output.',
        },
        images: [
          image(
            '/img/tech/seven_segment_time_series_calibration.png',
            '보정·수정 필터 탭 및 레코드 검사기를 통한 저신뢰 항목 검토·수동 수정 적용 화면',
            'Corrected/Edited filter tab and Record Inspector applying a manual correction while preserving raw OCR values'
          ),
        ],
      },
      {
        title: {
          ko: 'ScottPlot 5 시간별 수치 그래프 동기화 및 CSV/JSON·.vocr 저장',
          en: 'Video-Synchronized ScottPlot 5 Charts & CSV/JSON/.vocr Persistence',
        },
        description: {
          ko: '내장 수치 그래프 탭과 독립 그래프 창에서 다중 ROI 시계열 추이를 확인하고, 그래프 시점 클릭 시 해당 동영상 프레임과 결과 행으로 즉시 이동합니다. 분석 결과는 UTF-8 BOM CSV·JSON으로 내보내고, 작업 상태 전체를 .vocr 프로젝트 파일로 원자적 저장·복원할 수 있습니다.',
          en: 'Displays multi-ROI time-series trends in an embedded graph tab or pop-out window synchronized with the video playback cursor. Exports UTF-8 BOM CSV/JSON and saves/restores full workspaces atomically as .vocr project files.',
        },
        images: [
          image(
            '/img/tech/seven_segment_data_logging_stats.png',
            'ScottPlot 5 수치 그래프 탭(Voltage/Current 다중 시리즈, 5초 시점 동기화 커서 및 이미지 저장·CSV/JSON 내보내기)',
            'Embedded ScottPlot 5 graph tab plotting Voltage/Current series synchronized with the 5s playback cursor and CSV/JSON export controls'
          ),
        ],
      },
    ],
    roleDetails: [
      {
        ko: 'Domain·Application·Infrastructure·Presentation(WPF) 4계층 Clean Architecture 및 DI 호스트 구성',
        en: 'Structured 4-layer Clean Architecture (Domain, Application, Infrastructure, WPF Presentation) with Microsoft.Extensions.Hosting DI.',
      },
      {
        ko: 'Tinnci LightSVTR ONNX 모델의 [1,1,128,256] NCHW 전처리 파이프라인, CTC Greedy 디코더 및 모델 자동 스캔 팩토리 구현',
        en: 'Implemented [1,1,128,256] NCHW preprocessing, CTC greedy decoder, and dynamic model-folder discovery for Tinnci LightSVTR ONNX.',
      },
      {
        ko: 'RecognitionAnomalyDetector와 TemporalCorrectionEvaluator 기반 인접 프레임 재검증·StableValue 모드 및 레코드 검사기 구현',
        en: 'Built RecognitionAnomalyDetector, TemporalCorrectionEvaluator (±offset neighbor verification & StableValue mode), and the Record Inspector.',
      },
      {
        ko: '다중 ROI 탐색기, ScottPlot 5 그래프-영상 동기화, UTF-8 BOM CSV/JSON 내보내기 및 원자적 .vocr 프로젝트 저장·복원 구현',
        en: 'Built Multi-ROI explorer, video-synchronized ScottPlot 5 graphs, UTF-8 BOM CSV/JSON export, and atomic .vocr project save/restore.',
      },
      {
        ko: 'Domain·Application·Infrastructure 3계층 xUnit 자동화 테스트(18개 테스트 파일)와 GitHub Actions + Velopack v1.0.0 릴리스 파이프라인 구축',
        en: 'Added 18 xUnit test files across Domain/Application/Infrastructure and automated win-x64 Velopack v1.0.0 releases via GitHub Actions.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: 'OpenCvSharp에서 원본 프레임의 ROI 서브매트릭스를 그대로 Marshal.Copy할 경우 비연속 메모리 stride 때문에 크롭 이미지가 깨지거나 오인식이 발생하는 문제가 있었습니다.',
          en: 'Copying an OpenCvSharp ROI sub-matrix directly without contiguous stride caused distorted cropped buffers and recognition failures.',
        },
        solution: {
          ko: 'OpenCvFrameCropService에서 서브매트릭스에 .Clone()을 적용해 정확한 ROI stride의 연속 메모리 버퍼를 보장하고, 단위 테스트로 픽셀 무결성을 검증했습니다.',
          en: 'Applied .Clone() to the ROI sub-matrix in OpenCvFrameCropService to guarantee contiguous memory stride and covered it with unit tests.',
        },
        result: {
          ko: '다양한 해상도와 다중 ROI 좌표 조합에서도 안정적인 크롭 입력과 Colab 기준 전처리 1:1 정합성을 확보했습니다.',
          en: 'Guaranteed clean cropped buffers across resolutions and multi-ROI coordinates, matching the Colab reference preprocessing pipeline.',
        },
      },
      {
        problem: {
          ko: '7-Segment LED 플리커나 저신뢰 프레임에서 단일 시점 OCR이 오인식되더라도 자동 보정값이 사용자 확인 없이 확정되면 측정 신뢰도가 훼손될 위험이 있었습니다.',
          en: 'Single-frame LED flicker or low-confidence readings risked corrupting logged data if silently overwritten without operator visibility.',
        },
        solution: {
          ko: '이상 신호 감지 시 인접 프레임(±오프셋) 합의로 보정 근거를 남기되 자동 보정 항목도 ReviewRequired 상태로 가시화하고, 레코드 검사기에서 OCR 원문 확인·수동 수정·원본 복원이 가능하도록 설계했습니다.',
          en: 'Recorded neighbor-frame evidence for temporal corrections while keeping corrected items flagged as ReviewRequired for verification, manual override, or revert in the Record Inspector.',
        },
        result: {
          ko: '인식 실패값을 임의의 0으로 대체하지 않고 원문과 보정 이력을 투명하게 추적할 수 있는 감사 가능한(Auditable) 검토 워크플로를 완성했습니다.',
          en: 'Established an auditable review workflow that preserves raw OCR output and correction history without silent zero-substitution.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: '아키텍처 및 테스트', en: 'Architecture & Tests' },
        value: { ko: '4계층 Clean Architecture · xUnit 18종', en: '4-Layer Clean Arch · 18 Test Suites' },
        description: {
          ko: 'Domain·Application·Infrastructure 3계층 단위·통합 테스트(ROI·시간 보정·ONNX·Colab 정합성·내보내기) 구축',
          en: 'Automated xUnit suites covering Domain rules, multi-ROI pipeline, temporal validation, ONNX/Colab parity, and exporters',
        },
      },
      {
        label: { ko: '배포 및 업데이트', en: 'Packaging & Release' },
        value: { ko: 'Velopack v1.0.0 · win-x64', en: 'Velopack v1.0.0 · win-x64' },
        description: {
          ko: 'GitHub Actions 태그 기반 자동 테스트, Setup.exe/Portable ZIP 패키징 및 앱 내 GitHub Releases 자동 업데이트 구현',
          en: 'Automated GitHub Actions tag releases producing Setup.exe, Portable ZIP, delta packages, and in-app auto-updates',
        },
      },
      {
        label: { ko: '핵심 워크플로', en: 'Core Workflow' },
        value: { ko: '100% 로컬 ONNX · Multi-ROI', en: '100% Local ONNX · Multi-ROI' },
        description: {
          ko: '외부 API 없이 다중 채널 동시 인식, 시간 보정·레코드 검사기, ScottPlot 5 그래프 동기화 및 .vocr 프로젝트 저장 지원',
          en: 'Offline multi-channel OCR with temporal validation, record inspector, video-synced ScottPlot 5 graphs, and .vocr project persistence',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: '계측 데이터 도구에서는 자동 보정 정확도만큼이나 원문 보존, 검토 상태 가시화, 수동 수정·복원 경로를 제공하는 설계가 실무 신뢰성을 좌우한다는 점을 확인했습니다.',
        en: 'Learned that in measurement tools, preserving raw readings, surfacing review status, and providing reversible manual overrides are just as critical as model accuracy.',
      },
      {
        ko: 'Domain·Application을 OpenCV·ONNX·WPF에서 분리해 두었기 때문에 상용형 3-Pane UI 개편과 다중 ROI·프로젝트 저장 확장을 핵심 파이프라인 훼손 없이 진행할 수 있었습니다.',
        en: 'Keeping Domain and Application decoupled from OpenCV, ONNX, and WPF allowed adding multi-ROI, project persistence, and a 3-pane UI redesign without destabilizing core logic.',
      },
    ],
    limitations: [
      {
        ko: 'Windows x64 WPF 전용으로 구현되어 있으며, 배포 바이너리의 코드 서명(Authenticode)은 인증서 준비 시 파이프라인에 추가할 수 있도록 분리되어 있습니다.',
        en: 'Targets Windows x64 WPF only; Authenticode code signing is prepared as a future release-pipeline extension once a certificate is provisioned.',
      },
    ],
    nextSteps: [
      {
        ko: '다양한 조명·기울기 환경의 7-Segment 커스텀 데이터셋 확장과 실시간 카메라 스트림 입력 어댑터 추가를 검토하고 있습니다.',
        en: 'Exploring expanded custom 7-segment datasets for challenging glare/tilt conditions and a live camera stream provider adapter.',
      },
    ],
    links: [
      {
        label: { ko: 'GitHub 저장소 (VideOCR)', en: 'GitHub Repository (VideOCR)' },
        note: privateRepoNote,
      },
    ],
  },
  {
    id: 4,
    category: 'featuredVision',
    title: {
      ko: 'Q-Log Analyzer & Vision System Utilities',
      en: 'Q-Log Analyzer & Vision System Utilities',
    },
    oneLiner: {
      ko: '정규표현식과 IQR 필터링을 활용한 비전 장비 로그 분석 및 엑셀 리포트 생성 유틸리티',
      en: 'Vision equipment log analytics and Excel report generation utility using regex and IQR filtering.',
    },
    overview: {
      ko: '반도체/디스플레이 비전 검사 장비에서 발생하는 방대한 로그 데이터를 정규표현식으로 고속 파싱하고, IQR 이상치 필터링으로 장비 수율, 비전 알고리즘 처리 시간, 불량 패턴을 시각화 및 엑셀로 내보내는 C# WPF 도구입니다.',
      en: 'A C# WPF log analytics desktop tool that parses massive vision inspection equipment logs with regex, visualizes yield, vision algorithm latency, and defect patterns using IQR outlier filtering, and exports structured reports to Excel.',
    },
    startDate: new Date('2026-07-01'),
    endDate: new Date('2026-08-31'),
    affiliation: {
      ko: '시냅스이미징 / Vision Software R&D Engineer',
      en: 'Synapse Imaging / Vision Software R&D Engineer',
    },
    teamInfo: { ko: 'Vision Software R&D Engineer', en: 'Vision Software R&D Engineer' },
    contribution: {
      ko: 'C# WPF 로그 파서 및 차트 시각화 구현, IQR 기반 이상치 검출 및 엑셀 데이터 내보내기/리포팅 기능 개발을 전담했습니다.',
      en: 'Built the C# WPF log parser and chart visualizer, IQR-based outlier detection, and Excel export/reporting functionality.',
    },
    images: [
      image('/img/tech/qlog_dashboard.png', 'Q-Log Analyzer 대시보드', 'Q-Log Analyzer dashboard view'),
    ],
    techChoices: [
      {
        name: 'C# WPF + LiveCharts',
        reason: {
          ko: '대용량 로그 통계 지표와 시계열 처리 시간 추이를 엔지니어에게 직관적인 차트로 시각화하기 위해 선택했습니다.',
          en: 'Chosen to visualize large-scale log statistics and time-series latency trends for field engineers.',
        },
      },
      {
        name: 'Compiled Regex & Streaming Parser',
        reason: {
          ko: '대용량 텍스트 로그를 전체 메모리에 적재하지 않고 순차 처리하기 위해 컴파일 정규표현식과 스트리밍 방식을 적용했습니다.',
          en: 'Applied compiled regular expressions and streaming parsing to process large text logs sequentially without loading the entire file into memory.',
        },
      },
      {
        name: 'Excel Export Engine',
        reason: {
          ko: '파싱된 통계 지표와 이상치 분석 데이터를 현장 엔지니어가 보고서 작성 및 2차 분석에 즉시 활용할 수 있도록 엑셀 내보내기 기능을 구현했습니다.',
          en: 'Implemented Excel export functionality so field engineers can immediately utilize parsed metrics and outlier analysis for reports and secondary analysis.',
        },
      },
    ],
    keyFeatures: [
      {
        title: { ko: '대용량 로그 고속 파싱 및 IQR 이상치 검출', en: 'High-speed Log Parsing & IQR Outlier Detection' },
        description: {
          ko: '정규표현식 컴파일과 비동기 스트림 리더로 비전 로그를 순차 파싱하고 사분위수(IQR)로 처리 지연 이상치를 식별합니다.',
          en: 'Parses vision logs sequentially with compiled regex and an asynchronous stream reader, then identifies latency outliers using interquartile range (IQR).',
        },
        images: [
          image('/img/tech/qlog_parsing_outlier.png', '로그 파싱 및 이상치 분석', 'Log parsing and outlier analysis'),
        ],
      },
      {
        title: { ko: '비전 알고리즘 소요 시간 및 수율 통계 시각화', en: 'Vision Latency & Yield Statistics Visualization' },
        description: {
          ko: '각 검사 스테이지별 처리 시간(Tact Time)과 결함 분류 분포를 실시간 대시보드 차트로 표출합니다.',
          en: 'Displays tact time for each inspection stage and defect classification distributions in live dashboard charts.',
        },
        images: [
          image('/img/tech/qlog_processing_time_chart.png', '처리 시간 통계 차트', 'Tact time statistical charts'),
        ],
      },
      {
        title: { ko: '통계 데이터 엑셀(Excel) 내보내기 및 레포트 생성', en: 'Statistical Data Excel Export & Report Generation' },
        description: {
          ko: '파싱된 검사 로그 통계 지표, 스테이지별 소요 시간 및 이상치 분석 데이터를 정형화된 엑셀(.xlsx) 파일로 즉시 내보내어 현장 분석 리포트를 생성합니다.',
          en: 'Exports parsed inspection log metrics, stage tact times, and outlier analysis data into structured Excel (.xlsx) files for on-site diagnostic reports.',
        },
        images: [
          image('/img/tech/qlog_export_excel.png', '엑셀로 내보내기', 'Export to Excel feature'),
        ],
      },
    ],
    roleDetails: [
      {
        ko: '정규표현식 컴파일과 ReadLine 기반 스트리밍 파서 설계로 대용량 검사 로그 순차 처리 구현',
        en: 'Designed a compiled-regex, ReadLine-based streaming parser for sequential processing of large inspection logs.',
      },
      {
        ko: '사분위수(IQR) 이상치 자동 탐지 및 LOT 검증·결함 재분류 단일 집계 경로 구축',
        en: 'Built IQR outlier detection and a unified LOT validation/defect-reclassification aggregation path.',
      },
      {
        ko: '대시보드와 동일한 집계 결과를 표준 엑셀(.xlsx)/CSV 서식으로 내보내는 리포트 모듈 개발',
        en: 'Developed a report module exporting the unified statistical and tact-time metrics into standard Excel (.xlsx)/CSV formats.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: '전체 로그 파일을 한 번에 메모리에 적재하는 구조에서는 대용량 장비 로그 처리 시 메모리 부담과 지연이 커지는 문제가 있었습니다.',
          en: 'Loading entire log files into memory at once created high memory pressure and latency when processing large equipment logs.',
        },
        solution: {
          ko: 'ReadLine 비동기 스트리밍 파이프라인을 도입해 전체 파일을 적재하지 않고 필요한 통계 메타데이터만 점진적으로 집계하도록 설계했습니다.',
          en: 'Introduced an async ReadLine streaming pipeline to accumulate only required summary metrics without loading the full file.',
        },
        result: {
          ko: '스트리밍 파싱·IQR 이상치 필터링·단일 집계 경로 기반 엑셀/CSV 내보내기를 구현했습니다(독립 재현 벤치마크 미보유로 속도·메모리 절감률은 미표기).',
          en: 'Implemented streaming parsing, IQR outlier filtering, and unified Excel/CSV export (speedup and memory percentages omitted pending reproducible benchmarks).',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: '파싱 아키텍처', en: 'Parsing Architecture' },
        value: { ko: 'Streaming + IQR', en: 'Streaming + IQR' },
        description: {
          ko: '컴파일 정규표현식 기반 비동기 ReadLine 스트리밍 및 사분위수 이상치 필터링',
          en: 'Compiled-regex async ReadLine streaming with IQR outlier filtering',
        },
      },
      {
        label: { ko: '리포트 일관성', en: 'Unified Aggregation' },
        value: { ko: 'Dashboard ↔ Excel/CSV', en: 'Dashboard ↔ Excel/CSV' },
        description: {
          ko: '대시보드와 내보내기 모듈이 동일한 LOT 검증·결함 재분류 집계 경로 공유',
          en: 'Dashboard and export module share one LOT validation & reclassification pipeline',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: '현장 비전 장비의 안정성을 높이기 위해서는 비전 알고리즘 자체뿐만 아니라 이를 진단하고 모니터링하는 서브 시스템이 뒷받침되어야 함을 배웠습니다.',
        en: 'Learned that production vision stability requires robust diagnostic and monitoring sub-systems alongside the core vision algorithms.',
      },
    ],
    limitations: [
      {
        ko: '장비별로 상이한 비표준 로그 포맷에 대한 파서 플러그인 인터페이스 확장이 요구됩니다.',
        en: 'Requires plugin interface expansion for non-standard log formats across diverse machines.',
      },
    ],
    nextSteps: [
      {
        ko: '실시간 네트워크 소켓으로 장비 로그를 직접 수신하여 실시간 이상 감지 알람을 울리는 기능을 추가할 예정입니다.',
        en: 'Planning live TCP socket log streaming for real-time anomaly detection alerts.',
      },
    ],
    links: [
      {
        label: { ko: 'GitHub 저장소', en: 'GitHub Repository' },
        note: privateRepoNote,
      },
    ],
  },
  {
    id: 5,
    category: 'research',
    title: {
      ko: 'Instruction-Tuned LLM DPO Alignment Research',
      en: 'Instruction-Tuned LLM DPO Alignment Research',
    },
    oneLiner: {
      ko: 'Gemma 기반 SFT/DPO 및 QLoRA 경량 Fine-tuning을 통한 선호도 학습 효과 분석 연구',
      en: 'Research on Gemma SFT/DPO and QLoRA fine-tuning for preference alignment.',
    },
    overview: {
      ko: 'Instruction-Tuned 언어모델에 SFT와 Direct Preference Optimization(DPO)을 순차 적용하고, 선호도 데이터셋 정렬이 실제 추론 및 지시 이행 능력에 미치는 영향을 LLM-as-a-Judge와 벤치마크로 정량 분석한 연구입니다. 2026 KIIT 하계 학술대회 금상 및 2025 KIIT 추계 은상을 수상했습니다.',
      en: 'An empirical research study evaluating the sequential application of SFT and DPO to instruction-tuned language models. Analyzed the impact of preference alignment on reasoning and instruction following using LLM-as-a-Judge and standard benchmarks, winning 2026 KIIT Gold and 2025 KIIT Silver awards.',
    },
    startDate: new Date('2025-03-01'),
    endDate: new Date('2026-06-30'),
    affiliation: {
      ko: '차세대 컴퓨터네트워킹 연구실 소속으로 진행한 개인 프로젝트 / 자체 연구',
      en: 'Next-Generation Computer Networking Lab / Personal Research',
    },
    teamInfo: { ko: 'AI Researcher (개인/팀)', en: 'AI Researcher (Solo/Team)' },
    contribution: {
      ko: '데이터셋 전처리 파이프라인 구축, Unsloth QLoRA 4-bit SFT/DPO 학습, LLM-as-a-Judge 자동 평가 시스템 개발 및 논문 작성을 주도했습니다.',
      en: 'Led dataset pipeline, Unsloth QLoRA 4-bit SFT/DPO training, LLM-as-a-Judge evaluation, and paper authorship.',
    },
    images: [
      image('/img/tech/llm_alignment_pipeline.png', 'LLM Alignment 파이프라인', 'LLM Alignment pipeline overview'),
      image('/img/tech/llm_sft_dpo_flow.png', 'SFT/DPO 학습 흐름', 'SFT/DPO training architecture'),
      image('/img/tech/llm_eval_matrix.png', '자동 평가 결과 매트릭스', 'Automated evaluation result matrix'),
    ],
    techChoices: [
      {
        name: 'Gemma & QLoRA (4-bit)',
        reason: {
          ko: '제한된 GPU 컴퓨팅 자원 환경에서 대형 언어모델을 효과적으로 학습시키기 위해 4-bit 양자화와 LoRA 어댑터를 적용했습니다.',
          en: 'Applied 4-bit quantization and LoRA adapters to train large language models efficiently under limited GPU resources.',
        },
      },
      {
        name: 'Direct Preference Optimization (DPO)',
        reason: {
          ko: '복잡한 보상 모델(Reward Model) 학습 없이 직접적인 정책 손실 함수로 선호도를 학습하여 정렬 안정성을 높였습니다.',
          en: 'Trained policy models directly from preference pairs without training a separate reward model, stabilizing alignment.',
        },
      },
      {
        name: 'LLM-as-a-Judge Evaluation',
        reason: {
          ko: '주관적 서술형 응답에 대한 정량적이고 일관된 품질 평가를 위해 고성능 판사 모델 기반 자동 평가 프레임워크를 구축했습니다.',
          en: 'Constructed an automated evaluation framework with high-capacity judge models for consistent qualitative assessment.',
        },
      },
    ],
    keyFeatures: [
      {
        title: { ko: 'SFT 및 DPO 단계별 학습 파이프라인', en: 'Stepwise SFT & DPO Training Pipeline' },
        description: {
          ko: '도메인 특화 지시 데이터셋으로 SFT를 수행한 뒤, 인간 선호도 쌍(Chosen/Rejected)으로 DPO를 진행하는 2단계 정렬을 수행했습니다.',
          en: 'Executed two-stage alignment consisting of SFT on domain instruction data followed by DPO on chosen/rejected preference pairs.',
        },
        images: [
          image('/img/tech/llm_sft_dpo_flow.png', 'SFT/DPO 학습 흐름', 'SFT/DPO training architecture'),
        ],
      },
      {
        title: { ko: 'LLM-as-a-Judge 자동화 평가 프레임워크', en: 'LLM-as-a-Judge Automated Benchmark' },
        description: {
          ko: '200개 평가 문항에서 자동 문자열 매칭과 GPT-5-mini 기반 정확성·자연스러움·유용성·종합 평가를 병행했습니다.',
          en: 'Combined automatic string matching with GPT-5-mini evaluation of accuracy, fluency, helpfulness, and overall quality across 200 samples.',
        },
        images: [
          image('/img/tech/llm_eval_matrix.png', '자동 평가 결과 매트릭스', 'Automated evaluation result matrix'),
        ],
      },
    ],
    roleDetails: [
      {
        ko: 'JSONL 기반 대규모 프롬프트-응답 선호도 데이터셋 정제 및 필터링 파이프라인 개발',
        en: 'Developed JSONL-based preference dataset cleaning and filtering pipeline.',
      },
      {
        ko: 'Unsloth 및 PyTorch 기반 메모리 최적화 학습 스크립트 작성 및 하이퍼파라미터 탐색',
        en: 'Authored memory-optimized training scripts in Unsloth/PyTorch and conducted hyperparameter search.',
      },
      {
        ko: '한국정보기술학회(KIIT) 논문 게재 및 구두 발표 (금상/은상 2회 연속 수상)',
        en: 'Published papers in KIIT and delivered oral presentations, winning Gold and Silver awards consecutively.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: '이미 강하게 Instruction-Tuned된 기반 모델에 추가 SFT·DPO를 적용해도 정렬 성능이 반드시 개선되지 않는 문제가 관찰됐습니다.',
          en: 'Additional SFT and DPO did not necessarily improve an already strongly instruction-tuned base model.',
        },
        solution: {
          ko: '7,000개 이상의 SFT 데이터와 약 1,200개 preference pair로 SFT→DPO를 수행하고, 200문항을 동일 기준으로 비교해 효과와 한계를 분석했습니다.',
          en: 'Applied SFT then DPO using 7,000+ instruction examples and about 1,200 preference pairs, then compared all models on the same 200-sample evaluation.',
        },
        result: {
          ko: '200문항 평가(자동 매칭 Base/SFT/DPO 8/15/15, GPT-5-mini 종합 우세 128/3/10·동점 59)를 통해 이미 정렬된 Instruction-Tuned 모델에 대한 추가 DPO의 효과와 한계를 실증했습니다.',
          en: 'Across 200 evaluated samples (automatic match 8/15/15 for Base/SFT/DPO; GPT-5-mini overall wins 128/3/10, 59 ties), empirically demonstrated the boundaries of applying DPO to an already instruction-tuned model.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: '학술대회 수상', en: 'Conference Awards' },
        value: { ko: '2026 KIIT 금상 / 2025 은상', en: '2026 Gold / 2025 Silver' },
        description: {
          ko: '한국정보기술학회 주관 우수 논문상 2회 연속 수상',
          en: 'Consecutive Best Paper Awards at KIIT Conferences',
        },
      },
      {
        label: { ko: '200문항 실증 평가', en: '200-Sample Empirical Eval' },
        value: { ko: '7,000+ SFT / ~1,200 DPO', en: '7,000+ SFT / ~1,200 DPO' },
        description: {
          ko: 'Gemma-4-E2B-it 기반 자동 매칭(8/15/15) 및 GPT-5-mini Judge(128/3/10, 동점 59)로 정렬 한계 규명',
          en: 'Quantified alignment limits on Gemma-4-E2B-it via exact/contains match (8/15/15) & GPT-5-mini Judge (128/3/10, 59 ties)',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: '생성형 AI 모델의 정렬은 단순 데이터 양보다 선호도 데이터셋의 일관성과 정교한 손실 함수 제어가 핵심임을 깊이 이해했습니다.',
        en: 'Learned that generative AI alignment relies critically on preference dataset consistency and delicate loss regularization rather than raw volume.',
      },
    ],
    limitations: [
      {
        ko: '판사 모델 자체의 편향(Position bias, Verbosity bias)을 보정하기 위한 다중 판사 앙상블이 필요합니다.',
        en: 'Multi-judge ensemble is required to further mitigate position and verbosity biases.',
      },
    ],
    nextSteps: [
      {
        ko: 'RAG 시스템과의 하이브리드 아키텍처 및 Reasoning(추론형) LLM 정렬로 연구를 확장할 예정입니다.',
        en: 'Planning to expand research into hybrid RAG architectures and reasoning-focused LLM alignment.',
      },
    ],
    links: [
      {
        label: { ko: 'GitHub 저장소', en: 'GitHub Repository' },
        note: privateRepoNote,
      },
    ],
  },
  {
    id: 6,
    category: 'webFrontend',
    title: {
      ko: 'JobForeigner (JobTalk) : 외국인 구인구직 플랫폼',
      en: 'JobForeigner (JobTalk): Multilingual Job Platform',
    },
    oneLiner: {
      ko: '언어 장벽과 위치 정보 문제를 함께 해결한 다국어 지도 기반 외국인 구인구직 플랫폼',
      en: 'A multilingual map-based job discovery platform for foreign workers.',
    },
    overview: {
      ko: '국내 외국인 구직자가 겪는 언어 장벽과 비자/위치 확인의 어려움을 해결하기 위해 다국어 실시간 전환, 카카오맵 시각화, TanStack Query 캐싱, FastAPI/Ollama 연동을 통합한 웹 애플리케이션입니다.',
      en: 'A web platform addressing language and location hurdles for foreign job seekers in Korea, featuring instant multilingual switching, Kakao Map visualization, TanStack Query caching, and FastAPI/Ollama backend integration.',
    },
    startDate: new Date('2025-03-01'),
    endDate: new Date('2025-11-15'),
    affiliation: {
      ko: '차세대 컴퓨터 네트워킹 연구실 팀 프로젝트',
      en: 'Next-Generation Computer Networking Lab Team Project',
    },
    teamInfo: { ko: '팀 프로젝트 5인', en: '5-person team project' },
    contribution: {
      ko: '다국어(i18n) 시스템 구축, Kakao Map 클러스터링 및 지도 인터랙션, TanStack Query 캐싱 최적화, 채용 상세 UI를 담당했습니다.',
      en: 'Owned i18n localization system, Kakao Map clustering, TanStack Query cache optimization, and job detail UX.',
    },
    images: [
      image('/img/tech/jobtalk.png', '다국어 채용 탐색 메인 화면', 'Multilingual job discovery screen'),
    ],
    techChoices: [
      {
        name: 'React + TypeScript',
        reason: {
          ko: '타입 안정성을 바탕으로 복잡한 채용 필터 및 지도 상태를 에러 없이 유지보수하기 위해 채택했습니다.',
          en: 'Adopted for type-safe state handling across complex job filters and map coordinates.',
        },
      },
      {
        name: 'TanStack Query',
        reason: {
          ko: '목록과 지도 마커 간의 빈번한 탐색에서 중복 API 요청을 방지하고 캐시 우선 전략을 구현하기 위해 사용했습니다.',
          en: 'Used to prevent duplicate fetches and implement cache-first rendering across list and map views.',
        },
      },
      {
        name: 'Kakao Map API & react-i18next',
        reason: {
          ko: '국내 지리 정보의 정확한 시각화와 한국어/영어 실시간 언어 전환 UX를 완벽히 지원하기 위해 구성했습니다.',
          en: 'Chosen for accurate Korean map data visualization and seamless real-time Korean/English switching.',
        },
      },
    ],
    keyFeatures: [
      {
        title: { ko: '실시간 다국어 UI 및 도메인 번역', en: 'Instant Multilingual UI & Domain Localization' },
        description: {
          ko: '새로고침 없이 한국어와 영어를 즉시 전환하며, 채용 공고의 핵심 자격 요건을 정형화된 다국어 포맷으로 제공합니다.',
          en: 'Switches seamlessly between Korean and English without reloads and renders job prerequisites in normalized multilingual formats.',
        },
        images: [
          image('/img/tech/jobforeigner.png', '다국어 전환 인터페이스', 'Multilingual toggle UI'),
        ],
      },
      {
        title: { ko: '카카오맵 기반 위치 탐색 및 클러스터링', en: 'Kakao Map-based Location Discovery' },
        description: {
          ko: '구직자 위치 주변의 사업장 위치를 마커와 클러스터로 시각화하고 반경별 필터링을 제공합니다.',
          en: 'Visualizes job sites around user locations with interactive clusters and radius filters.',
        },
        images: [
          image('/img/tech/jobtalk.png', '지도 기반 공고 탐색', 'Map-based job exploration'),
        ],
      },
    ],
    roleDetails: [
      {
        ko: 'i18next 기반 번역 리소스 구조화 및 컴포넌트 단위 번역 훅 적용',
        en: 'Structured i18next resources and applied component-level translation hooks.',
      },
      {
        ko: '지도 오버레이와 리스트 컴포넌트 간 상호작용 최적화로 불필요한 리렌더링 제거',
        en: 'Optimized interactions between map overlays and list components to eliminate unnecessary re-renders.',
      },
      {
        ko: 'FastAPI 및 Ollama 기반 AI 챗봇 인터페이스 연동',
        en: 'Integrated AI chatbot interfaces powered by FastAPI and Ollama.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: '지도 줌/이동 시마다 전체 마커 목록을 재요청하여 브라우저 프레임 드랍이 발생했습니다.',
          en: 'Re-fetching all markers on every map zoom/pan caused severe browser frame drops.',
        },
        solution: {
          ko: '현재 뷰포트(Bounds) 기반 지연 쿼리(Debounce)와 TanStack Query 캐시 키를 구역 단위로 분할 적용했습니다.',
          en: 'Implemented debounced viewport queries and partitioned TanStack Query cache keys by geographic bounding box.',
        },
        result: {
          ko: '지도 조작 시 API 호출 수를 70% 줄이고 부드러운 60fps 렌더링을 달성했습니다.',
          en: 'Cut map API calls by 70% and achieved smooth 60 fps interactions.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: 'API 호출 최적화', en: 'API Call Reduction' },
        value: { ko: '-70%', en: '-70%' },
        description: {
          ko: '뷰포트 바운딩 박스 캐싱을 통한 서버 부하 절감',
          en: 'Reduced backend server load via viewport bounding box caching',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: '지도와 목록이 연동되는 복잡한 프론트엔드에서는 클라이언트 상태와 서버 캐시의 경계를 엄격히 분리하는 것이 성능의 핵심임을 배웠습니다.',
        en: 'Learned that strictly separating client UI state from server cache is essential for high-performance map-list applications.',
      },
    ],
    limitations: [
      {
        ko: '동남아시아 주요 언어(베트남어, 필리핀어 등)의 추가 확장이 필요합니다.',
        en: 'Expansion to additional Southeast Asian languages (Vietnamese, Tagalog) is needed.',
      },
    ],
    nextSteps: [
      {
        ko: '비자 발급 가능 여부를 진단하는 비자 시뮬레이션 알고리즘을 추가할 예정입니다.',
        en: 'Planning to add an interactive visa eligibility simulation tool.',
      },
    ],
    links: [
      {
        label: { ko: 'GitHub 저장소', en: 'GitHub Repository' },
        note: privateRepoNote,
      },
    ],
  },
  {
    id: 7,
    category: 'app',
    title: {
      ko: '금품타 : 대학생 학습시간 인증 & 실시간 랭킹 앱',
      en: 'Geumpumta: Verified Study-Time Tracking & Real-Time Ranking App',
    },
    oneLiner: {
      ko: '학교 Wi-Fi 인증과 백그라운드 타이머 보정, 실시간 랭킹을 결합한 App Store & Google Play 출시 서비스',
      en: 'A production Flutter app shipped to App Store and Google Play with Wi-Fi verification and robust timers.',
    },
    overview: {
      ko: '대학생의 실제 학습 시간을 신뢰성 있게 검증하고 학과 및 개인별 실시간 랭킹을 제공하는 모바일 앱입니다. Flutter + Riverpod + MVVM 기반으로 기획부터 UI/UX, 인증, 백그라운드 타이머 보정, iOS Screen Time API 연동, 양대 마켓(App Store & Google Play) 배포 및 심사 대응까지 100% 단독으로 주도했습니다.',
      en: 'A mobile application verifying real university student study hours and providing department/individual rankings. Built with Flutter, Riverpod, and MVVM, I independently led the full lifecycle from UI/UX and authentication to background timer stabilization, iOS Screen Time API integration, and App Store & Google Play release.',
    },
    startDate: new Date('2024-09-01'),
    endDate: new Date('2025-03-01'),
    affiliation: {
      ko: '교내 팀 프로젝트',
      en: 'Campus Team Project',
    },
    teamInfo: { ko: '개인 프로젝트 100%', en: 'Solo project 100%' },
    contribution: {
      ko: '기획, Flutter 앱 풀스택 개발, Riverpod 상태 관리, 학교 Wi-Fi 인증, 백그라운드 시간 보정, 양대 마켓 배포 및 심사 대응을 100% 전담했습니다.',
      en: '100% ownership of planning, Flutter development, Riverpod state design, Wi-Fi verification, timer precision, and dual store release.',
    },
    images: [
      image('/img/tech/geumpumta_wifi_ranking.png', 'Wi-Fi 인증 및 랭킹 화면', 'Wi-Fi verification and ranking view'),
      image('/img/tech/geumpumta_timer.png', '타이머 측정 화면', 'Timer measurement screen'),
      image('/img/tech/geumpumta_stats.png', '통계 화면', 'Statistics screen'),
      image('/img/tech/geumpumta_more.png', '더보기 화면', 'Settings and more screen'),
    ],
    techChoices: [
      {
        name: 'Flutter & Dart',
        reason: {
          ko: '단일 코드베이스로 iOS와 Android 양대 마켓에 완벽히 일치하는 네이티브급 UI 품질을 빠르게 출시하기 위해 선택했습니다.',
          en: 'Chosen to ship identical native-quality UI rapidly to both iOS and Android from a single codebase.',
        },
      },
      {
        name: 'Riverpod + MVVM',
        reason: {
          ko: '타이머, 네트워크 인증, 소셜 로그인, 랭킹 상태가 결합된 복잡한 비즈니스 로직을 완벽히 분리하기 위해 채택했습니다.',
          en: 'Adopted to isolate complex state across timers, network auth, social logins, and ranking logic.',
        },
      },
      {
        name: 'iOS Screen Time API & Gateway IP',
        reason: {
          ko: '학습 중 딴짓 앱을 차단하고 학교 Wi-Fi 접속 여부를 게이트웨이 IP로 검증해 공정한 경쟁을 보장하기 위해 연동했습니다.',
          en: 'Integrated to restrict distracting apps during study and verify on-campus Wi-Fi gateway IPs for fair ranking.',
        },
      },
    ],
    keyFeatures: [
      {
        title: { ko: '고신뢰성 백그라운드 학습 타이머', en: 'High-Reliability Background Study Timer' },
        description: {
          ko: '앱 백그라운드 전환, 강제 종료, 시스템 슬립 상황에서도 서버 Heartbeat 기준 오프셋 계산으로 1초의 오차도 없는 시간 기록을 보장합니다.',
          en: 'Guarantees zero timer drift across app switches, terminations, and system sleeps using server heartbeat offset calculations.',
        },
        images: [
          image('/img/tech/geumpumta_timer.png', '타이머 측정 화면', 'Timer measurement screen'),
        ],
      },
      {
        title: { ko: '학교 Wi-Fi 게이트웨이 IP 기반 인증', en: 'School Wi-Fi Gateway IP Verification' },
        description: {
          ko: '실제 교내 학습 공간에 있는지 네트워크 IP를 검증하여 허위 학습 시간 기록을 원천 차단합니다.',
          en: 'Validates on-campus study presence by verifying network gateway IPs to eliminate fake study records.',
        },
        images: [
          image('/img/tech/geumpumta_wifi_ranking.png', 'Wi-Fi 인증 및 랭킹 화면', 'Wi-Fi verification and ranking view'),
        ],
      },
      {
        title: { ko: '학과/개인별 실시간 랭킹 및 통계', en: 'Live Department & Individual Rankings' },
        description: {
          ko: '일간/주간/월간 단위 학습 통계와 학과 대항전 랭킹을 실시간으로 집계해 동기부여를 극대화합니다.',
          en: 'Aggregates daily, weekly, and monthly study stats with live department leaderboards to boost motivation.',
        },
        images: [
          image('/img/tech/geumpumta_stats.png', '통계 화면', 'Statistics screen'),
        ],
      },
    ],
    roleDetails: [
      {
        ko: '앱 생명주기(AppLifecycleState) 변화에 강건한 서버 동기화 타이머 아키텍처 설계',
        en: 'Architected robust server-synced timer resilient to AppLifecycleState transitions.',
      },
      {
        ko: 'Kakao, Google, Apple 소셜 로그인 및 토큰 자동 갱신 인터셉터 구현',
        en: 'Implemented Kakao, Google, and Apple social logins with automatic token refresh interceptors.',
      },
      {
        ko: 'App Store Connect 및 Google Play Console 배포, 가이드라인 준수 및 심사 1차 통과',
        en: 'Handled App Store Connect & Google Play Console submissions, achieving first-attempt guideline approvals.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: 'iOS와 Android의 OS 백그라운드 절전 정책으로 인해 타이머 스레드가 멈추며 누적 공부 시간이 누락되는 현상이 발생했습니다.',
          en: 'OS power-saving modes suspended background timer threads, causing lost study time.',
        },
        solution: {
          ko: '스마트폰 내부 시계의 타이머 루프에 의존하지 않고, 시작/일시정지 시점의 타임스탬프와 서버 Heartbeat 간격을 기록해 차분(Delta)을 계산하는 방식으로 전면 수정했습니다.',
          en: 'Replaced local tick loops with absolute timestamp deltas cross-verified against server heartbeat intervals.',
        },
        result: {
          ko: '앱이 장시간 백그라운드에 있거나 강제 종료된 후 재진입해도 정확한 누적 시간을 완벽히 복원했습니다.',
          en: 'Restored 100% accurate study accumulation even after prolonged backgrounding or app restarts.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: '배포 현황', en: 'Release Status' },
        value: { ko: 'App Store & Play Store', en: 'App Store & Play Store' },
        description: {
          ko: 'iOS 및 Android 양대 마켓 정식 출시 및 서비스 운영',
          en: 'Officially launched and operating on both major mobile stores',
        },
      },
      {
        label: { ko: '타이머 정확도', en: 'Timer Reliability' },
        value: { ko: '100% 무오차 복원', en: '100% Zero-drift' },
        description: {
          ko: 'OS 생명주기 및 강제종료 상황에서도 데이터 무손실',
          en: 'Zero data loss across all OS lifecycle events and app restarts',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: '모바일 서비스는 단순한 UI 코딩을 넘어 OS 레벨의 배터리 최적화 정책, 백그라운드 제약, 마켓 심사 가이드라인을 고려한 견고한 설계가 핵심임을 배웠습니다.',
        en: 'Learned that mobile engineering demands rigorous architecture respecting OS power management, background restrictions, and store review guidelines.',
      },
    ],
    limitations: [
      {
        ko: '실시간 그룹 스터디룸(화상/음성 연동) 기능은 추후 확장 과제로 남아있습니다.',
        en: 'Real-time group study rooms (voice/video) remain for future expansion.',
      },
    ],
    nextSteps: [
      {
        ko: '개인화된 AI 학습 패턴 분석 리포트 및 위젯(Widget) 기능을 추가할 계획입니다.',
        en: 'Planning personalized AI study analytics reports and home screen widgets.',
      },
    ],
    links: [
      {
        label: { ko: '마켓 배포 현황', en: 'Release Status' },
        note: {
          ko: 'App Store 및 Google Play 양대 마켓 정식 출시 후 현재는 서비스 운영이 종료(중단)되었습니다.',
          en: 'Officially shipped to App Store and Google Play; the live service is currently discontinued.',
        },
      },
      {
        label: { ko: 'GitHub 저장소', en: 'GitHub Repository' },
        note: privateRepoNote,
      },
    ],
  },
  {
    id: 8,
    category: 'app',
    title: {
      ko: 'UhDyL : 못난이 농산물 모바일 커머스 플랫폼',
      en: 'UhDyL: Imperfect Produce Mobile Commerce Platform',
    },
    oneLiner: {
      ko: '못난이 농산물 직거래와 가치소비를 지원하는 React Native 기반 크로스플랫폼 커머스 앱',
      en: 'A React Native cross-platform mobile commerce app connecting consumers with imperfect produce.',
    },
    overview: {
      ko: '버려지는 못난이 농산물을 합리적인 가격에 직거래할 수 있도록 지역 농가와 소비자를 연결하는 모바일 커머스 MVP 프로젝트입니다. React Native + Expo + Zustand + TanStack Query 기반으로 상품 탐색, 장바구니, 결제 준비 흐름을 구현했습니다.',
      en: 'A mobile commerce MVP project connecting regional farms with sustainability-minded consumers for imperfect produce. Built with React Native, Expo, Zustand, and TanStack Query to deliver seamless product exploration, cart management, and checkout flows.',
    },
    startDate: new Date('2025-07-01'),
    endDate: new Date('2025-08-30'),
    affiliation: {
      ko: '2025 멋쟁이사자처럼 중앙해커톤',
      en: '2025 Likelion Central Hackathon',
    },
    teamInfo: { ko: '팀 프로젝트 4인', en: '4-person team project' },
    contribution: {
      ko: 'React Native 앱 UI 구현, Zustand 전역 상태 설계, 공통 컴포넌트 모듈화, TanStack Query 캐시 연동을 담당했습니다.',
      en: 'Handled React Native UI, Zustand global state, shared component architecture, and TanStack Query caching.',
    },
    images: [
      image('/img/tech/uhdyl.png', 'UhDyL 농산물 탐색 화면', 'UhDyL produce exploration screen'),
    ],
    techChoices: [
      {
        name: 'React Native + Expo',
        reason: {
          ko: '빠른 프로토타이핑과 단일 코드로 iOS/Android 동시 검증을 위해 도입했습니다.',
          en: 'Adopted for fast prototyping and simultaneous iOS/Android validation.',
        },
      },
      {
        name: 'Zustand',
        reason: {
          ko: '장바구니와 주문 상태를 가볍고 직관적으로 관리하며 보일러플레이트를 최소화하기 위해 선택했습니다.',
          en: 'Chosen for lightweight, boilerplate-free cart and order state management.',
        },
      },
      {
        name: 'Styled Components',
        reason: {
          ko: '모바일 반응형 컴포넌트 단위의 스타일 재사용성을 극대화하기 위해 사용했습니다.',
          en: 'Used to maximize style modularity across responsive mobile components.',
        },
      },
    ],
    keyFeatures: [
      {
        title: { ko: '농가 스토리 기반 상품 탐색', en: 'Story-driven Produce Exploration' },
        description: {
          ko: '단순 상품 정보뿐만 아니라 농가의 수확 배경과 못난이 사유를 시각적으로 전달하는 상세 UX를 구현했습니다.',
          en: 'Presents farm background and produce story alongside product listings to drive value-based purchasing.',
        },
        images: [
          image('/img/tech/uhdyl.png', '상품 탐색 및 상세 화면', 'Produce listing and detail view'),
        ],
      },
      {
        title: { ko: '전역 장바구니 및 주문 흐름', en: 'Global Cart & Checkout Flow' },
        description: {
          ko: 'Zustand 스토어로 여러 화면에 걸친 장바구니 수량 변경과 총액 계산을 실시간으로 동기화했습니다.',
          en: 'Synchronized cart quantities and real-time total calculations across screens via Zustand.',
        },
        images: [
          image('/img/tech/uhdyl.png', '장바구니 인터랙션', 'Cart interaction flow'),
        ],
      },
    ],
    roleDetails: [
      {
        ko: '공통 디자인 가이드에 맞춘 버튼, 카드, 인풋 등 재사용 컴포넌트 라이브러리 제작',
        en: 'Authored reusable component library covering buttons, cards, and inputs based on design specs.',
      },
      {
        ko: 'Zustand 기반 장바구니 및 사용자 인증 상태 슬라이스 설계',
        en: 'Architected Zustand state slices for cart items and user session data.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: '장바구니 항목 변경 시 불필요하게 전체 상품 리스트가 리렌더링되며 스크롤 버벅임이 발생했습니다.',
          en: 'Modifying cart items caused unnecessary full-list re-renders, introducing scroll stutter.',
        },
        solution: {
          ko: 'Zustand Selector를 세분화하여 개별 아이템 컴포넌트가 자신에게 필요한 상태만 구독하도록 분리했습니다.',
          en: 'Granularized Zustand selectors so item components subscribe exclusively to their own slice.',
        },
        result: {
          ko: '리렌더링 횟수를 80% 줄이고 매끄러운 60fps 스크롤 성능을 확보했습니다.',
          en: 'Reduced re-renders by 80% and restored silky-smooth 60 fps scrolling.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: 'MVP 완성도', en: 'MVP Completion' },
        value: { ko: '핵심 기능 100%', en: '100% Core Features' },
        description: {
          ko: '탐색, 장바구니, 주문 연동 플로우 완성',
          en: 'Completed full exploration, cart, and checkout pipeline',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: '커머스 앱은 결제와 장바구니 상태의 일관성이 사용자 신뢰와 직결되므로 세심한 상태 설계가 선행되어야 함을 배웠습니다.',
        en: 'Learned that commerce apps require strict state consistency between cart and checkout to maintain user trust.',
      },
    ],
    limitations: [
      {
        ko: '실제 PG사 결제 모듈 연동은 테스트 모드로만 제한되었습니다.',
        en: 'Live PG payment integration was limited to sandbox testing mode.',
      },
    ],
    nextSteps: [
      {
        ko: '정기 구독 배송 기능과 농가 직거래 라이브 커머스 기능을 추가할 계획입니다.',
        en: 'Planning subscription deliveries and live commerce streams for regional farms.',
      },
    ],
    links: [
      {
        label: { ko: 'GitHub 저장소', en: 'GitHub Repository' },
        note: privateRepoNote,
      },
    ],
  },
  {
    id: 9,
    category: 'app',
    title: {
      ko: 'Chirp-aid : 보육원 기부 & 실시간 소통 앱',
      en: 'Chirp-aid: Donation & Real-time Community App',
    },
    oneLiner: {
      ko: '후원금 사용 내역의 투명성을 높이고 보육원과 기부자를 잇는 모바일 앱 (KCI 논문 게재)',
      en: 'A mobile app promoting donation transparency and donor-facility communication (Published in KCI).',
    },
    overview: {
      ko: '기부자와 보육원 간의 신뢰 문제를 해결하기 위해 후원금 사용 내역을 투명하게 공개하고 실시간 1:1 채팅 소통을 제공하는 Flutter 모바일 앱입니다. 레거시 코드베이스의 Riverpod 상태 관리 리팩토링, 관리자 데이터 무결성 보장, 실시간 채팅 기능을 구현했으며 KCI 학술지에 논문으로 게재되었습니다.',
      en: 'A Flutter mobile app solving donor-facility trust issues through transparent fund tracking and real-time chat. Refactored legacy architecture to Riverpod, resolved admin data synchronization issues, built live chat features, and published findings in a KCI-indexed academic journal.',
    },
    startDate: new Date('2024-08-01'),
    endDate: new Date('2025-02-15'),
    affiliation: {
      ko: '차세대 컴퓨터네트워킹 연구실 소속 팀 프로젝트',
      en: 'Next-Generation Computer Networking Lab Team Project',
    },
    teamInfo: { ko: '팀 프로젝트 4인', en: '4-person team project' },
    contribution: {
      ko: '레거시 아키텍처 분석, Riverpod 기반 상태 리팩토링, 실시간 채팅 기능 구현, KCI 논문 작성을 담당했습니다.',
      en: 'Owned legacy analysis, Riverpod refactoring, real-time chat implementation, and KCI paper publication.',
    },
    images: [
      image('/img/tech/chripaid.png', 'Chirp-aid 기부 및 채팅 화면', 'Chirp-aid donation and chat interface'),
    ],
    techChoices: [
      {
        name: 'Flutter & Riverpod',
        reason: {
          ko: '스파게티화된 레거시 상태 흐름을 단방향 데이터 흐름으로 정리하고 예측 가능한 상태를 구성하기 위해 도입했습니다.',
          en: 'Introduced to refactor tangled legacy state into a predictable unidirectional data flow.',
        },
      },
      {
        name: 'WebSocket & REST API',
        reason: {
          ko: '보육원 관리자와 후원자 간의 지연 없는 실시간 메시지 송수신을 위해 웹소켓을 연동했습니다.',
          en: 'Integrated WebSockets for low-latency real-time messaging between donors and facility admins.',
        },
      },
    ],
    keyFeatures: [
      {
        title: { ko: '투명한 기부금 사용 내역 피드', en: 'Transparent Donation Usage Feed' },
        description: {
          ko: '영수증 및 집행 내역을 카드 형태로 공개하여 기부 신뢰도를 극대화했습니다.',
          en: 'Publishes receipts and fund usage records in transparent card feeds to maximize trust.',
        },
        images: [
          image('/img/tech/chripaid.png', '기부금 내역 피드', 'Donation usage history feed'),
        ],
      },
      {
        title: { ko: '보육원-후원자 실시간 채팅', en: 'Donor-Facility Live Chat' },
        description: {
          ko: '후원 아동과의 소통 및 감사 메시지를 실시간으로 주고받을 수 있는 채팅 UI를 구현했습니다.',
          en: 'Implemented real-time messaging UI for updates and thank-you notes between facilities and donors.',
        },
        images: [
          image('/img/tech/chripaid.png', '실시간 채팅 인터페이스', 'Real-time chat interface'),
        ],
      },
    ],
    roleDetails: [
      {
        ko: '레거시 Provider 구조를 Riverpod 2.0 StateNotifier로 전면 마이그레이션',
        en: 'Migrated legacy Provider architecture entirely to Riverpod 2.0 StateNotifiers.',
      },
      {
        ko: '관리자 수정 데이터가 사용자 화면에 즉각 반영되지 않던 동기화 버그 해결',
        en: 'Resolved critical sync bugs where admin updates failed to reflect in client screens.',
      },
      {
        ko: 'KCI 등재 학술지 논문 공동 저자 참여 및 게재 완료',
        en: 'Co-authored and published research in a KCI-indexed academic journal.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: '관리자가 후원 내역을 수정해도 클라이언트 앱의 캐시와 Riverpod 프로바이더가 갱신되지 않아 이전 데이터가 노출되는 정합성 문제가 있었습니다.',
          en: 'Admin edits were not invalidating cached Riverpod providers, resulting in stale data on user screens.',
        },
        solution: {
          ko: 'Riverpod Provider의 수명 주기를 `autoDispose`와 이벤트 기반 `ref.invalidate()` 구조로 재정의했습니다.',
          en: 'Redefined provider lifecycles using `autoDispose` and event-driven `ref.invalidate()` hooks.',
        },
        result: {
          ko: '데이터 수정 즉시 100% 실시간으로 UI에 동기화되는 완전한 무결성을 달성했습니다.',
          en: 'Achieved 100% instant UI synchronization upon administrative updates.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: '대외 성과', en: 'Publication' },
        value: { ko: 'KCI 논문 게재', en: 'KCI Journal Published' },
        description: {
          ko: '프로젝트 기술과 사회적 기여를 인정받아 학술지 등재',
          en: 'Published in an academic journal for technical and social merits',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: '레거시 코드를 개선할 때는 새로운 기능 개발보다 상태의 소유권(Ownership)과 갱신 시점을 명확히 정의하는 것이 우선임을 배웠습니다.',
        en: 'Learned that refactoring legacy systems requires defining clear state ownership and invalidation triggers before adding new features.',
      },
    ],
    limitations: [
      {
        ko: '대규모 미디어(고용량 사진/동영상) 전송 시 압축 파이프라인이 더 고도화될 필요가 있습니다.',
        en: 'Media compression pipelines need further enhancement for large video uploads.',
      },
    ],
    nextSteps: [
      {
        ko: '정기 후원 자동 결제 및 기부금 영수증 자동 발급 시스템을 연동할 계획입니다.',
        en: 'Planning recurring donation auto-payments and automated tax deduction receipts.',
      },
    ],
    links: [
      {
        label: { ko: 'GitHub 저장소', en: 'GitHub Repository' },
        note: privateRepoNote,
      },
    ],
  },
  {
    id: 11,
    category: 'webFrontend',
    title: {
      ko: 'JoinUs : 참여형 IT 동아리 트랙 추천 서비스',
      en: 'JoinUs: Interactive IT Track Recommendation Service',
    },
    oneLiner: {
      ko: 'MBTI형 문답 인터랙션으로 동아리 지원자 전환율 160% 성장을 견인한 추천 웹 서비스',
      en: 'An interactive recommendation service driving 160% YoY applicant growth through MBTI-style quizzes.',
    },
    overview: {
      ko: '정적인 텍스트 모집 공고 대신 사용자 참여형 심리테스트 인터랙션을 도입하여 흥미를 유발하고 프론트/백엔드/기획/디자인 적합 트랙을 추천한 웹 서비스입니다. 전년 대비 지원자 수를 160% 증가시키는 성과를 거두었습니다.',
      en: 'An interactive web service replacing static recruitment promos with an engaging MBTI-style quiz that recommends frontend, backend, product, or design tracks, achieving 160% YoY applicant growth.',
    },
    startDate: new Date('2025-02-15'),
    endDate: new Date('2025-04-30'),
    affiliation: {
      ko: '멋쟁이사자처럼 운영진 활동',
      en: 'Likelion Core Team Activity',
    },
    teamInfo: { ko: '팀 프로젝트 5인', en: 'Team Project (5 members)' },
    contribution: {
      ko: 'React 문답 플로우 UI, 점수 가중치 계산 엔진, 결과 페이지 및 카카오 공유 기능을 전담했습니다.',
      en: 'Owned React quiz flow UI, weighted scoring engine, result view, and Kakao share integration.',
    },
    images: [
      image('/img/tech/joinus.png', 'JoinUs 트랙 추천 인터랙션 화면', 'JoinUs track recommendation interactive screen'),
    ],
    techChoices: [
      {
        name: 'React + TypeScript',
        reason: {
          ko: '부드러운 질문 전환 애니메이션과 가중치 상태 관리를 구현하기 위해 채택했습니다.',
          en: 'Adopted for smooth question transitions and type-safe weighted scoring state.',
        },
      },
      {
        name: 'Tailwind CSS',
        reason: {
          ko: '짧은 릴리즈 일정 내에 감각적이고 반응형인 모바일 우선 UI를 완성하기 위해 적용했습니다.',
          en: 'Applied to build a responsive, mobile-first aesthetic quickly under tight deadlines.',
        },
      },
    ],
    keyFeatures: [
      {
        title: { ko: '인터랙티브 질문 플로우 및 프로그레스 바', en: 'Interactive Quiz Flow & Progress Bar' },
        description: {
          ko: '사용자의 몰입도를 높이는 직관적인 문답 전환과 진행률 표시를 제공합니다.',
          en: 'Provides engaging, intuitive question transitions with live progress bars to keep drop-off low.',
        },
        images: [
          image('/img/tech/joinus.png', '문답 인터랙션 화면', 'Question interaction interface'),
        ],
      },
      {
        title: { ko: '맞춤형 트랙 추천 및 카카오톡 결과 공유', en: 'Tailored Track Result & Kakao Sharing' },
        description: {
          ko: '응답 가중치 기반 트랙 매칭 결과 카드와 소셜 바이럴을 위한 카카오 공유 링크를 생성합니다.',
          en: 'Generates result cards based on weighted matching and provides one-click Kakao viral sharing.',
        },
        images: [
          image('/img/tech/joinus.png', '결과 카드 및 공유 화면', 'Result card and sharing screen'),
        ],
      },
    ],
    roleDetails: [
      {
        ko: '점수 계산 로직을 순수 함수로 분리하여 질문 추가/수정의 유지보수성 확보',
        en: 'Separated score calculation into pure functions for effortless quiz maintenance.',
      },
      {
        ko: '카카오 SDK 연동을 통한 동적 오픈그래프(OG) 이미지 생성 및 공유 흐름 구현',
        en: 'Integrated Kakao SDK for dynamic Open Graph (OG) image generation and sharing.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: '초기 질문 로직이 컴포넌트에 하드코딩되어 질문 가중치 수정 시 전체 화면 코드를 수정해야 했습니다.',
          en: 'Initial quiz logic was hardcoded in UI components, making weight tweaks cumbersome.',
        },
        solution: {
          ko: '질문과 선택지, 가중치 매핑을 JSON 스키마 데이터 구조로 분리하고 파서 엔진을 설계했습니다.',
          en: 'Decoupled questions, options, and weights into JSON schemas evaluated by a dedicated engine.',
        },
        result: {
          ko: '질문 추가 및 가중치 튜닝 작업을 코드 수정 없이 데이터 변경만으로 5분 내에 가능하도록 개선했습니다.',
          en: 'Enabled instant quiz adjustments in under 5 minutes purely via data updates.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: '지원자 성장', en: 'Applicant Growth' },
        value: { ko: '전년 대비 160%', en: '160% YoY' },
        description: {
          ko: '참여형 홍보를 통해 실제 지원 전환율 극대화',
          en: 'Maximized recruitment conversion through interactive discovery',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: '재미있는 사용자 인터랙션이 실제 비즈니스 목표(지원자 수 증가)로 직결되는 제품의 힘을 경험했습니다.',
        en: 'Experienced firsthand how engaging UX directly drives quantifiable business growth.',
      },
    ],
    limitations: [
      {
        ko: '결과 카드 다운로드 이미지 합성 기능이 브라우저별로 상이한 호환성을 보였습니다.',
        en: 'Canvas image synthesis for card downloads showed minor cross-browser variances.',
      },
    ],
    nextSteps: [
      {
        ko: '관리자용 실시간 문답 이탈률 분석 대시보드를 구축할 계획입니다.',
        en: 'Planning an analytics dashboard to track question drop-off rates in real time.',
      },
    ],
    links: [
      {
        label: { ko: '라이브 데모', en: 'Live Demo' },
        url: 'https://joinus-kit-likelion.netlify.app/',
      },
      {
        label: { ko: 'GitHub 저장소', en: 'GitHub Repository' },
        note: privateRepoNote,
      },
    ],
  },
  {
    id: 12,
    category: 'webFrontend',
    title: {
      ko: 'Babzip : 나만의 맛집 지도 아카이브',
      en: 'Babzip: Personal Restaurant Map Archive',
    },
    oneLiner: {
      ko: '광고성 리뷰 대신 개인의 취향과 드래그 앤 드롭 랭킹으로 관리하는 맛집 아카이브 웹/앱',
      en: 'A private restaurant map archive organized by personal tastes and drag-and-drop rankings.',
    },
    overview: {
      ko: '광고성 블로그 리뷰에 피로감을 느끼는 사용자를 위해 직접 가본 맛집만 지도에 기록하고 드래그 앤 드롭으로 나만의 TOP 랭킹을 매기는 개인화 웹 서비스입니다. React + Zustand + Kakao Map API + Kakao OAuth를 적용했습니다.',
      en: 'A personalized web service allowing foodies to archive verified dining spots on a map and prioritize top favorites via drag-and-drop ranking. Built with React, Zustand, Kakao Map API, and Kakao OAuth.',
    },
    startDate: new Date('2025-06-01'),
    endDate: new Date('2025-07-15'),
    affiliation: {
      ko: '2025 멋쟁이사자처럼 교내해커톤 팀 프로젝트',
      en: '2025 Likelion Campus Hackathon Team Project',
    },
    teamInfo: { ko: '팀 프로젝트 4인', en: 'Team Project (4 members)' },
    contribution: {
      ko: '기획, React 프론트엔드, Kakao OAuth 로그인, Zustand 전역 상태, 지도 인터랙션, CRUD를 100% 단독 개발했습니다.',
      en: '100% ownership of planning, React UI, Kakao OAuth, Zustand state, map integration, and CRUD.',
    },
    images: [
      image('/img/tech/babzip.png', 'Babzip 맛집 지도 화면', 'Babzip restaurant map view'),
    ],
    techChoices: [
      {
        name: 'Zustand & LocalStorage',
        reason: {
          ko: '지도 마커 상태와 사용자 랭킹 데이터를 가볍고 빠르게 영속화하기 위해 채택했습니다.',
          en: 'Adopted for fast, lightweight persistence of map markers and user ranking data.',
        },
      },
      {
        name: 'Kakao Map API & OAuth 2.0',
        reason: {
          ko: '국내 장소 검색의 정확성과 손쉬운 소셜 로그인 진입 장벽을 낮추기 위해 연동했습니다.',
          en: 'Integrated for accurate Korean venue searches and low-friction social login.',
        },
      },
    ],
    keyFeatures: [
      {
        title: { ko: '지도 기반 맛집 마커 아카이빙', en: 'Map-based Venue Archiving' },
        description: {
          ko: '원하는 장소를 검색하여 나만의 메모, 별점, 카테고리와 함께 지도 위에 핀으로 보관합니다.',
          en: 'Pin searched restaurants on the map with personal notes, ratings, and custom categories.',
        },
        images: [
          image('/img/tech/babzip.png', '맛집 핀 및 메모 화면', 'Restaurant pin and memo view'),
        ],
      },
      {
        title: { ko: '드래그 앤 드롭 개인 TOP 랭킹', en: 'Drag-and-Drop Personal Rankings' },
        description: {
          ko: '저장된 맛집들을 직관적으로 드래그하여 실시간으로 우선순위를 정렬하는 UI를 제공합니다.',
          en: 'Intuitive drag-and-drop interface for ordering personal top restaurant lists in real time.',
        },
        images: [
          image('/img/tech/babzip.png', '드래그 앤 드롭 랭킹 편집', 'Drag-and-drop ranking editor'),
        ],
      },
    ],
    roleDetails: [
      {
        ko: 'Kakao Map 오버레이 커스텀 및 모바일 친화적 바텀시트 UI 개발',
        en: 'Crafted custom Kakao Map overlays and mobile-first bottom sheet interaction.',
      },
      {
        ko: '드래그 앤 드롭 인터랙션 성능 최적화 및 상태 분리',
        en: 'Optimized drag-and-drop interaction performance with separated state slices.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: '지도 확대/축소 시 커스텀 오버레이의 위치가 밀리거나 중복 렌더링되는 현상이 있었습니다.',
          en: 'Custom map overlays misaligned or duplicated during rapid zooming and panning.',
        },
        solution: {
          ko: 'Kakao Map 커스텀 오버레이 수명 주기를 React 컴포넌트의 마운트/언마운트와 명확히 동기화하도록 훅을 설계했습니다.',
          en: 'Designed custom React hooks to synchronize overlay lifecycles strictly with component mounts.',
        },
        result: {
          ko: '모든 지도 조작에서 100% 안정적으로 제자리를 유지하는 오버레이를 구현했습니다.',
          en: 'Achieved rock-solid overlay alignment across all map manipulations.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: '핵심 기능', en: 'Core Features' },
        value: { ko: '지도 + 로그인 + CRUD + 랭킹', en: 'Map + Auth + CRUD + Ranking' },
        description: {
          ko: '완결성 있는 개인화 맛집 아카이브 서비스 구현',
          en: 'Built complete personalized dining archive experience',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: '개인화 아카이브 서비스는 기능의 복잡성보다 사용자가 직관적으로 기록하고 정리할 수 있는 UX가 핵심임을 배웠습니다.',
        en: 'Learned that private archive apps thrive on effortless recording UX rather than excessive feature bloat.',
      },
    ],
    limitations: [
      {
        ko: '친구 간 맛집 지도 공유 및 협업 편집 기능은 다음 버전 과제입니다.',
        en: 'Collaborative map sharing with friends remains for future versions.',
      },
    ],
    nextSteps: [
      {
        ko: '네이버/카카오 장소 리뷰 요약 AI 파이프라인을 추가할 예정입니다.',
        en: 'Planning an AI summary pipeline for aggregated venue reviews.',
      },
    ],
    links: [
      {
        label: { ko: 'GitHub 저장소', en: 'GitHub Repository' },
        note: privateRepoNote,
      },
    ],
  },
  {
    id: 13,
    category: 'webFrontend',
    title: {
      ko: '케이크공작소 : 해커톤 소셜 인터랙션 플랫폼',
      en: 'Cake Workshop: Hackathon Social Platform',
    },
    oneLiner: {
      ko: '취향과 감정을 케이크 메타포로 표현하고 공유하는 해커톤 소셜 인터랙션 웹 플랫폼',
      en: 'A hackathon social web platform expressing tastes and emotions through cake metaphors.',
    },
    overview: {
      ko: '짧은 해커톤 일정 동안 감정 기록과 취향 공유를 케이크 꾸미기라는 시각적 메타포로 풀어낸 프론트엔드 프로젝트입니다. React + Styled-Components + React Calendar 커스터마이징을 통해 완성도 높은 감성 인터랙션을 구현했습니다.',
      en: 'A frontend project delivered during a tight hackathon, expressing mood logging and personal tastes through interactive cake decorating metaphors using React, Styled-Components, and customized React Calendar.',
    },
    startDate: new Date('2025-01-20'),
    endDate: new Date('2025-02-15'),
    affiliation: {
      ko: '2025 멋쟁이사자처럼 운영진 해커톤',
      en: '2025 Likelion Core Team Hackathon',
    },
    teamInfo: { ko: '해커톤 팀 프로젝트 4인', en: '4-person hackathon team project' },
    contribution: {
      ko: '캘린더 UI 커스터마이징, 케이크 데코레이션 인터랙션, 모달 레이어 상태 관리, 협업 규칙 수립을 담당했습니다.',
      en: 'Handled calendar UI customization, cake decoration interactions, modal layer state, and Git workflow.',
    },
    images: [
      image('/img/tech/cake.png', '케이크공작소 메인 화면', 'Cake Workshop main interface'),
    ],
    techChoices: [
      {
        name: 'React + Styled-Components',
        reason: {
          ko: '동적인 데코레이션 스타일과 테마 변화를 컴포넌트 단위로 빠르게 실험하기 위해 채택했습니다.',
          en: 'Adopted to iterate rapidly on dynamic decoration styling and component theming.',
        },
      },
      {
        name: 'React Calendar Customization',
        reason: {
          ko: '날짜별 감정 케이크 조각을 한눈에 볼 수 있는 독창적인 캘린더 UX를 구축하기 위해 커스텀했습니다.',
          en: 'Customized to build a distinctive calendar UX displaying daily emotion cake slices at a glance.',
        },
      },
    ],
    keyFeatures: [
      {
        title: { ko: '시각적 케이크 데코레이션 인터랙션', en: 'Interactive Cake Decorating' },
        description: {
          ko: '원하는 토핑과 컬러를 선택해 나만의 감정 케이크를 완성하고 캡처하는 경험을 제공합니다.',
          en: 'Lets users pick toppings and colors to construct and capture their personal emotion cakes.',
        },
        images: [
          image('/img/tech/cake.png', '케이크 데코레이션 화면', 'Cake decorating interaction'),
        ],
      },
      {
        title: { ko: '감정 아카이브 캘린더', en: 'Emotion Archive Calendar' },
        description: {
          ko: '한 달 동안 모인 케이크 조각들을 캘린더 위에서 한눈에 회고할 수 있는 시각화 화면을 구현했습니다.',
          en: 'Visualizes daily cake slices on a monthly calendar for intuitive mood reflection.',
        },
        images: [
          image('/img/tech/cake.png', '캘린더 회고 화면', 'Calendar reflection screen'),
        ],
      },
    ],
    roleDetails: [
      {
        ko: '짧은 해커톤 환경에서 PR 템플릿과 브랜치 전략을 정립하여 팀 개발 생산성 극대화',
        en: 'Established PR templates and branching strategies to maximize team velocity under tight deadlines.',
      },
      {
        ko: '복합 모달 및 오버레이의 포커스 트랩과 레이어 순서 제어 로직 설계',
        en: 'Engineered focus trapping and layer hierarchy management for stacked modal overlays.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: '여러 겹의 모달과 툴팁이 겹치는 화면에서 닫기 이벤트가 꼬이며 포커스가 유실되는 문제가 있었습니다.',
          en: 'Layered modals and tooltips suffered from conflicting close events and lost focus.',
        },
        solution: {
          ko: '오버레이 우선순위 스택(Z-Index & Keydown Manager)을 중앙 집중화하여 ESC 및 외부 클릭을 순차 제어했습니다.',
          en: 'Centralized an overlay priority manager to handle ESC keys and outside clicks in strict sequence.',
        },
        result: {
          ko: '복잡한 데코레이션 모달에서도 완벽히 예측 가능한 UI 반응성을 확보했습니다.',
          en: 'Ensured 100% predictable UX across nested decoration dialogs.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: '해커톤 성과', en: 'Hackathon Result' },
        value: { ko: '제한 시간 내 완주', en: 'Delivered On-Time' },
        description: {
          ko: '짧은 일정 내에 완성도 높은 감성 인터랙션 웹 완성',
          en: 'Delivered polished interactive experience within strict time constraints',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: '강한 콘셉트의 프로젝트일수록 비주얼 실험과 기본 사용성 간의 균형이 중요하다는 점을 체감했습니다.',
        en: 'Learned that concept-heavy projects require a harmonious balance between visual flair and solid usability.',
      },
    ],
    limitations: [
      {
        ko: '친구 간 케이크 롤링페이퍼 작성 기능은 프로토타입 단계로 남아있습니다.',
        en: 'Friend rolling-paper feature remains in prototype stage.',
      },
    ],
    nextSteps: [
      {
        ko: '감정 분석 AI 모델을 연동하여 일기 텍스트 기반 케이크 자동 추천 기능을 구현할 계획입니다.',
        en: 'Planning an AI emotion analysis pipeline to suggest cake themes based on journal entries.',
      },
    ],
    links: [
      {
        label: { ko: 'GitHub 저장소', en: 'GitHub Repository' },
        note: privateRepoNote,
      },
    ],
  },
  {
    id: 14,
    category: 'research',
    title: {
      ko: 'Research & Awards : 학술 연구 및 수상 이력',
      en: 'Research & Awards: Academic Publications & Honors',
    },
    oneLiner: {
      ko: '2026 KIIT 금상, 2025 KIIT 은상, KCI 논문 게재 및 LG Aimers AI 수료',
      en: '2026 KIIT Gold Award, 2025 KIIT Silver Award, KCI publication, and LG Aimers AI certification.',
    },
    overview: {
      ko: '대형 언어모델(LLM) 정렬 및 비전/모바일 도메인에 걸친 학술 연구 성과와 대외 수상 내역입니다. 한국정보기술학회(KIIT) 2년 연속 우수논문상(금상/은상) 수상 및 KCI 등재 학술지 논문 게재 성과를 보유하고 있습니다.',
      en: 'A compilation of academic research achievements and honors spanning LLM alignment, vision, and mobile engineering, including consecutive KIIT Best Paper Awards (Gold/Silver) and a KCI journal publication.',
    },
    startDate: null,
    endDate: null,
    teamInfo: { ko: 'Academic Research & Honors', en: 'Academic Research & Honors' },
    contribution: {
      ko: '연구 가설 수립, 실험 설계, 모델 학습, 벤치마크 평가, 논문 집필 및 학술대회 구두 발표를 수행했습니다.',
      en: 'Owned hypothesis formulation, experimental design, model training, evaluation, writing, and oral presentation.',
    },
    images: [
      image('/img/tech/unsloth.png', '연구 및 수상 대표 이미지', 'Research and awards overview'),
    ],
    techChoices: [
      {
        name: 'KIIT Gold Award (2026)',
        reason: {
          ko: 'Instruction-Tuned 언어모델에서 DPO의 효과와 한계에 대한 실험적 분석 연구로 금상을 수상했습니다.',
          en: 'Won Gold Award for empirical research on DPO effectiveness in instruction-tuned language models.',
        },
      },
      {
        name: 'KIIT Silver Award (2025)',
        reason: {
          ko: '도메인 특화 데이터셋 구축 및 경량 LLM 파인튜닝 연구로 은상을 수상했습니다.',
          en: 'Won Silver Award for domain-specific dataset engineering and lightweight LLM fine-tuning.',
        },
      },
      {
        name: 'KCI Journal Publication',
        reason: {
          ko: '모바일 투명성 기부 플랫폼에 대한 사회적/기술적 연구 논문이 KCI 등재 학술지에 게재되었습니다.',
          en: 'Published research on mobile donation transparency in a KCI-indexed academic journal.',
        },
      },
    ],
    keyFeatures: [
      {
        title: { ko: '2026 한국정보기술학회 하계 학술대회 금상', en: '2026 KIIT Summer Conference Gold Award' },
        description: {
          ko: '대형 언어모델 DPO 정렬의 일반화 한계와 효과를 정량 분석하여 최고 학술 논문상을 수상했습니다.',
          en: 'Awarded highest honor for quantifying generalization boundaries of DPO alignment in LLMs.',
        },
        images: [
          image('/img/tech/unsloth.png', '2026 KIIT 금상 연구', '2026 KIIT Gold research view'),
        ],
      },
      {
        title: { ko: '2025 한국정보기술학회 추계 학술대회 은상', en: '2025 KIIT Fall Conference Silver Award' },
        description: {
          ko: '도메인 Q&A 모델 학습 및 평가 방법론을 제시하여 우수 논문상을 수상했습니다.',
          en: 'Recognized with Best Paper Award for domain-adapted Q&A model training methodologies.',
        },
        images: [
          image('/img/tech/unsloth.png', '2025 KIIT 은상 연구', '2025 KIIT Silver research view'),
        ],
      },
    ],
    roleDetails: [
      {
        ko: '한국정보기술학회 2회 연속 우수논문상 수상 및 구두 발표',
        en: 'Conducted oral presentations winning two consecutive Best Paper awards at KIIT.',
      },
      {
        ko: 'LG Aimers AI 전문가 교육 과정 수료',
        en: 'Completed LG Aimers AI intensive training program.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: '학술 연구 결과의 객관성을 입증하기 위해 단일 지표가 아닌 다각도 평가 체계가 필요했습니다.',
          en: 'Needed a multi-faceted evaluation framework to prove research objectivity beyond single benchmarks.',
        },
        solution: {
          ko: 'MMLU, KLUE 정량 벤치마크와 LLM-as-a-Judge 정성 평가를 결합한 통합 검증 프로토콜을 수립했습니다.',
          en: 'Established an integrated validation protocol pairing MMLU/KLUE benchmarks with LLM-as-a-Judge scoring.',
        },
        result: {
          ko: '심사위원들로부터 높은 학술적 신뢰도와 타당성을 인정받아 수상으로 이어졌습니다.',
          en: 'Earned high academic praise and awards for methodological rigor.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: '학술 수상', en: 'Awards' },
        value: { ko: 'KIIT 금상 / 은상', en: 'KIIT Gold / Silver' },
        description: {
          ko: '2년 연속 학술대회 우수논문상 수상',
          en: 'Consecutive Best Paper Awards',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: '이론적 연구를 실제 소프트웨어 공학 파이프라인으로 구현하고 검증하는 전 과정의 가치를 배웠습니다.',
        en: 'Learned the enduring value of taking theoretical research through rigorous software engineering validation.',
      },
    ],
    limitations: [
      {
        ko: '후속 연구로 다국어 및 멀티모달 정렬에 대한 추가 탐구가 요구됩니다.',
        en: 'Further research is required for multilingual and multimodal alignment.',
      },
    ],
    nextSteps: [
      {
        ko: '최신 Reasoning 모델(DeepSeek-R1, OpenAI o-series) 기반 정렬 기법을 후속 연구로 진행 중입니다.',
        en: 'Pursuing follow-up research on alignment techniques for modern reasoning models.',
      },
    ],
    links: [
      {
        label: { ko: '관련 자료', en: 'Reference Material' },
        note: noDocYetNote,
      },
    ],
  },
  {
    id: 15,
    category: 'ai',
    title: {
      ko: '저속노화 데이터셋 기반 LLM 파인튜닝',
      en: 'Slow-Aging Domain LLM Fine-Tuning',
    },
    oneLiner: {
      ko: '도메인 전문 지식 부족을 해결하기 위해 저속노화 문헌 데이터를 학습한 Q&A AI',
      en: 'A domain-specialized Q&A AI trained on slow-aging literature data.',
    },
    overview: {
      ko: '저속노화 관련 매거진 PDF 자료에서 지식을 추출하고 생성형 AI로 질문-응답 데이터를 증강해 Instruction/Input/Output JSONL 데이터셋을 구축한 뒤, Unsloth 4-bit(NF4) LoRA(max_seq_len 2048)로 한국어 Llama-3 모델(beomi/Llama-3-Open-Ko-8B)을 파인튜닝한 프로젝트입니다. 2025 한국정보기술학회(KIIT) 하계 학술대회에서 제1저자로 은상을 수상했습니다.',
      en: 'A domain-focused LLM fine-tuning project that extracted slow-aging magazine PDFs into an Instruction/Input/Output JSONL dataset and fine-tuned beomi/Llama-3-Open-Ko-8B using Unsloth 4-bit NF4 LoRA (max_seq_len 2048), winning the 2025 KIIT Summer Silver Prize (1st author).',
    },
    startDate: new Date('2025-03-01'),
    endDate: new Date('2025-05-15'),
    teamInfo: { ko: '개인 프로젝트', en: 'Personal Project' },
    contribution: {
      ko: '데이터 수집 및 정제, JSONL 데이터셋 구축, Unsloth 기반 파인튜닝 파이프라인 및 응답 평가 실험을 전담했습니다.',
      en: 'Led data collection/cleaning, JSONL construction, Unsloth fine-tuning pipeline, and evaluation experiments.',
    },
    images: [
      image('/img/tech/unsloth.png', 'LLM 파인튜닝 파이프라인', 'LLM Fine-tuning pipeline overview'),
      image('/img/tech/slowaging_dataset_flow.png', '데이터셋 구축 흐름', 'Dataset pipeline flow'),
      image('/img/tech/slowaging_response_comparison.png', '학습 전후 응답 비교', 'Pre- and post-fine-tuning comparison'),
    ],
    techChoices: [
      {
        name: 'Llama-3-Open-Ko-8B & Unsloth',
        reason: {
          ko: '한국어 대화체·비정형 질의 이해와 4-bit(NF4) 양자화 기반 제한된 GPU 메모리 환경에서의 빠른 학습 반복을 위해 선택했습니다.',
          en: 'Chosen for Korean colloquial understanding and fast 4-bit NF4 training iteration under limited GPU memory constraints.',
        },
      },
      {
        name: 'LoRA (Low-Rank Adaptation)',
        reason: {
          ko: '전체 모델 파라미터 재학습 대신 효율적으로 저속노화 전문 지식을 주입하기 위해 어댑터 방식을 적용했습니다.',
          en: 'Applied parameter-efficient fine-tuning to inject domain knowledge without retraining all weights.',
        },
      },
    ],
    keyFeatures: [
      {
        title: { ko: '도메인 특화 Q&A 데이터셋 정제 파이프라인', en: 'Domain Q&A Dataset Pipeline' },
        description: {
          ko: '비정형 의학 웹 문서와 PDF에서 노이즈를 제거하고 JSONL 지시-응답 쌍으로 정규화했습니다.',
          en: 'Filtered raw medical web articles and PDFs into normalized JSONL instruction-response pairs.',
        },
        images: [
          image('/img/tech/slowaging_dataset_flow.png', '데이터셋 구축 흐름', 'Dataset pipeline flow'),
        ],
      },
      {
        title: { ko: '경량 고효율 파인튜닝 및 답변 검증', en: 'Efficient Fine-Tuning & Evaluation' },
        description: {
          ko: 'Base 모델 대비 저속노화 전문 용어 이해도 및 권장 식단/운동 가이드라인 생성 정확도를 대폭 향상했습니다.',
          en: 'Significantly enhanced domain terminology accuracy and dietary/exercise guidance quality compared to base model.',
        },
        images: [
          image('/img/tech/slowaging_response_comparison.png', '학습 전후 응답 비교', 'Pre- and post-fine-tuning comparison'),
        ],
      },
    ],
    roleDetails: [
      {
        ko: '문서 원천별 텍스트 파싱 규칙을 수립하고 중복/이상치를 필터링하는 전처리 자동화',
        en: 'Automated document parsing and deduplication to maintain high dataset quality.',
      },
      {
        ko: 'Unsloth를 활용한 LoRA 어댑터 하이퍼파라미터 튜닝 및 학습 손실 모니터링',
        en: 'Tuned LoRA adapter hyperparameters in Unsloth while tracking training loss convergence.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: '원천 문서의 표(Table) 및 인용구 서식이 깨져 학습 시 환각(Hallucination)이 발생하는 문제가 있었습니다.',
          en: 'Broken table and citation formats from raw sources induced hallucinations during inference.',
        },
        solution: {
          ko: '표 데이터를 Markdown 정형 텍스트로 변환하는 파서를 작성하고 사실성 검증 필터를 파이프라인에 추가했습니다.',
          en: 'Implemented a parser converting tables into structured Markdown and added a fact-checking filtering stage.',
        },
        result: {
          ko: '논문에 보고된 5개 문항 사용자 평가에서 파인튜닝 모델이 평균 80.8%의 선호를 얻었습니다. 참가자 수와 원시 투표 데이터는 논문에 제시되지 않아 참고 지표로만 표기합니다.',
          en: 'The paper reports an average 80.8% preference for the fine-tuned model across five questions. Participant count and raw votes were not published, so this is presented as a reference metric only.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: '학술 수상', en: 'Award' },
        value: { ko: 'KIIT 은상 수상', en: 'KIIT Silver Award' },
        description: {
          ko: '한국정보기술학회 학술대회 우수 논문상 수상',
          en: 'Recognized for technical quality at KIIT conference',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: 'LLM 도메인 특화의 성공 여부는 모델 크기보다도 데이터 정제 수준과 프롬프트 구조화에 더 크게 좌우됨을 배웠습니다.',
        en: 'Learned that domain LLM adaptation hinges more on data hygiene and prompt structuring than raw model size.',
      },
    ],
    limitations: [
      {
        ko: '최신 논문 반영을 위한 실시간 웹 검색(RAG) 연동이 추가로 필요합니다.',
        en: 'RAG integration is needed for real-time retrieval of latest research updates.',
      },
    ],
    nextSteps: [
      {
        ko: 'RAG와 파인튜닝 모델을 결합한 하이브리드 지식 어시스턴트로 확장할 계획입니다.',
        en: 'Planning to extend into a hybrid RAG + fine-tuned knowledge assistant.',
      },
    ],
    links: [
      {
        label: { ko: 'GitHub 저장소', en: 'GitHub Repository' },
        note: privateRepoNote,
      },
    ],
  },
  {
    id: 16,
    category: 'app',
    title: {
      ko: '예상 (Yesang) : 경조사 금전 기록 및 일정 관리 모바일 장부 앱',
      en: 'Yesang: Family Event Expense & Schedule Management Mobile App',
    },
    oneLiner: {
      ko: '경조사 금전 기록을 사람, 일정, 거래 내역 기준으로 체계화한 React Native 기반 개인 장부 앱',
      en: 'A React Native mobile ledger app organizing wedding/funeral gift expenses by person, event schedule, and transactions.',
    },
    overview: {
      ko: '예상(Yesang)은 축의금, 부의금 등 경조사에서 주고받은 금액을 사람과 이벤트 단위로 기록하고 관리하는 모바일 앱입니다. 사용자는 소셜 로그인 또는 게스트 모드로 앱을 시작할 수 있으며, 사람별 거래 내역, 이벤트 일정 캘린더, 연간 금액 흐름을 한눈에 확인할 수 있습니다. 특히 서버 API와 로컬 SecureStore 저장소를 동일한 도메인 인터페이스로 추상화하여 로그인 여부와 무관하게 동일한 UX를 제공하도록 아키텍처를 설계했습니다.',
      en: 'Yesang is a mobile expense management application for tracking monetary gifts (weddings, funerals, etc.) organized by person and event. Users can operate in either social login or guest mode, inspecting per-person transaction histories, event calendars, and annual cash flow metrics. It abstracts both server REST APIs and local SecureStore caching behind a unified domain layer, ensuring identical UI behavior across auth states.',
    },
    startDate: new Date('2025-11-01'),
    endDate: new Date('2026-02-15'),
    teamInfo: { ko: '개인 모바일 프로젝트 (100%)', en: 'Solo Mobile Project (100%)' },
    contribution: {
      ko: 'React Native & Expo Router 기반 프론트엔드 전체 아키텍처 설계, Zustand + SecureStore 게스트 모드 영속화, TanStack Query 서버 상태 동기화, Axios 인터셉터 토큰 갱신 파이프라인, Zod 폼 유효성 검증 및 AdMob 광고 연동을 전담했습니다.',
      en: 'Architected the React Native & Expo Router codebase, implemented Zustand + SecureStore guest persistence, TanStack Query caching, Axios interceptor token refresh, Zod form validations, and AdMob monetization.',
    },
    images: [
      image('/img/tech/yesang_main.png', '예상(Yesang) 홈 및 캘린더 화면', 'Yesang Home and Event Calendar screen'),
      image('/img/tech/yesang_person_detail.png', '사람 상세 및 금액 내역', 'Person detail and transaction log'),
      image('/img/tech/yesang_calendar.png', '캘린더 일정 관리 화면', 'Calendar event management screen'),
      image('/img/tech/yesang_dashboard.png', '홈 대시보드 요약', 'Home dashboard summary'),
    ],
    techChoices: [
      {
        name: 'React Native & Expo Router',
        reason: {
          ko: '파일 기반 라우팅과 일관된 모바일 네비게이션, 크로스플랫폼(iOS/Android) 네이티브 빌드 안정성을 확보하기 위해 채택했습니다.',
          en: 'Adopted for file-based routing, cohesive mobile navigation, and reliable cross-platform builds with EAS.',
        },
      },
      {
        name: 'Zustand & Expo SecureStore',
        reason: {
          ko: '가볍고 직관적인 전역 상태 관리와 민감한 토큰 및 게스트 모드 장부 데이터를 디바이스 보안 저장소에 안전하게 영속화하기 위해 사용했습니다.',
          en: 'Used for lightweight global state and securely persisting auth tokens and guest ledger data to device storage.',
        },
      },
      {
        name: 'TanStack React Query',
        reason: {
          ko: '서버 상태 캐싱과 화면 focus 시 자동 query invalidation을 적용하여 화면 간 데이터 불일치를 원천 차단하기 위해 도입했습니다.',
          en: 'Introduced for server state caching and automatic query invalidation upon screen focus, preventing stale state.',
        },
      },
      {
        name: 'React Hook Form & Zod',
        reason: {
          ko: '낸 금액과 받은 금액 동시 입력 방지 등 복합적인 경조사 거래 비즈니스 규칙을 스키마 레벨에서 선언적으로 검증하기 위해 채택했습니다.',
          en: 'Chosen for declarative schema validation of multi-step business rules, such as mutual exclusion of sent/received amounts.',
        },
      },
      {
        name: 'Google AdMob',
        reason: {
          ko: '배너 광고 및 일일 팝업 광고 숨김 처리 등 앱의 지속 가능한 수익화 모델을 구축하기 위해 연동했습니다.',
          en: 'Integrated banner and daily-dismissable popup ads to establish a sustainable monetization model.',
        },
      },
    ],
    keyFeatures: [
      {
        title: { ko: '소셜 로그인 및 무결점 게스트 모드', en: 'Social Auth & Unified Guest Mode' },
        description: {
          ko: 'Kakao, Google, Apple 소셜 로그인과 회원가입 없는 게스트 모드를 모두 지원하며, 동일한 화면에서 세션에 따라 로컬 SecureStore와 서버 API가 자동 전환됩니다.',
          en: 'Supports Kakao, Google, Apple OAuth and guest mode, automatically routing calls between local SecureStore and backend APIs.',
        },
        images: [
          image('/img/tech/yesang_main.png', '인증 및 메인 화면', 'Auth and Main screen'),
        ],
      },
      {
        title: { ko: '사람별 경조사 관계 & 누적 차액 분석', en: 'Person-based Relationship & Ledger' },
        description: {
          ko: '인물별 경조사 관계 태그, 메모를 관리하고 총 받은 금액, 낸 금액, 차액을 즉시 계산하여 인간관계별 수지 균형을 시각화합니다.',
          en: 'Manages relationship tags, notes, and automatically computes total given, received, and net balance per contact.',
        },
        images: [
          image('/img/tech/yesang_person_detail.png', '사람 상세 및 금액 내역', 'Person detail and transaction log'),
        ],
      },
      {
        title: { ko: '이벤트 캘린더 기반 일정 & 거래 내역 관리', en: 'Event Calendar & Transaction Management' },
        description: {
          ko: 'React Native Calendars를 활용해 일정이 있는 날짜를 마킹하고, 날짜 선택 시 바텀시트/모달로 장소, 인물, 금액을 빠르게 등록 및 수정할 수 있습니다.',
          en: 'Marks scheduled events on interactive calendars with bottom sheet/modal flows for swift creation and edits.',
        },
        images: [
          image('/img/tech/yesang_calendar.png', '캘린더 일정 관리 화면', 'Calendar event management screen'),
        ],
      },
      {
        title: { ko: '홈 대시보드 요약 및 다크 모드', en: 'Home Dashboard Summary & Dark Mode' },
        description: {
          ko: '올해 총 지출/수입 요약, 다가오는 경조사 일정, 최근 거래 내역을 홈 화면에서 한눈에 제공하며 시스템 다크 모드를 완벽 지원합니다.',
          en: 'Provides yearly summary statistics, upcoming events, recent logs on home dashboard, with complete dark mode support.',
        },
        images: [
          image('/img/tech/yesang_dashboard.png', '홈 대시보드 요약', 'Home dashboard summary'),
        ],
      },
    ],
    roleDetails: [
      {
        ko: 'React Native, Expo Router, TypeScript 기반 경조사 금전 기록 모바일 앱 아키텍처 100% 단독 설계 및 개발',
        en: 'Solely architected and developed the React Native / Expo Router mobile app in TypeScript.',
      },
      {
        ko: '서버 API와 로컬 SecureStore 저장소를 동일한 도메인 계층(domains.people, events, transactions)으로 추상화',
        en: 'Abstracted backend REST APIs and local SecureStore persistence behind a unified domain repository pattern.',
      },
      {
        ko: 'Axios 인터셉터를 활용한 Access Token 자동 주입, 401 응답 시 Refresh Token 재발급 및 원 요청 재시도 파이프라인 구축',
        en: 'Built Axios interceptors for automatic JWT injection and seamless refresh token rotation upon 401 responses.',
      },
      {
        ko: 'TanStack React Query를 활용한 화면 Focus 시 쿼리 Invalidation 및 CRUD 후 연관 상태 자동 갱신',
        en: 'Structured TanStack Query caching and focus-triggered invalidation strategies to ensure data consistency.',
      },
      {
        ko: 'React Hook Form과 Zod를 결합한 스키마 기반 폼 유효성 검증 및 비즈니스 규칙 처리',
        en: 'Engineered form validations and mutual-exclusion business logic using React Hook Form and Zod schemas.',
      },
      {
        ko: 'Gorhom Bottom Sheet, React Native Calendars, React Native Modal을 결합한 모바일 최적화 인터랙션 구현',
        en: 'Delivered mobile-optimized UX with Bottom Sheets, interactive calendars, and modal dialogs.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: '로그인 사용자와 비로그인(게스트) 사용자가 동일한 화면을 사용해야 하는데, 컴포넌트 내부에서 if(isGuest) 분기 처리가 늘어나 코드가 비대해지는 문제가 있었습니다.',
          en: 'Components became cluttered with redundant if(isGuest) conditionals when supporting both authenticated and guest users on the same screens.',
        },
        solution: {
          ko: '도메인 서비스 계층(domains.people, events, transactions, stats)을 생성하고, 세션 상태에 따라 서버 REST API 또는 로컬 SecureStore 모듈을 동적으로 위임하는 팩토리/리포지토리 패턴으로 추상화했습니다.',
          en: 'Constructed a domain service layer using repository abstraction, dynamically delegating calls to either server APIs or SecureStore based on session type.',
        },
        result: {
          ko: '모든 화면 컴포넌트가 세션 종류와 무관하게 일관된 인터페이스를 호출할 수 있게 되어 코드 중복을 제거하고 높은 유지보수성을 확보했습니다.',
          en: 'Eliminated UI-level conditionals and secured clean, decoupled screen logic with 100% feature parity across both modes.',
        },
      },
      {
        problem: {
          ko: '앱 구동 시 비동기 저장소(SecureStore)에서 인증 토큰과 UI 설정을 불러오는 과정에서 잘못된 라우팅 리다이렉션 및 깜빡임(Flickering)이 발생했습니다.',
          en: 'Asynchronous hydration of tokens and UI prefs from SecureStore caused race conditions, flickering, and incorrect route redirects on startup.',
        },
        solution: {
          ko: 'Zustand의 auth hydrate와 ui hydrate 프로미스가 완전히 완료될 때까지 Expo Splash Screen을 유지하고, hydration 완료 후 온보딩/메인 탭으로 단 한 번 라우팅되도록 초기화 흐름을 동기화했습니다.',
          en: 'Synchronized initialization by holding the Expo Splash Screen until auth/ui hydration finished, then executing deterministic route transitions.',
        },
        result: {
          ko: '앱 최초 진입 및 재실행 시 플리커링 없는 매끄럽고 안정적인 진입 사용자 경험을 완성했습니다.',
          en: 'Achieved a seamless, flicker-free cold start experience with guaranteed session integrity.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: '아키텍처 완성도', en: 'Architecture' },
        value: { ko: '100% 공통 도메인 API', en: '100% Unified Domain' },
        description: {
          ko: '로그인 및 게스트 모드 완벽 분리 및 공통 UX 제공',
          en: 'Zero conditional branching in UI components',
        },
      },
      {
        label: { ko: '상태 정합성', en: 'Data Consistency' },
        value: { ko: 'Zero Stale State', en: 'Zero Stale State' },
        description: {
          ko: 'React Query 화면 Focus 및 Mutation 자동 Invalidation',
          en: 'Deterministic cache invalidation on screen focus',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: '모바일 앱에서 오프라인/게스트 경험을 설계할 때 도메인 인터페이스를 조기에 추상화해두는 것이 전체 코드 복잡도를 획기적으로 낮춘다는 점을 체감했습니다.',
        en: 'Learned that abstracting offline/guest domain interfaces early drastically reduces overall codebase complexity.',
      },
      {
        ko: '인증 토큰 갱신과 스플래시 하이드레이션 같은 초기화 생명주기 제어가 실제 상용 모바일 앱의 완성도를 결정짓는 핵심 요소임을 배웠습니다.',
        en: 'Realized that lifecycle management like splash hydration and seamless token rotation defines true production app quality.',
      },
    ],
    limitations: [
      {
        ko: '대량 거래 내역 엑셀 내보내기/가져오기 및 이미지 영수증 OCR 기능이 추가로 개발될 필요가 있습니다.',
        en: 'Excel export/import and receipt OCR recognition are pending future releases.',
      },
    ],
    nextSteps: [
      {
        ko: 'Google Play 및 App Store 정식 출시 이후 사용자 피드백 기반으로 백업·내보내기 기능을 점진적으로 확장할 계획입니다.',
        en: 'Following live release on Google Play and the App Store, planning incremental export and backup improvements based on user feedback.',
      },
    ],
    links: [
      {
        label: { ko: 'Google Play 스토어 (Android)', en: 'Google Play Store (Android)' },
        url: 'https://play.google.com/store/apps/details?id=com.minwoo1119.yesang',
      },
      {
        label: { ko: 'App Store (iOS)', en: 'App Store (iOS)' },
        url: 'https://apps.apple.com/us/app/%EC%98%88%EC%83%81/id6768654211',
      },
    ],
  },
  {
    id: 17,
    category: 'app',
    title: {
      ko: 'SaSang (사상) : 사진으로 기록하는 개인 여행 지도 모바일 앱',
      en: 'SaSang: Personalized Photo Travel Map Mobile App',
    },
    oneLiner: {
      ko: '방문한 행정구역과 국가를 실제 벡터 경계에 맞춘 여행 사진으로 채워가는 React Native 기반 인터랙티브 여행 지도 앱',
      en: 'An interactive React Native travel map app filling visited regional and national vector boundaries with travel photos.',
    },
    overview: {
      ko: 'SaSang(사상)은 방문한 국내 행정구역(161개 지역)과 해외 국가(175개 국가)를 여행 사진으로 채우며 기록하는 모바일 여행 지도 서비스입니다. 기존 지도 SDK의 단순 마커 방식 대신 GIS 행정경계 벡터 데이터를 직접 가공·렌더링하여, 사용자의 사진이 각 지역의 실제 지리적 경계 형태로 표시되는 인터랙티브 Photo-first 지도를 구현했습니다. React Native, Turborepo, react-native-svg, Reanimated 기반으로 설계되었습니다.',
      en: 'SaSang is an interactive mobile travel mapping service where users fill visited domestic districts (161 regions in Korea) and international countries (175 nations) with their own travel photography. Instead of conventional map pins, it pre-processes GIS boundary vector data to clip user photos directly into exact regional borders, delivering a visual photo-first travel diary built with React Native, Turborepo, react-native-svg, and Reanimated.',
    },
    startDate: new Date('2025-12-01'),
    endDate: new Date('2026-02-28'),
    teamInfo: { ko: '개인 모바일 프로젝트 (100%)', en: 'Solo Mobile Project (100%)' },
    contribution: {
      ko: 'GIS 데이터 전처리 파이프라인(GeoJSON → SVG Path JSON) 구축, SVG ClipPath 기반 커스텀 포토 렌더러 구현, 60fps Pinch-to-Zoom & Pan 제스처 개발, Local-first 파일 영속화 및 Turborepo 모노레포 아키텍처 설계를 전담했습니다.',
      en: 'Engineered the GIS data pre-processing pipeline (GeoJSON -> SVG Path JSON), custom SVG ClipPath photo renderer, 60fps pinch-and-pan gesture animations, local-first image persistence, and the Turborepo monorepo architecture.',
    },
    images: [],
    techChoices: [
      {
        name: 'React Native & Expo',
        reason: {
          ko: '크로스플랫폼 네이티브 성능과 일관된 파일 시스템/이미지 피커 환경을 구축하기 위해 선택했습니다.',
          en: 'Chosen for high-performance cross-platform capabilities and cohesive FileSystem/ImagePicker APIs.',
        },
      },
      {
        name: 'react-native-svg (ClipPath & Path)',
        reason: {
          ko: '복잡한 GIS 다각형(MultiPolygon) 경계 내부로 이미지를 정밀하게 클리핑하여 렌더링하기 위해 채택했습니다.',
          en: 'Adopted to precisely clip and render user photos within complex GIS MultiPolygon boundary paths.',
        },
      },
      {
        name: 'react-native-reanimated & Gesture Handler',
        reason: {
          ko: '자바스크립트 스레드 병목 없이 UI 스레드에서 60fps 핀치 줌 및 드래그 팬 인터랙션을 제공하기 위해 도입했습니다.',
          en: 'Introduced for silky 60fps pinch-to-zoom and pan gestures running directly on the native UI thread.',
        },
      },
      {
        name: 'Zustand & Expo FileSystem',
        reason: {
          ko: '네트워크 연결 없이도 로컬 앱 샌드박스에 사진을 안전하게 보관하고 빠른 반응 속도를 보장하는 Local-first 아키텍처를 위해 사용했습니다.',
          en: 'Used for a robust local-first architecture safely storing images in the app sandbox with instant UI response.',
        },
      },
      {
        name: 'Turborepo & pnpm Workspace',
        reason: {
          ko: '모바일 앱, 백엔드 API, 공통 TypeScript 타입, GIS 데이터 빌드 스크립트를 단일 저장소에서 효율적으로 공유·확장하기 위해 구성했습니다.',
          en: 'Configured to seamlessly share TypeScript schemas, GIS pipelines, and Next.js backend APIs in a monorepo.',
        },
      },
    ],
    keyFeatures: [
      {
        title: { ko: 'GIS 기반 Custom Vector Map 파이프라인', en: 'GIS-driven Custom Vector Map Pipeline' },
        description: {
          ko: '한국 161개 행정구역 및 전 세계 175개 국가의 Polygon/MultiPolygon 데이터를 SVG Path 경량 JSON 에셋으로 사전 가공하여 모바일 런타임 파싱 부하를 없앴습니다.',
          en: 'Pre-processed GIS Polygon datasets for 161 Korean districts and 175 global nations into lightweight SVG Path assets, eliminating runtime parsing overhead.',
        },
        images: [],
      },
      {
        title: { ko: 'SVG ClipPath 기반 여행 사진 마스킹 렌더러', en: 'SVG ClipPath Photo Masking Renderer' },
        description: {
          ko: '선택한 사진을 각 행정구역의 실제 기하학적 형태에 맞추어 클리핑 마스킹하여, 사진 자체가 지도를 이루는 직관적인 시각적 기록을 구현했습니다.',
          en: 'Renders travel photos dynamically masked to exact geographic borders using SVG ClipPath for a photo-first journey diary.',
        },
        images: [],
      },
      {
        title: { ko: '부드러운 지도 줌 & 팬 제스처 인터랙션', en: 'Smooth Pinch-to-Zoom & Pan Gestures' },
        description: {
          ko: 'Pinch-to-zoom 및 Pan 제스처를 결합하고, 줌 배율과 이동 한계선을 뷰포트 상태에 맞춰 실시간 보정하여 안정적인 탐색 경험을 제공합니다.',
          en: 'Provides smooth 60fps pinch-zoom and pan navigation with boundary clamping and viewport translation adjustments.',
        },
        images: [],
      },
      {
        title: { ko: 'Local-first 사진 아카이빙 & 지역 검색', en: 'Local-first Photo Archiving & Search' },
        description: {
          ko: '국내/해외 지역 검색, 사진 등록·교체·삭제, Expo FileSystem 영속화를 지원하며 오프라인 환경에서도 모든 기능을 독립적으로 사용 가능합니다.',
          en: 'Supports region search, photo upload/replace/delete, and offline-first storage via Expo FileSystem and Zustand persist.',
        },
        images: [],
      },
    ],
    roleDetails: [
      {
        ko: '대용량 SHP / GeoJSON 데이터를 모바일 최적화 SVG Path JSON으로 변환하는 Node.js 데이터 파이프라인 구축',
        en: 'Built Node.js data pipeline converting heavy GIS SHP/GeoJSON into mobile-optimized SVG Path JSON assets.',
      },
      {
        ko: 'react-native-svg의 ClipPath를 활용해 지리적 경계 내부에 이미지를 마스킹하는 Custom Photo Renderer 구현',
        en: 'Implemented custom photo renderer masking images inside geographic boundaries with react-native-svg ClipPath.',
      },
      {
        ko: 'react-native-reanimated와 Gesture Handler를 활용한 60fps 핀치 줌, 드래그 팬 및 뷰포트 바운더리 클램핑 개발',
        en: 'Engineered 60fps pinch-zoom, pan gestures, and viewport boundary clamping using Reanimated and Gesture Handler.',
      },
      {
        ko: 'Expo FileSystem 샌드박스 복사 및 Zustand persist를 결합한 Local-first 오프라인 사진 아카이브 구조 설계',
        en: 'Architected local-first offline storage combining Expo FileSystem sandbox persistence and Zustand.',
      },
      {
        ko: 'React Native 앱, Next.js 백엔드, 공통 타입 패키지를 공유하는 Turborepo 모노레포 및 Prisma 스키마 설계',
        en: 'Structured Turborepo monorepo with shared TypeScript packages and Prisma schemas for scalable cloud sync.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: '대용량 GIS GeoJSON(수십 MB)을 모바일 런타임에서 직접 파싱하고 렌더링할 때 심각한 메모리 스파이크와 프레임 드랍이 발생했습니다.',
          en: 'Direct runtime parsing of heavy GIS GeoJSON files (tens of MBs) caused severe memory spikes and UI thread frame drops.',
        },
        solution: {
          ko: '빌드 타임 데이터 파이프라인을 구축하여 지리 좌표를 화면 좌표계 SVG Path 문자열로 사전 단순화(Douglas-Peucker 알고리즘) 및 경량 JSON 에셋으로 컴파일했습니다.',
          en: 'Created a build-time pipeline simplifying geometries (Douglas-Peucker) into lightweight SVG Path JSON assets.',
        },
        result: {
          ko: '지도 에셋 용량을 90% 이상 압축하고, 초기 렌더링 시간을 수 초에서 100ms 이내로 단축하여 즉각적인 로딩을 달성했습니다.',
          en: 'Compressed asset size by over 90% and reduced initial render latency from seconds to under 100ms.',
        },
      },
      {
        problem: {
          ko: '여러 복합 다각형(MultiPolygon)으로 구성된 섬 지역(예: 신안군, 다도해 등)에 단일 이미지를 클리핑할 때 렌더링 깨짐 현상이 있었습니다.',
          en: 'MultiPolygon island regions broke single-image clipping due to non-contiguous SVG Path definitions.',
        },
        solution: {
          ko: 'MultiPolygon의 복수 path를 단일 <ClipPath> 내 <G> 그룹으로 결합하고, 지역 전체의 바운딩 박스를 계산하여 이미지 종횡비(Aspect Ratio)를 자동 보정하는 정규화 로직을 구현했습니다.',
          en: 'Unified multi-paths under a grouped <ClipPath> and implemented bounding-box normalization for automated aspect-ratio fitting.',
        },
        result: {
          ko: '복잡한 도서 지역 및 해외 분절 영토에서도 왜곡 없이 완벽하게 사진이 채워지는 렌더링 품질을 완성했습니다.',
          en: 'Achieved flawless, distortion-free photo rendering across complex archipelagoes and fragmented territories.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: '지원 지역', en: 'Regions Covered' },
        value: { ko: '한국 161개 + 세계 175개국', en: '161 KR + 175 Nations' },
        description: {
          ko: '국내 행정구역 및 전 세계 국가 벡터 경계 완벽 매핑',
          en: 'Deterministic geometry generation and validation',
        },
      },
      {
        label: { ko: '렌더링 최적화', en: 'Performance' },
        value: { ko: '60 FPS / -90% 데이터 경량화', en: '60 FPS / -90% Payload' },
        description: {
          ko: '사전 전처리 파이프라인 및 UI 스레드 제스처 가속',
          en: 'Pre-computed SVG assets & native thread gestures',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: '복잡한 지리/그래픽 연산은 모바일 런타임에 맡기기보다 빌드 타임 파이프라인으로 전처리하는 것이 모바일 성능의 핵심임을 배웠습니다.',
        en: 'Learned that shifting heavy geometric computations to build-time pipelines is paramount for mobile performance.',
      },
      {
        ko: '기존 지도 SDK의 한계를 넘어 SVG 기반 맞춤형 렌더러를 구축함으로써 완전히 차별화된 사용자 경험(Photo-first UX)을 창출할 수 있음을 입증했습니다.',
        en: 'Proved that developing custom SVG renderers beyond standard map SDKs unlocks truly differentiated photo-first UX.',
      },
    ],
    limitations: [
      {
        ko: '사용자 간 여행 지도 SNS 공유 및 클라우드 실시간 동기화 기능이 추가 개발 진행 중입니다.',
        en: 'Social map sharing and real-time cloud sync are actively being developed for future release.',
      },
    ],
    nextSteps: [
      {
        ko: 'Next.js 백엔드 API 및 S3/Cloudflare R2 스토리지와 연동하여 여행 지도 웹 뷰어 및 소셜 피드로 확장할 계획입니다.',
        en: 'Planning cloud sync with Next.js APIs and S3/R2 storage for web map viewers and social feeds.',
      },
    ],
    links: [
      {
        label: { ko: 'Google Play 스토어 (Android)', en: 'Google Play Store (Android)' },
        url: 'https://play.google.com/store/apps/details?id=com.sasang.app',
      },
      {
        label: { ko: 'App Store (iOS)', en: 'App Store (iOS)' },
        url: 'https://apps.apple.com/us/app/%EC%82%AC%EC%83%81/id6806609419',
      },
    ],
  },
  {
    id: 18,
    category: 'fullstack',
    title: {
      ko: 'Offline RAG Platform for Document Question Answering',
      en: 'Offline RAG Platform for Document Question Answering',
    },
    oneLiner: {
      ko: '외부 데이터 유출 제로(Zero Data Egress)를 지향하는 통합 .NET 10/WPF + FastAPI 로컬 RAG AI 리서치 워크스페이스 (dograc v0.3.3)',
      en: 'A Zero Data Egress local AI research workspace (dograc v0.3.3) uniting a native .NET 10/WPF desktop app, async FastAPI backend, local Ollama/bge-m3 RAG, and Velopack auto-updates.',
    },
    overview: {
      ko: '사내 규정, 계약서, 특허 명세서, 기술 문서를 외부 클라우드 API로 전송하지 않고 로컬 환경에서 탐색·질의응답·검증하는 통합 WPF 데스크톱 RAG 플랫폼(dograc)입니다. 초기 Python Tkinter 런처와 Next.js 웹 UI를 v0.2.0~v0.3.3에서 단일 네이티브 Windows .NET 10/WPF 애플리케이션(apps/desktop)으로 통합했으며, FastAPI 비동기 백엔드, Docker(PostgreSQL 16·Qdrant·MinIO) 및 SQLite/로컬 폴백, 인라인 인용·Evidence 감사·WebView2 PDF 원문 미리보기, Velopack 원클릭 자동 업데이트까지 완결했습니다.',
      en: 'A local-first AI research workspace (dograc) for indexing, querying, and auditing sensitive documents without external cloud APIs. Unified the initial Python Tkinter launcher and Next.js web UI into a single native Windows .NET 10/WPF desktop application (v0.2.0–v0.3.3) backed by async FastAPI, Docker (PostgreSQL 16, Qdrant, MinIO) with SQLite/local fallback, inline citations with Evidence/WebView2 PDF preview, and Velopack one-click auto-updates.',
    },
    problemStatement: {
      ko: '사내 기밀 문서를 상용 클라우드 LLM에 업로드하면 데이터 유출 위험과 종량제 비용이 발생합니다. 기존 셀프호스팅 RAG 스택은 Docker·DB·백엔드·프론트엔드를 개별 실행해야 해 진입 장벽이 높고, 로컬 서비스 소유권 충돌(이미 실행 중인 서비스 종료 위험)이나 인용 근거 검증·PDF 원문 대조 UX가 부족했습니다.',
      en: 'Uploading confidential documents to cloud LLM APIs introduces data-leakage risk and recurring API costs. Meanwhile, self-hosted RAG stacks require manual Docker/DB/server orchestration, risk clobbering already-running local services on exit, and often lack transparent evidence auditing and PDF page verification.',
    },
    constraints: [
      {
        type: { ko: 'Zero Data Egress (100% 로컬 구동)', en: 'Zero Data Egress (100% Local)' },
        description: {
          ko: '외부 클라우드 API 호출 없이 로컬 Ollama(Qwen2.5 등) 및 온디바이스 BAAI/bge-m3 임베딩만으로 폐쇄망 자립 구동',
          en: 'Operates offline with zero external API calls using local Ollama models (e.g., qwen2.5:7b) and on-device BAAI/bge-m3 embeddings.',
        },
      },
      {
        type: { ko: '이중 인가 및 데이터 격리', en: 'Dual Authorization & Isolation' },
        description: {
          ko: 'Qdrant 벡터 검색 결과를 PostgreSQL 워크스페이스 소유권 및 문서 ready 상태와 관계형 조인으로 재검증',
          en: 'Re-validates Qdrant vector search hits against PostgreSQL workspace ownership and ready-document state via relational joins.',
        },
      },
      {
        type: { ko: '서비스 소유권 구분 및 폴백', en: 'Service Ownership & Storage Fallback' },
        description: {
          ko: 'External(외부 실행)과 Managed(앱 관리) 서비스를 구분해 종료 시 안전하게 정리하고, Docker 미가동 시 SQLite·로컬 스토리지 폴백 지원',
          en: 'Distinguishes External vs. Managed services for safe teardown, and falls back to SQLite/local storage when Docker is unavailable.',
        },
      },
      {
        type: { ko: '근거 없는 추측 차단', en: 'Refusal on Unbacked Queries' },
        description: {
          ko: '문서 문맥에 근거가 없는 질문에는 추측하지 않고 답변 불가를 명시하며, 모든 답변에 페이지 인용과 Trace 근거를 연결',
          en: 'Explicitly refuses questions unsupported by indexed documents while attaching page-level citations and full retrieval traces.',
        },
      },
    ],
    architectureSteps: [
      {
        step: '01',
        title: { ko: 'Unified WPF Desktop Shell (.NET 10 / 3-Layer)', en: 'Unified WPF Desktop Shell (.NET 10 / 3-Layer)' },
        description: {
          ko: 'Dograc.Core·Dograc.Infrastructure·Dograc.App 3계층 구조, 6개 페이지(Chat·Documents·Workspaces·Models·System·Settings), KDS Light/Dark/System 테마 및 WebView2 PDF 미리보기',
          en: 'Clean 3-layer WPF architecture (Core, Infrastructure, App) with 6 pages, KDS Light/Dark/System themes, and inline WebView2 PDF preview.',
        },
      },
      {
        step: '02',
        title: { ko: 'StartupOrchestrator & LocalServiceManager', en: 'StartupOrchestrator & LocalServiceManager' },
        description: {
          ko: '앱 실행 즉시 Main Shell 진입 후 백그라운드에서 Docker·Ollama·FastAPI 비동기 점검·자동 기동, External/Managed 소유권 구분 및 진단 로그·진단 보고서 제공',
          en: 'Opens Main Shell immediately while asynchronously probing/starting Docker, Ollama, and FastAPI with External/Managed ownership tracking and diagnostics.',
        },
      },
      {
        step: '03',
        title: { ko: 'FastAPI Async RAG & Hybrid Storage', en: 'FastAPI Async RAG & Hybrid Storage' },
        description: {
          ko: 'PyMuPDF 파싱, 단락 경계 청킹(800자/120자 오버랩), bge-m3 1024차원 Qdrant 검색 + PostgreSQL 이중 인가 및 Docker/SQLite 자동 폴백',
          en: 'PyMuPDF ingestion, paragraph-preserving chunking (800/120), 1024-dim bge-m3 Qdrant search with PostgreSQL dual auth and SQLite local fallback.',
        },
      },
      {
        step: '04',
        title: { ko: 'Evidence Audit & Velopack Auto-Update', en: 'Evidence Audit & Velopack Auto-Update' },
        description: {
          ko: '클릭 가능한 인라인 인용 배지([파일명, p.N]) → Evidence(유사도·지연·청크·프롬프트)·PDF Preview 연동 및 GitHub Releases 기반 Velopack 원클릭 자동 업데이트',
          en: 'Clickable inline citations linking to Evidence (similarity, latency, chunks, prompt) & PDF Preview, plus GitHub Releases Velopack one-click auto-updates.',
        },
      },
    ],
    startDate: new Date('2026-07-01'),
    endDate: new Date('2026-11-30'),
    periodText: {
      ko: '2026.07 – 2026.11',
      en: '2026.07 – 2026.11',
    },
    teamInfo: {
      ko: '개인 프로젝트 (1인 개발)',
      en: 'Solo Project',
    },
    contribution: {
      ko: '통합 .NET 10/WPF 데스크톱 클라이언트(3계층·6개 페이지·KDS Light/Dark 디자인 토큰·WebView2 PDF Preview), LocalServiceManager 오케스트레이션, FastAPI 0.115 비동기 RAG 백엔드, Docker/SQLite 하이브리드 스토리지, xUnit 50건·pytest 68건 자동화 테스트 및 Velopack v0.3.3 릴리스 파이프라인 전체를 단독 설계·구현했습니다.',
      en: 'Solely designed and built the unified .NET 10/WPF desktop app (3-layer, 6 pages, KDS Light/Dark tokens, WebView2 PDF preview), LocalServiceManager orchestration, async FastAPI 0.115 RAG backend, Docker/SQLite hybrid storage, 50 xUnit + 68 pytest automated tests, and Velopack v0.3.3 release automation.',
    },
    images: [
      image(
        '/img/tech/dograc_chat_evidence.png',
        'dograc v0.3.3 통합 WPF 메인 워크스페이스 — 대화형 RAG 답변, 인라인 인용 배지 및 우측 Evidence(모델·응답 시간·유사도·매칭 청크) 패널',
        'dograc v0.3.3 unified WPF workspace showing RAG answer with inline citation badges and right-side Evidence panel (model, latency, similarity, chunks)'
      ),
    ],
    techChoices: [
      {
        name: 'C# · .NET 10 · WPF · WebView2 (CommunityToolkit.Mvvm)',
        reason: {
          ko: '기존 Tkinter 런처와 Next.js 웹 앱을 단일 네이티브 Windows 워크스페이스로 통합하고, KDS Reading-First Light/Dark 토큰·6개 독립 페이지·인라인 PDF 미리보기를 구현했습니다.',
          en: 'Unified the earlier Tkinter launcher and Next.js UI into a single native Windows workspace with KDS Light/Dark tokens, 6 pages, and inline WebView2 PDF preview.',
        },
      },
      {
        name: 'Python · FastAPI 0.115 · SQLAlchemy 2.0 (Async)',
        reason: {
          ko: '문서 업로드·파싱·검색·응답 생성 API와 어댑터 계층(LLM·임베딩·저장소)을 Python Protocol 기반으로 분리하고 실행 Trace를 영속화했습니다.',
          en: 'Implemented async ingestion, retrieval, and Q&A APIs with Protocol-decoupled adapters and persistent retrieval/generation Trace records.',
        },
      },
      {
        name: 'PostgreSQL 16 · Qdrant · MinIO (+ SQLite Local Fallback)',
        reason: {
          ko: 'Docker 환경에서는 PostgreSQL 이중 인가·Qdrant HNSW·MinIO S3 원본 보관을 제공하고, Docker 미가동 환경에서는 SQLite·인메모리 Qdrant·로컬 디스크로 자동 폴백합니다.',
          en: 'Combines PostgreSQL dual authorization, Qdrant HNSW, and MinIO S3 in Docker mode, with automatic SQLite/local fallback when Docker is unavailable.',
        },
      },
      {
        name: 'Ollama (Qwen2.5) · BAAI/bge-m3 · PyMuPDF',
        reason: {
          ko: '외부 전송 데이터 0 바이트로 한국어 PDF 문서 파싱, 1024차원 온디바이스 임베딩, 로컬 모델 자동 감지 및 원클릭 모델 전환을 구현했습니다.',
          en: 'Enabled zero-egress Korean PDF ingestion, 1024-dim on-device embeddings, and automatic local Ollama model discovery and switching.',
        },
      },
      {
        name: 'Velopack 1.2.161 · GitHub Actions · xUnit & pytest',
        reason: {
          ko: 'v*.*.* 태그 푸시 시 pytest 68건과 xUnit 50건을 자동 검증한 뒤 Setup.exe·Portable ZIP·델타 업데이트 패키지를 GitHub Releases에 자동 배포합니다.',
          en: 'Automated CI verification (68 pytests + 50 xUnit tests) and Velopack Setup.exe/Portable/delta release publishing on version tags.',
        },
      },
    ],
    keyFeatures: [
      {
        title: {
          ko: '클릭 가능한 인라인 인용, Evidence 감사 및 PDF 원문 미리보기',
          en: 'Clickable Inline Citations, Evidence Audit & PDF Preview',
        },
        description: {
          ko: '답변 내 인라인 인용 배지([1]~[4])를 클릭하면 우측 Evidence 탭에서 생성 모델, 응답 지연 시간(ms), 코사인 유사도(%), 매칭 청크 원문과 LLM 주입 프롬프트 전문을 확인하고, Preview 탭에서 인용 페이지 원문 발췌 또는 WebView2 PDF(#page=N)로 즉시 대조할 수 있습니다.',
          en: 'Clicking inline citation badges opens the Evidence tab (model, latency, cosine similarity, matched chunk text, and full prompt) and switches to the Preview tab for excerpt verification or WebView2 inline PDF (#page=N) inspection.',
        },
        images: [
          image(
            '/img/tech/dograc_chat_preview.png',
            'Preview 탭 — 인용 문서(사내_정보보안_규정.pdf p.3) 발췌 원문 대조 및 로컬 원본 파일 연결 UI',
            'Preview tab showing cited document excerpt verification (page 3) and local source-file linking'
          ),
        ],
      },
      {
        title: {
          ko: '로컬 Ollama 모델 자동 감지·전환 및 워크스페이스·문서 관리',
          en: 'Local Ollama Model Discovery & Workspace/Document Management',
        },
        description: {
          ko: 'Models 페이지에서 로컬 Ollama(/api/tags) 설치 모델(qwen2.5:7b, llama3.1:8b 등)을 자동 감지해 원클릭으로 전환하며, Documents·Workspaces 페이지에서 부서/주제별 문서 격리, 드래그앤드롭 색인 상태(색인 완료·처리 중·실패 단계)를 관리합니다.',
          en: 'Auto-discovers installed local Ollama models (/api/tags) for one-click switching on the Models page, while Documents and Workspaces manage isolated corpora and per-stage indexing states.',
        },
        images: [
          image(
            '/img/tech/dograc_models.png',
            'Models 페이지 — 로컬 Ollama 연결 상태, 설치된 모델 원클릭 전환 및 로컬 전용(Zero Data Egress) 모드 안내',
            'Models page displaying local Ollama connectivity, one-click model switching, and local-only zero-egress status'
          ),
        ],
      },
      {
        title: {
          ko: 'External/Managed 서비스 소유권 제어, 실시간 진단 로그 및 자동 폴백·업데이트',
          en: 'External/Managed Service Ownership, Live Diagnostics & Auto-Updates',
        },
        description: {
          ko: '앱 실행 즉시 Main Shell을 열고 백그라운드에서 Infra(Docker)·Ollama·API 상태를 비동기 점검·기동합니다. 외부 실행(External)과 앱 관리(Managed) 소유권을 구분해 안전하게 종료하며, System 페이지의 실시간 필터링 로그·진단 보고서 내보내기와 Velopack 원클릭 자동 업데이트를 지원합니다.',
          en: 'Opens Main Shell immediately while asynchronously probing/starting Infra (Docker), Ollama, and API services. Tracks External vs. Managed ownership for safe shutdown, provides filterable live logs and diagnostic report export on the System page, and supports Velopack one-click updates.',
        },
        images: [
          image(
            '/img/tech/dograc_system_diagnostics.png',
            'System 페이지 — Infra·Ollama(외부 실행)와 API(앱 관리) 소유권 구분, Output & Diagnostics 실시간 로그 및 진단 보고서',
            'System page showing External vs. Managed service ownership, filterable Output & Diagnostics logs, and diagnostic report export'
          ),
        ],
      },
    ],
    roleDetails: [
      {
        ko: '기존 Tkinter 런처 + Next.js 웹 UI를 단일 .NET 10/WPF 통합 데스크톱 앱(Dograc.Core·Infrastructure·App)으로 마이그레이션 및 기능 동등성 검증',
        en: 'Migrated the earlier Tkinter launcher and Next.js web UI into a unified .NET 10/WPF desktop app (Core, Infrastructure, App) with verified feature parity.',
      },
      {
        ko: 'StartupOrchestrator & LocalServiceManager 기반 Docker·Ollama·FastAPI 비동기 기동, External/Managed 소유권 분리 및 전역 오류·진단 보고서 UX 구현',
        en: 'Implemented StartupOrchestrator and LocalServiceManager for async Docker/Ollama/FastAPI startup, External/Managed ownership tracking, and global diagnostics UX.',
      },
      {
        ko: 'FastAPI 비동기 REST API, PyMuPDF 파싱·청킹, Qdrant+PostgreSQL 이중 인가 검색 및 Docker ↔ SQLite/로컬 자동 폴백 영속성 계층 구현',
        en: 'Built async FastAPI REST APIs, PyMuPDF parsing/chunking, Qdrant+PostgreSQL dual-authorization retrieval, and adaptive Docker/SQLite storage fallback.',
      },
      {
        ko: 'xUnit 50건·pytest 68건 단위/통합·장애 주입 테스트 및 GitHub Actions + Velopack v0.3.3 자동 릴리스 파이프라인 구축',
        en: 'Authored 50 xUnit + 68 pytest automated/hardening tests and built the GitHub Actions + Velopack v0.3.3 release pipeline.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: '초기 Tkinter 런처와 브라우저 기반 Next.js 웹 앱이 분리되어 있어 파이프 버퍼(64KB) 데드락, 종료 후 잔여 프로세스 점유, 창 전환 단절 등 데스크톱 사용성 문제가 있었습니다.',
          en: 'Splitting the Tkinter launcher and browser-based Next.js app caused 64KB pipe-buffer deadlocks, orphaned child processes on exit, and a fragmented desktop UX.',
        },
        solution: {
          ko: 'v0.2.0~v0.3.3에서 클라이언트를 단일 .NET 10/WPF 앱으로 통합하고, LocalServiceManager가 External(외부 기동)과 Managed(앱 기동) 소유권을 구분해 직접 시작한 프로세스만 안전하게 정리하도록 재설계했습니다.',
          en: 'Unified the client into a single .NET 10/WPF desktop app (v0.2.0–v0.3.3) where LocalServiceManager distinguishes External vs. Managed services and cleanly terminates only app-owned processes.',
        },
        result: {
          ko: '실행 즉시 Main Shell에 진입하면서도 서비스 기동 멈춤, 외부 서비스 오종료, 잔여 프로세스 문제를 해결하고 네이티브 데스크톱 완결성을 확보했습니다.',
          en: 'Achieved instant Main Shell startup with reliable background orchestration, zero accidental termination of external services, and clean native teardown.',
        },
      },
      {
        problem: {
          ko: 'Docker Desktop이 없는 PC에서는 PostgreSQL·Qdrant·MinIO 컨테이너를 구동할 수 없어 실행 자체가 불가능했고, 장애 발생 시 사용자가 원인을 파악하기 어려웠습니다.',
          en: 'PCs without Docker Desktop could not run Postgres/Qdrant/MinIO containers, and service or parsing failures were difficult for users to diagnose.',
        },
        solution: {
          ko: '저장소·벡터 인덱스 어댑터를 추상화해 Docker 미가동 시 SQLite·인메모리 Qdrant·로컬 디스크로 자동 폴백하도록 구현하고, 구조화 오류 카탈로그(CHAT-001, IDX-001 등)와 진단 보고서 내보내기를 추가했습니다.',
          en: 'Abstracted persistence adapters for automatic SQLite/in-memory Qdrant/local-disk fallback and added structured error codes (CHAT-001, IDX-001) with diagnostic report export.',
        },
        result: {
          ko: 'Docker 유무와 관계없이 로컬 RAG를 구동할 수 있게 되었고, 문서 색인 실패나 모델 연결 오류를 UI에서 즉시 추적·복구할 수 있습니다.',
          en: 'Enabled local RAG execution with or without Docker while surfacing actionable recovery paths for indexing or model errors directly in the UI.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: '테스트 및 릴리스', en: 'Tests & Release' },
        value: { ko: 'xUnit 50 + pytest 68 · v0.3.3', en: '50 xUnit + 68 pytest · v0.3.3' },
        description: {
          ko: '클라이언트·백엔드 자동화 단위/통합·장애 주입 테스트 통과 및 GitHub Releases Velopack 원클릭 설치/업데이트 배포',
          en: 'Passing client & backend automated/hardening suites with Velopack Setup.exe, Portable ZIP, and auto-update releases on GitHub',
        },
      },
      {
        label: { ko: '로컬 아키텍처', en: 'Local Architecture' },
        value: { ko: 'Zero Data Egress · 통합 WPF 앱', en: 'Zero Data Egress · Unified WPF' },
        description: {
          ko: '외부 전송 0 바이트 로컬 Ollama/bge-m3 추론, Qdrant+PostgreSQL 이중 인가 및 Docker/SQLite 환경 적응형 폴백',
          en: 'Zero external data egress via local Ollama/bge-m3, Qdrant+PostgreSQL dual authorization, and adaptive Docker/SQLite fallback',
        },
      },
      {
        label: { ko: '로컬 벤치마크 (20문항 실측)', en: 'Local Benchmark (20 Queries)' },
        value: { ko: '트랩 질문 거절 100% (5/5)', en: '100% Trap Refusal (5/5)' },
        description: {
          ko: 'qwen2.5:7b + BAAI/bge-m3 실측 기준(사내 규정 PDF 3종, 유효 15·트랩 5문항) 미근거 주장률 0.0%, 충실도 73.3%',
          en: 'Measured on 3 policy PDFs (15 valid + 5 trap queries) with qwen2.5:7b + bge-m3: 0.0% unsupported claim rate and 73.3% faithfulness',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: '로컬 AI 제품은 모델 성능만큼이나 원클릭 실행 경험, External/Managed 서비스 수명주기 제어, 인용 근거·원문 대조 UI, 구조화된 오류 진단 같은 시스템 엔지니어링 완성도가 실사용성을 좌우함을 확인했습니다.',
        en: 'Confirmed that practical local AI software depends as much on systems engineering—one-click launch, External/Managed lifecycle control, citation verification, and structured diagnostics—as on the underlying LLM.',
      },
    ],
    limitations: [
      {
        ko: '현재 파싱 범위는 PDF·TXT 문서와 밀집 벡터(Dense) 검색 중심이며, DOCX·PPTX·Markdown 파서 확장과 키워드(BM25) 결합 하이브리드 검색은 향후 과제로 남아 있습니다.',
        en: 'Current ingestion targets PDF/TXT documents with dense vector retrieval; DOCX/PPTX/Markdown parsers and BM25 hybrid search remain future work.',
      },
    ],
    nextSteps: [
      {
        ko: 'DOCX·PPTX·Markdown 문서 파서 추가, BM25 + 벡터 하이브리드 검색 및 Reranker 도입을 통한 검색 재현율 개선 검토.',
        en: 'Expanding parsers to DOCX/PPTX/Markdown and evaluating BM25 + dense hybrid search with reranking to improve retrieval recall.',
      },
    ],
    links: [
      {
        label: { ko: 'GitHub 저장소 (dograc)', en: 'GitHub Repository (dograc)' },
        url: 'https://github.com/minwoo1119/dograc',
      },
      {
        label: { ko: 'GitHub Releases (v0.3.3 설치 파일)', en: 'GitHub Releases (v0.3.3 Installer)' },
        url: 'https://github.com/minwoo1119/dograc/releases/latest',
      },
    ],
  },
  {
    id: 19,
    category: 'ai',
    title: {
      ko: '취얼업 AI (ChwieolUp-AI) : 채용 메일 분류 & 맞춤형 면접 회고 질문 생성 AI 서빙 시스템',
      en: 'ChwieolUp-AI: Recruitment Email Classification & Interview Retrospective AI Microservice',
    },
    oneLiner: {
      ko: 'Ollama(Gemma) 및 FastAPI 기반 채용 메일 분석·전형 단계 자동 분류 및 맞춤형 면접 회고 질문 생성 AI 서버 (Ubuntu Server 24.04 LTS / Docker 배포)',
      en: 'FastAPI & Ollama AI microservice for recruitment email classification, kanban recommendations, and interview retrospective question generation deployed on Ubuntu Server 24.04 LTS via Docker.',
    },
    overview: {
      ko: '취업 준비 플랫폼 \'취얼업(ChwieolUp)\'을 위한 핵심 AI 마이크로서비스 엔진입니다. 사용자가 수신한 채용 메일 본문을 분석해 서류/코딩테스트/기술면접 등 전형 단계를 자동 분류하고 칸반 보드 이동을 추천하며, 지원 기업·직무·전형에 최적화된 심층 면접 회고 질문 세트를 생성합니다. Ollama(gemma4:e2b) 로컬 LLM 추론과 Pydantic v2 스키마 기반의 엄격한 JSON 정형화 파이프라인을 구축하였으며, Ubuntu Server 24.04 LTS 환경에서 Docker 및 Docker Compose로 컨테이너화 배포하여 Spring Boot 메인 백엔드 개발진이 내부 HTTP API로 안정적으로 호출할 수 있도록 연동 및 인계를 완료했습니다.',
      en: 'A specialized AI microservice powering the \'ChwieolUp\' job preparation platform. Analyzes recruitment emails to automatically classify application stages (Screening, Coding Test, Technical Interview, Final Interview), recommends kanban status updates, and generates tailored interview retrospective questions based on company, role, and stage. Features an Ollama (gemma4:e2b) inference pipeline with strict Pydantic v2 JSON schema validation. Deployed on Ubuntu Server 24.04 LTS via Docker Compose to deliver robust, low-latency internal HTTP APIs for Spring Boot backend developers.',
    },
    startDate: new Date('2026-05-04'),
    endDate: new Date('2026-06-01'),
    teamInfo: {
      ko: 'AI 엔지니어 & MLOps (팀 프로젝트, AI 서버 전담 개발)',
      en: 'AI Engineer & MLOps (Team Project, AI Serving Lead)',
    },
    contribution: {
      ko: 'FastAPI AI 서버 아키텍처 설계, Ollama LLM(Gemma) 연동, 채용 메일 전형 단계 분류 및 칸반 추천 알고리즘, 직무별 면접 회고 질문 생성 프롬프트 파이프라인 구축, Ubuntu Server 24.04 LTS 및 Docker 컨테이너 배포와 Spring Boot 백엔드 연동 전반을 100% 전담했습니다.',
      en: 'Solely designed and built the FastAPI AI service architecture, Ollama LLM integration, email stage classification and kanban recommendation logic, domain-specific interview retrospective prompt pipelines, Docker containerization on Ubuntu Server 24.04 LTS, and API handover to Spring Boot developers.',
    },
    images: [
      image('/img/tech/chwieolup_ai_main.png', 'ChwieolUp-AI 시스템 아키텍처 및 온프레미스 서빙 파이프라인 (Ubuntu Server 24.04 LTS / Docker)', 'ChwieolUp-AI System Architecture & Serving Pipeline (Ubuntu 24.04 / Docker)'),
      image('/img/tech/chwieolup_ai_mail_classify.png', '채용 메일 전형 단계 분류 및 Pydantic v2 JSON 응답 구조', 'Recruitment Mail Classification & Pydantic v2 Structured JSON Output'),
      image('/img/tech/chwieolup_ai_retro_questions.png', '직무·전형 맞춤형 면접 회고 질문 생성 인터페이스', 'Tailored Interview Retrospective Question Generation Interface'),
      image('/img/tech/chwieolup_ai_swagger_docs.png', 'FastAPI Swagger API 규격 문서 및 Ubuntu Server Docker 컨테이너 실행 로그', 'FastAPI Swagger UI Docs & Ubuntu 24.04 Docker Serving Logs'),
    ],
    techChoices: [
      {
        name: 'FastAPI & Python 3.11',
        reason: {
          ko: 'Spring Boot 메인 백엔드와의 내부 마이크로서비스 통신에 적합하고, 비동기 요청 처리와 자동 생성되는 Swagger UI(/docs)를 통해 백엔드 개발팀과의 API 규격 검증 및 협업 효율을 극대화하기 위해 채택했습니다.',
          en: 'Selected for lightweight internal microservice HTTP communication with Spring Boot, high async throughput, and automatic Swagger UI (/docs) enabling friction-free API contract testing.',
        },
      },
      {
        name: 'Ollama & Gemma (gemma4:e2b)',
        reason: {
          ko: '상용 클라우드 API 호출 비용과 토큰 제약을 없애고 온프레미스 서버 내에서 신속하게 한국어 채용 텍스트를 추론하기 위해 로컬 Ollama 런타임을 도입했습니다. thinking(사고 체인) 모드를 비활성화하여 추론 지연시간을 대폭 단축했습니다.',
          en: 'Adopted local Ollama runtime and lightweight Gemma model to eliminate external API costs, running self-hosted with thinking mode disabled for low latency.',
        },
      },
      {
        name: 'Pydantic v2 & JSON Output Guardrails',
        reason: {
          ko: 'LLM의 비결정적 자유 서술 응답이 메인 비즈니스 서버(Spring Boot)에 역직렬화 에러를 일으키지 않도록, 엄격한 스키마 검증과 JSON 파싱 가드레일 계층을 구축했습니다.',
          en: 'Enforced strict Pydantic v2 validation to guarantee deterministic JSON structures, preventing deserialization errors in the downstream Spring Boot backend.',
        },
      },
      {
        name: 'Ubuntu Server 24.04 LTS & Docker Compose',
        reason: {
          ko: '안정적인 최신 리눅스 LTS OS 환경에서 Ollama와 FastAPI 앱을 컨테이너 단위로 패키징하여, 호스트 환경 오염 없이 무중단으로 재현 가능한 AI 서빙 인프라를 백엔드 개발진에게 완벽히 배포·제공하기 위해 사용했습니다.',
          en: 'Orchestrated on Ubuntu Server 24.04 LTS using Docker Compose to isolate containerized services, ensure host OS stability, and streamline deployment and handover to backend developers.',
        },
      },
    ],
    keyFeatures: [
      {
        title: {
          ko: '채용 메일 기반 전형 단계 자동 분류 (Mail Stage Classification)',
          en: 'Recruitment Mail Stage Classification',
        },
        description: {
          ko: '수신된 채용 이메일 본문과 사용자가 등록한 전형 카테고리 목록(서류, 코딩테스트, 1차 면접, 최종 면접 등)을 LLM으로 분석하여 가장 적합한 단계(predicted_stage), 신뢰도(confidence), 판단 근거(reason), 본문 추출 증거(evidence)를 반환합니다.',
          en: 'Analyzes incoming job application emails against user-defined stage categories to extract the predicted stage, confidence score, decision rationale, and source text evidence.',
        },
        images: [
          image('/img/tech/chwieolup_ai_mail_classify.png', '채용 메일 분석 및 Pydantic JSON 전형 분류 결과', 'Mail analysis and Pydantic JSON stage classification output'),
        ],
      },
      {
        title: {
          ko: '맞춤형 면접 회고 질문 생성 (Retrospective Question Generator)',
          en: 'Tailored Retrospective Question Generation',
        },
        description: {
          ko: '지원 기업명, 직무(백엔드/프론트엔드 등), 전형 단계(기술면접 등)를 입력받아 기술적 깊이, 문제 해결 경험, 커뮤니케이션 개선점을 도출할 수 있는 도메인 특화 회고 질문 세트를 템플릿과 LLM 프롬프트 조합으로 자동 생성합니다.',
          en: 'Generates structured retrospective question sets tailored to company, role (e.g. backend/frontend), and stage (e.g. technical interview), combining pre-curated template heuristics with LLM generation.',
        },
        images: [
          image('/img/tech/chwieolup_ai_retro_questions.png', '직무·전형별 4대 핵심 영역 맞춤형 면접 회고 질문 생성 화면', 'Tailored 4-category retrospective interview question generation UI'),
        ],
      },
      {
        title: {
          ko: '메일 기반 칸반 카드 이동 추천 (Kanban Move Recommender)',
          en: 'Kanban Move Recommendation',
        },
        description: {
          ko: '메일 내용과 현재 칸반 단계를 대조하여 전형 진행 상태의 변화를 감지하고, 임의 자동 변경 대신 사용자의 확인(needs_user_confirmation: true)을 거쳐 카드를 다음 단계로 안전하게 이동할 수 있도록 추천합니다.',
          en: 'Compares email contents with the user current kanban status to propose stage transitions, ensuring safe updates with explicit user confirmation.',
        },
        images: [
          image('/img/tech/chwieolup_ai_mail_classify.png', '신뢰도 및 증거 기반 칸반 카드 이동 추천 플래그', 'Confidence and evidence-based kanban card transition flag'),
        ],
      },
      {
        title: {
          ko: 'Ubuntu Server 24.04 LTS & Docker 기반 프로덕션 서빙 인프라',
          en: 'Production AI Serving on Ubuntu Server 24.04 LTS & Docker',
        },
        description: {
          ko: 'Ubuntu Server 24.04 LTS OS 환경에서 Ollama LLM 및 FastAPI 서버를 Docker Compose로 컨테이너화하여 영구 실행 및 자동 재시작을 구성하고, Spring Boot 백엔드 개발자가 로컬/사내망에서 즉시 호출할 수 있도록 엔드투엔드 배포 환경을 완성했습니다.',
          en: 'Containerized Ollama LLM and FastAPI on Ubuntu Server 24.04 LTS via Docker Compose with host networking, delivering an always-on internal API service for Spring Boot developers.',
        },
        images: [
          image('/img/tech/chwieolup_ai_swagger_docs.png', 'Ubuntu Server 24.04 LTS Docker 실행 로그 및 FastAPI Swagger UI', 'Ubuntu Server 24.04 LTS Docker runtime logs & FastAPI Swagger UI'),
        ],
      },
    ],
    roleDetails: [
      {
        ko: 'FastAPI 기반 AI 서버 계층형(Router - Service - Schema - Core) 클린 아키텍처 설계 및 구현',
        en: 'Designed clean layered architecture (Router - Service - Schema - Core) for FastAPI AI microservice.',
      },
      {
        ko: 'Ollama HTTP API 클라이언트 연동 및 gemma4:e2b 모델 thinking 모드 제어를 통한 저지연 추론 최적화',
        en: 'Integrated Ollama HTTP API client and optimized gemma4:e2b latency by disabling thinking mode.',
      },
      {
        ko: '채용 메일 파싱, 다단계 전형 매핑, 신뢰도 및 판단 근거 도출 프롬프트 엔지니어링',
        en: 'Engineered prompts for recruitment email parsing, multi-stage mapping, confidence scoring, and evidence extraction.',
      },
      {
        ko: '직무별/전형별 면접 회고 질문 템플릿 JSON 데이터베이스 구축 및 LLM Few-shot 생성 파이프라인 결합',
        en: 'Built curated JSON template repository for retrospective questions and integrated with few-shot LLM prompts.',
      },
      {
        ko: 'Pydantic v2 기반 요청/응답 직렬화 및 LLM 비정형 출력 검증 가드레일 확립',
        en: 'Established Pydantic v2 request/response validation and LLM output guardrails for reliable JSON serialization.',
      },
      {
        ko: 'Ubuntu Server 24.04 LTS 환경 구성, Dockerfile 및 Docker Compose 작성 및 배포 파이프라인 구축',
        en: 'Configured Ubuntu Server 24.04 LTS environment, authored Dockerfile / docker-compose.yml, and set up deployment.',
      },
      {
        ko: 'Spring Boot 메인 백엔드 개발진과의 API 규격 정의, Swagger 문서화(/docs) 및 서빙 연동 인계 완료',
        en: 'Collaborated with Spring Boot backend engineers on API contracts, OpenAPI Swagger documentation, and service handover.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: 'Ollama LLM 추론 시 thinking(사고 체인) 모드가 기본 활성화되어 응답 지연 시간이 길어지고, 비정형 사고 텍스트가 섞여 JSON 파싱 에러가 발생할 위험이 있었습니다.',
          en: 'Default thinking mode in Ollama increased response latency and risked mixing unstructured thought chains into JSON outputs.',
        },
        solution: {
          ko: 'Ollama 요청 페이로드에 think: false 파라미터를 강제 전달하여 thinking을 비활성화하고, Pydantic v2 스키마 검증과 보수적 후처리·사용자 확인 규칙을 적용했습니다.',
          en: 'Forced think: false in the Ollama request payload and enforced Pydantic v2 schema validation alongside conservative post-processing and user-confirmation rules.',
        },
        result: {
          ko: '사고 체인 텍스트 혼입을 차단하고 19개 pytest 검증(전형 분류·칸반 추천·회고 질문·스키마 보존 폴백)을 구축했습니다(재현 가능 지연 벤치마크는 미보유).',
          en: 'Prevented thought-chain leakage and established 19 pytest tests covering mail-stage classification, Kanban recommendations, retrospective questions, and schema-preserving fallbacks (reproducible latency benchmark omitted).',
        },
      },
      {
        problem: {
          ko: '사용자마다 제각각 정의한 전형 명칭("코테", "실무인터뷰", "과제전형" 등)으로 인해 정적 키워드 매칭 방식에서는 오분류가 빈번하게 발생했습니다.',
          en: 'Unstandardized user-defined stage names (e.g., "Coding Test", "Tech Round") caused frequent misclassification with static keyword matching.',
        },
        solution: {
          ko: '사용자 정의 전형 메타데이터(이름, 설명, 순서)를 프롬프트에 동적 컨텍스트로 주입하고, LLM이 문맥 의미론에 기반해 가장 가까운 전형 ID를 선택함과 동시에 판단 근거(reason)와 증거 문장(evidence)을 필수 반환하도록 유도했습니다.',
          en: 'Injected user stage metadata dynamically into prompt contexts, prompting the LLM to return semantic mappings alongside decision reasons and textual evidence.',
        },
        result: {
          ko: '비정형 전형 명칭에 대한 문맥 기반 매핑과 근거(reason/evidence) 반환을 구현했으며, 분류 정확도는 별도 test set 벤치마크 확보 후 반영 예정입니다.',
          en: 'Implemented semantic mapping with reason/evidence outputs for irregular stage names; classification accuracy awaits a held-out test-set benchmark.',
        },
      },
      {
        problem: {
          ko: 'AI 모델 서빙 환경과 메인 Spring Boot 백엔드 서버 간의 실행 환경 격리 및 의존성 충돌 문제로 인해 협업 개발자들의 로컬 및 서버 환경 연동에 병목이 발생했습니다.',
          en: 'Environment discrepancies between the AI microservice and Spring Boot backend caused setup friction and deployment bottlenecks.',
        },
        solution: {
          ko: 'Ubuntu Server 24.04 LTS 상에서 Dockerfile 및 Docker Compose를 구성하여 호스트 환경에 무관하게 단일 명령어로 AI 서버를 실행할 수 있도록 컨테이너화하고, Swagger UI 대화형 문서를 배포하여 즉각적인 API 테스트를 지원했습니다.',
          en: 'Containerized the entire stack using Docker and Docker Compose on Ubuntu Server 24.04 LTS, providing interactive Swagger UI (/docs) for immediate API validation.',
        },
        result: {
          ko: '백엔드 개발진과의 무마찰(Zero-friction) API 연동을 성공적으로 완료하고, 서버 재부팅 시에도 자동 구동되는 견고한 서빙 파이프라인을 구축했습니다.',
          en: 'Achieved zero-friction API integration with Spring Boot developers and established a self-healing, always-on serving pipeline.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: '배포 인프라', en: 'Infrastructure' },
        value: { ko: 'Ubuntu Server + Docker', en: 'Ubuntu Server + Docker' },
        description: {
          ko: 'Ubuntu Server 24.04 LTS 및 Docker 기반 격리 컨테이너 서빙',
          en: 'Containerized serving on Ubuntu Server 24.04 LTS via Docker',
        },
      },
      {
        label: { ko: '추론 및 스키마 검증', en: 'Inference & Schema' },
        value: { ko: 'think: false + Pydantic v2', en: 'think: false + Pydantic v2' },
        description: {
          ko: 'thinking 비활성화 및 Spring Boot 연동을 위한 스키마 보존 폴백·검증 적용',
          en: 'Disabled thinking mode with Pydantic v2 contract validation and schema-preserving fallbacks',
        },
      },
      {
        label: { ko: '테스트 검증', en: 'Test Suite' },
        value: { ko: '19 pytest Functions', en: '19 pytest Functions' },
        description: {
          ko: '메일 전형 분류, 칸반 추천, 회고 질문, 폴백 계약 테스트 구축',
          en: 'Unit/contract tests covering classification, Kanban, retrospective questions, and fallbacks',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: 'LLM을 실제 비즈니스 백엔드와 연동할 때 가장 중요한 것은 화려한 생성 표현보다 "엄격한 스키마 준수와 실패 시의 안정적인 방어 로직"임을 체득했습니다.',
        en: 'Learned that integrating LLMs into production backends demands strict schema compliance and robust defensive fallbacks above all.',
      },
      {
        ko: 'AI 모델 개발에서 나아가 Ubuntu 서버 세팅과 Docker 컨테이너화를 통해 협업 팀원이 즉시 소비할 수 있는 완성된 API 제품으로 제공하는 MLOps 엔지니어링의 가치를 실감했습니다.',
        en: 'Realized the critical value of MLOps: taking AI beyond local scripts into containerized, production-ready APIs on Ubuntu Server for engineering teammates.',
      },
    ],
    limitations: [
      {
        ko: '대량 트래픽 및 동시성 요청 처리를 위한 비동기 작업 큐(Celery/Redis) 및 분산 vLLM 서빙 클러스터 구축이 향후 과제입니다.',
        en: 'Scaling concurrent request throughput will require an asynchronous task queue (Celery/Redis) and distributed vLLM clusters.',
      },
    ],
    nextSteps: [
      {
        ko: '누적된 사용자 합격/불합격 회고 데이터와 채용 공고를 기반으로 한 개인화 취업 전략 피드백 추천 기능으로 확장할 예정입니다.',
        en: 'Planning to expand into personalized interview strategy recommendations based on cumulative retrospective logs.',
      },
    ],
    links: [
      {
        label: { ko: 'GitHub 저장소', en: 'GitHub Repository' },
        url: 'https://github.com/TEAM-ChwieolUp/ChwieolUp-AI',
      },
    ],
  },
  {
    id: 21,
    category: 'featuredVision',
    title: {
      ko: 'PatchCore-Based Visual Anomaly Detection',
      en: 'PatchCore-Based Visual Anomaly Detection',
    },
    oneLiner: {
      ko: '정상 이미지 기반 비지도 이상 탐지 — 해시 추적 ONNX/TensorRT C++17·CUDA 런타임 구현 및 Jetson Orin Nano 제어 벤치마크 완료 (논문 정리 중)',
      en: 'Unsupervised visual anomaly detection—hash-traced ONNX/TensorRT C++17 + CUDA runtime and controlled Jetson Orin Nano benchmarks completed (manuscript in progress).',
    },
    overview: {
      ko: '불량 샘플 확보가 어려운 검사 환경을 고려해 정상 이미지만으로 이상 여부를 탐지하는 PatchCore 기반 비지도 이상 탐지 프로젝트입니다. 사전학습 CNN 중간 계층 특징 추출, Memory Bank 및 Coreset Sampling과 함께 해시 추적 ONNX/TensorRT C++17·CUDA 최근접 이웃 백엔드를 구현하고, MVTec AD 15개 카테고리·FP32/FP16/INT8·연속 운전 제어 벤치마크를 완료했습니다(논문·보고서 정리 중).',
      en: 'An unsupervised visual anomaly detection project based on PatchCore for inspection scenarios where defect samples are scarce. Implemented pretrained CNN mid-level feature extraction, Memory Bank, Coreset Sampling, and a hash-traced ONNX/TensorRT C++17 + CUDA nearest-neighbor runtime, completing controlled benchmarks across 15 MVTec AD categories, FP32/FP16/INT8, and sustained runs (manuscript in progress).',
    },
    problemStatement: {
      ko: '제조·검사 현장에서는 정상 제품 이미지는 충분히 확보할 수 있지만 다양한 유형의 불량 샘플을 사전에 수집하기 어렵습니다. 정상 데이터만으로 미세 결함을 탐지할 수 있는 비지도 이상 탐지 구조를 구현하는 동시에, 패치 특징을 모두 저장할 때 급증하는 Memory Bank 크기와 최근접 이웃 탐색 비용을 줄여야 합니다.',
      en: 'In inspection environments, normal product images are abundant while diverse defect samples are difficult to collect beforehand. The challenge is to build a normal-only unsupervised anomaly detection pipeline while reducing the Memory Bank size and nearest-neighbor search overhead caused by storing all patch features.',
    },
    constraints: [
      {
        type: { ko: '정상 데이터 기반 학습', en: 'Normal-Only Training' },
        description: {
          ko: '불량 라벨 데이터 없이 정상 이미지의 패치 특징 분포만으로 이상 점수를 산출하는 비지도 구조',
          en: 'Unsupervised scoring relying strictly on normal-sample patch feature distributions without defect labels.',
        },
      },
      {
        type: { ko: '메모리 및 탐색 비용', en: 'Memory & Search Cost' },
        description: {
          ko: '전체 패치 특징 저장 시 발생하는 메모리 증가와 거리 계산 병목을 Coreset Sampling으로 완화',
          en: 'Mitigating memory footprint growth and distance computation overhead via Coreset Sampling.',
        },
      },
    ],
    architectureSteps: [
      {
        step: '01',
        title: { ko: 'Pretrained CNN Feature Extraction (구현)', en: 'Pretrained CNN Feature Extraction (Implemented)' },
        description: {
          ko: '사전학습 CNN 백본의 중간 레이어에서 지역 패치 특징 맵을 추출하고 공간 해상도를 정렬',
          en: 'Extracting local patch feature maps from mid-level layers of a pretrained CNN backbone and aligning spatial resolutions.',
        },
      },
      {
        step: '02',
        title: { ko: 'Memory Bank Construction (구현)', en: 'Memory Bank Construction (Implemented)' },
        description: {
          ko: '정상 학습 이미지들로부터 추출한 패치 임베딩을 집계해 정상 특징 Memory Bank 구성',
          en: 'Aggregating patch embeddings from normal training images into a reference Memory Bank.',
        },
      },
      {
        step: '03',
        title: { ko: 'Coreset Sampling Optimization (구현)', en: 'Coreset Sampling Optimization (Implemented)' },
        description: {
          ko: '대표 패치 부분집합을 선택하는 Coreset Sampling으로 특징 저장량과 탐색 대상 축소',
          en: 'Selecting representative patch subsets via Coreset Sampling to reduce stored features and search cost.',
        },
      },
      {
        step: '04',
        title: { ko: 'ONNX / TensorRT C++17 · CUDA Runtime', en: 'ONNX / TensorRT C++17 & CUDA Runtime' },
        description: {
          ko: '해시 추적 ONNX/TensorRT C++17 추론 파이프라인과 비동기 타일 CUDA 최근접 이웃 백엔드·단계별 프로파일링 구현',
          en: 'Hash-traced ONNX/TensorRT C++17 inference pipeline with async tiled CUDA nearest-neighbor backends and stage-level profiling.',
        },
      },
    ],
    startDate: new Date('2026-01-01'),
    endDate: null,
    periodText: {
      ko: '2026 (벤치마크 완료 · 논문 정리 중)',
      en: '2026 (Benchmarked · Manuscript in Progress)',
    },
    isInProgress: false,
    teamInfo: { ko: '개인 R&D 프로젝트', en: 'Personal R&D Project' },
    contribution: {
      ko: '사전학습 CNN 패치 특징 추출, Coreset Sampling, 해시 추적 ONNX/TensorRT C++17·CUDA 런타임 및 제어 벤치마크(MVTec AD 15개 카테고리·연속 운전)를 단독 설계·수행했습니다.',
      en: 'Solely designed and executed pretrained CNN feature extraction, Coreset Sampling, hash-traced ONNX/TensorRT C++17 + CUDA runtime, and controlled benchmarks across 15 MVTec AD categories and sustained runs.',
    },
    images: [],
    techChoices: [
      {
        name: 'PyTorch & Pretrained CNN Backbone',
        reason: {
          ko: '별도 불량 데이터 학습 없이도 중간 계층의 지역 텍스처·구조 특징을 안정적으로 추출하기 위해 사용했습니다.',
          en: 'Used to extract local texture and structural features from mid-level layers without defect-supervised training.',
        },
      },
      {
        name: 'PatchCore Memory Bank & Coreset Sampling',
        reason: {
          ko: '정상 패치 분포를 유지하면서 저장되는 특징 벡터 수를 줄여 최근접 이웃 거리 계산 부담을 완화하기 위해 적용했습니다.',
          en: 'Applied to reduce the number of stored feature vectors and nearest-neighbor search cost while preserving normal feature coverage.',
        },
      },
      {
        name: 'ONNX / TensorRT / C++17 / CUDA',
        reason: {
          ko: 'Jetson Orin Nano 엣지 환경에서 단계별 프로파일링과 비동기 타일 CUDA 최근접 이웃 탐색으로 CPU 병목을 해소하기 위해 구현했습니다.',
          en: 'Implemented for Jetson Orin Nano edge deployment with stage-level profiling and async tiled CUDA nearest-neighbor search to eliminate CPU search bottlenecks.',
        },
      },
    ],
    keyFeatures: [
      {
        title: {
          ko: '구현 완료: 사전학습 CNN 기반 패치 특징 추출',
          en: 'Implemented: Pretrained CNN Patch Feature Extraction',
        },
        description: {
          ko: '사전학습 CNN 백본의 중간 레이어 출력에서 지역 문맥을 반영한 패치 단위 특징 벡터를 추출하고 결합하는 파이프라인을 구현했습니다.',
          en: 'Implemented mid-level feature extraction and local neighborhood aggregation from a pretrained CNN backbone.',
        },
        images: [],
      },
      {
        title: {
          ko: '구현 완료: Memory Bank 및 Coreset Sampling 특징 저장 최적화',
          en: 'Implemented: Memory Bank & Coreset Sampling Optimization',
        },
        description: {
          ko: '정상 이미지 패치 특징으로 Memory Bank를 구축하고, Coreset Sampling을 통해 대표 패치만 유지하도록 저장 구조를 최적화했습니다.',
          en: 'Built the normal-patch Memory Bank and applied Coreset Sampling to retain representative patches and reduce storage overhead.',
        },
        images: [],
      },
      {
        title: {
          ko: '해시 추적 ONNX/TensorRT C++17 · CUDA 런타임 및 제어 벤치마크',
          en: 'Hash-Traced ONNX/TensorRT C++17 + CUDA Runtime & Controlled Benchmarks',
        },
        description: {
          ko: 'FP32/FP16/INT8, Coreset 비율, 백엔드, MVTec AD 15개 카테고리 및 4,000프레임 연속 운전 실험을 SHA-256 매니페스트와 함께 검증했습니다.',
          en: 'Validated FP32/FP16/INT8, coreset-ratio, backend, 15 MVTec AD categories, and 4,000-frame sustained runs with SHA-256 evidence manifests.',
        },
        images: [],
      },
    ],
    roleDetails: [
      {
        ko: '사전학습 CNN 중간 레이어 특징 추출, Memory Bank 구축 및 Coreset Sampling 구현',
        en: 'Implemented mid-level pretrained CNN feature extraction, Memory Bank construction, and Coreset Sampling.',
      },
      {
        ko: '해시 추적 ONNX/TensorRT C++17 추론 런타임과 비동기 타일 CUDA 최근접 이웃 백엔드 구현',
        en: 'Implemented hash-traced ONNX/TensorRT C++17 inference runtime and async tiled CUDA nearest-neighbor backends.',
      },
      {
        ko: 'MVTec AD 15개 카테고리(macro image AUROC 0.9833 / pixel 0.9798) 및 4,000프레임 연속 운전 제어 실험 수행',
        en: 'Executed controlled experiments across 15 MVTec AD categories (0.9833 macro image AUROC / 0.9798 pixel) and a 4,000-frame sustained run.',
      },
    ],
    troubleshooting: [
      {
        problem: {
          ko: '전체 정상 이미지의 패치 특징을 CPU에서 최근접 이웃 탐색으로 처리할 때 메모리 사용량과 거리 계산 지연이 엣지 배포의 핵심 병목이었습니다.',
          en: 'Running exact nearest-neighbor search over normal patch features on CPU caused severe memory and latency bottlenecks on edge hardware.',
        },
        solution: {
          ko: 'Coreset Sampling과 함께 비동기 타일 CUDA 최근접 이웃 백엔드를 구현하고 FP32/FP16/INT8·백엔드별 단계 프로파일링을 수행했습니다.',
          en: 'Combined Coreset Sampling with an async tiled CUDA nearest-neighbor backend and stage-level profiling across FP32/FP16/INT8.',
        },
        result: {
          ko: 'bottle 기준 CPU 대비 exact-search 35.70×, end-to-end 28.43× 가속을 달성하면서 기록된 AUROC를 보존했습니다.',
          en: 'Achieved 35.70× exact-search and 28.43× end-to-end speedup over CPU on bottle while preserving recorded AUROC.',
        },
      },
    ],
    resultMetrics: [
      {
        label: { ko: 'MVTec AD 15개 카테고리', en: '15 MVTec AD Categories' },
        value: { ko: 'AUROC 0.9833 / 0.9798', en: 'AUROC 0.9833 / 0.9798' },
        description: {
          ko: 'Macro Image AUROC 0.983314, Pixel AUROC 0.979761 (평균 574.334 ms, 1.991 images/s)',
          en: 'Macro image AUROC 0.983314, pixel AUROC 0.979761 (mean 574.334 ms, 1.991 images/s)',
        },
      },
      {
        label: { ko: 'CUDA 백엔드 가속 & 연속 운전', en: 'CUDA Speedup & Sustained Run' },
        value: { ko: '28.43× / 4,000 Frames', en: '28.43× / 4,000 Frames' },
        description: {
          ko: 'bottle 기준 CPU 대비 end-to-end 28.43× 가속 및 33.94분 연속 운전(1.964 images/s, 최대 GPU 63.9°C)',
          en: '28.43× end-to-end speedup over CPU on bottle; 33.94-min sustained run (1.964 images/s, max GPU 63.9°C)',
        },
      },
    ],
    lessonsLearned: [
      {
        ko: '비지도 이상 탐지에서는 백본 특징 추출뿐 아니라 Memory Bank 크기 제어(Coreset Sampling)와 CUDA 최근접 이웃 백엔드 설계가 엣지 적용성을 결정함을 확인했습니다.',
        en: 'Confirmed that practical edge anomaly detection depends on balancing Memory Bank compression (Coreset Sampling) with CUDA nearest-neighbor backend design.',
      },
    ],
    limitations: [
      {
        ko: '저장소에 동결 보고서와 SHA-256 매니페스트가 포함되어 있으나, 독립 재현을 위해 gitignore된 원본 results/ 아티팩트의 별도 아카이빙이 필요합니다.',
        en: 'Frozen reports and SHA-256 manifests are in the repo, while the gitignored raw results/ store requires separate archiving for independent reproduction.',
      },
    ],
    nextSteps: [
      {
        ko: '원본 results/ 아티팩트 아카이빙과 논문·보고서 최종 정리를 완료할 예정입니다.',
        en: 'Complete archiving of raw results/ artifacts and finalize the accompanying manuscript/report.',
      },
    ],
    links: [
      {
        label: { ko: 'GitHub 저장소', en: 'GitHub Repository' },
        note: {
          ko: '코드·동결 보고서·SHA-256 매니페스트 공개; 원본 results/ 아티팩트 별도 아카이빙 예정',
          en: 'Code, frozen reports, and SHA-256 manifests available; raw results/ artifacts to be archived separately.',
        },
      },
    ],
  },
];

