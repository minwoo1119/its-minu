import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const root = process.cwd();
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const imageRoot = path.join(root, 'public', 'img', 'tech');
const t = (ko, en) => ({ ko, en });

const asset = (name) => {
  const file = path.join(imageRoot, name);
  const ext = path.extname(name).slice(1).replace('jpg', 'jpeg');
  return `data:image/${ext};base64,${fs.readFileSync(file).toString('base64')}`;
};

const projects = [
  {
    title: t('AlignmentLab — 호기 간 영상 정합 및 ROI 기하 보정', 'AlignmentLab — Cross-Machine Image Registration & ROI Correction'),
    meta: t('역할 C++ 영상 정합·기하 보정 R&D | 핵심 기술 C++20 · Qt6 · OpenCV · HALCON · Homography · Chamfer', 'Role C++ Image Registration & Geometric Correction R&D | Core C++20 · Qt6 · OpenCV · HALCON · Homography · Chamfer'),
    sections: [
      { title: t('1. 배경 및 해결 과제', '1. Background & Problem'), bullets: [
        t('카메라 설치·높이·제품 안착 편차로 Translation부터 Perspective까지 호기 간 기하 차이가 발생하며 기존 ROI가 다른 픽셀을 가리킬 수 있습니다.', 'Camera placement, height, and product seating introduce translation through perspective differences, causing the same ROI to address different pixels.'),
        t('영상 특성에 맞는 변환 모델과 정합 계열을 선택하고, 전체 영상보다 필요한 ROI만 보정하는 경로를 비교했습니다.', 'The work compares transformation models and registration families while correcting only the required ROI when full-frame rectification is unnecessary.'),
      ]},
      { title: t('2. 시스템 및 알고리즘 아키텍처', '2. System & Algorithm Architecture'), bullets: [
        t('SIFT, Four-Corner, HALCON Planar, Contour, Multi-Edge, Edge Chamfer, SIFT+Edge의 7개 계열과 12개 구성을 통합했습니다.', 'Integrated seven families and 12 configurations: SIFT, Four-Corner, HALCON Planar, Contour, Multi-Edge, Edge Chamfer, and SIFT+Edge.'),
        t('Translation·Rigid·Similarity·Anisotropic·Affine·Homography 6개 모델과 ROI 좌표·국소·전체 보정 3개 경로를 공통 실행 모델로 구성했습니다.', 'Unified six geometric models and three correction paths: ROI-coordinate, local-warp, and full-warp correction.'),
        t('UI와 OpenCV/HALCON 백엔드에서 보정 코어를 분리해 향후 C++/MFC 검사 SW 통합 경계를 명확히 했습니다.', 'Separated the correction core from the UI and registration backends for future native C++/MFC integration.'),
      ]},
    ],
    figures: [
      ['alignment_lab_problem.png', t('호기 간 기하 편차와 ROI 오정렬 문제', 'Cross-machine geometric deviation and ROI drift')],
      ['alignment_lab_models.png', t('6개 변환 모델과 자유도', 'Six transformation models and degrees of freedom')],
      ['alignment_lab_architecture.png', t('정합 결과를 공유하는 3개 보정 경로', 'Three correction paths sharing one registration result'), true],
    ],
  },
  {
    title: t('AlignmentLab — 핵심 구현, 최적화와 검증', 'AlignmentLab — Core Implementation, Optimization & Validation'),
    meta: t('검증 범위 합성 correction-engine 벤치마크 | 상태 연구·실장비 검증 진행 중', 'Validation Synthetic correction-engine benchmark | Status R&D and real-machine validation in progress'),
    sections: [
      { title: t('3. 핵심 구현 및 최적화 과정', '3. Core Implementation & Optimization'), bullets: [
        t('SIFT KNN·Lowe ratio 0.75·mutual checking·6×6 공간 그리드와 모델별 강건 추정을 구성했습니다.', 'Implemented SIFT KNN matching, Lowe ratio 0.75, mutual checking, a 6×6 spatial grid, and model-specific robust estimation.'),
        t('Multi-Edge는 LSD 선분, Sobel 방향, Euclidean Distance Transform, 대칭 Chamfer와 방향 패널티를 결합했습니다.', 'Multi-Edge combines LSD segments, Sobel orientation, Euclidean distance transform, symmetric Chamfer distance, and direction penalty.'),
        t('ROI 경계 상태를 Complete·Partial·FullyOutside·Invalid로 반환하고 원본 이미지와 ROI 정의를 변경하지 않도록 설계했습니다.', 'ROI correction returns Complete, Partial, FullyOutside, or Invalid without mutating source imagery or ROI definitions.'),
      ]},
    ],
    table: {
      title: t('4. 검증 결과 및 정량적 임팩트', '4. Validation Results & Quantified Impact'),
      headers: [t('경로', 'Path'), 'p50 / p95', t('처리 픽셀', 'Pixels'), t('추정 주요 할당', 'Est. major allocation')],
      rows: [
        ['ROI Geometry', '0.0004 / 0.0005 ms', '0', '64 B'],
        ['ROI + Local Mask', '0.060 / 0.113 ms', '219,632', '219,696 B'],
        ['Local Warp', '5.80 / 6.25 ms', '200,000', '1,200,064 B'],
        ['Custom Scalar Full Warp', '1,041 / 1,128 ms', '16,777,216', '83,886,080 B'],
      ],
    },
    note: t('조건: Windows Release x64, 합성 4096×4096 float 단일 채널, 500×400 ROI, 워밍업 5회·측정 30회. registration·GUI·I/O 제외. 약 179× 비교는 자체 scalar Full Warp 대비 correction-only 결과이며 생산 speedup이 아닙니다. 실제 Ground Truth와 생산 배포 효과는 미검증입니다.', 'Condition: Windows Release x64, synthetic 4096×4096 float single-channel frame, 500×400 ROI, five warm-ups and 30 measured runs. Registration, GUI, and I/O are excluded. The ~179× comparison is correction-only against the custom scalar Full Warp, not production speedup. Real ground truth and deployment impact remain unverified.'),
    figures: [
      ['alignment_lab_multiedge.png', t('방향 인지 대칭 Chamfer 기반 Multi-Edge', 'Orientation-aware symmetric-Chamfer Multi-Edge')],
      ['alignment_lab_correction_modes.png', t('ROI 좌표·국소·전체 보정 모드', 'ROI-coordinate, local-warp, and full-warp modes')],
      ['alignment_lab_benchmark.png', t('4096² correction-only 시간 비교', '4096² correction-only timing comparison')],
      ['alignment_lab_opencv_baseline.png', t('별도 2048×1536 OpenCV 기준선', 'Separate 2048×1536 OpenCV baseline')],
    ],
  },
  {
    title: t('Industrial Vision Software Development & Reliability (시냅스이미징)', 'Industrial Vision Software Development & Reliability (Synapse Imaging)'),
    meta: t('역할 C++/MFC 검사 SW 기능 개발·데이터 구조 개선·안정화 | 핵심 기술 C++ · MFC · Windows · HALCON · Multithreading', 'Role C++/MFC inspection software, data structures, and reliability | Core C++ · MFC · Windows · HALCON · Multithreading'),
    sections: [
      { title: t('1. 배경 및 해결 과제', '1. Background & Problem'), bullets: [t('레거시 검사 실행 경로에 신규 ROI 판정과 Variation 결과 구조를 추가하면서 기존 소비자와 판정 일관성을 유지해야 했습니다.', 'New ROI decisions and Variation results had to be added to a legacy inspection path without breaking existing consumers or decision consistency.')]},
      { title: t('2. 주요 수행 내용 및 아키텍처', '2. Implementation & Architecture'), bullets: [
        t('검사 순서·집계·저장 경계를 추적해 양품조건 ROI 판정과 전용 Variation 필드를 통합했습니다.', 'Traced inspection, aggregation, and persistence boundaries to integrate good-condition ROI decisions and dedicated Variation fields.'),
        t('330개 결함 후보를 처리하는 HALCON 특징 백엔드를 최적화하고 288개 합성 변형에서 bit-identical 출력을 확인했습니다.', 'Optimized a HALCON feature backend for 330 candidates and confirmed bit-identical output across 288 synthetic variants.'),
        t('결과 저장 스레드의 Heap Corruption을 객체 수명·할당 경계·스레드 간 전달 관점에서 추적 중입니다.', 'Heap corruption in result persistence remains under investigation through object lifetime, allocation-boundary, and thread-handoff analysis.'),
      ]},
    ],
    table: { title: t('3. 현황 요약 및 보안 고지', '3. Status & Disclosure'), headers: [t('구분', 'Area'), t('내용', 'Status')], rows: [
      [t('구현·검증 완료', 'Implemented'), t('ROI 통합, Variation 분리 로깅, HALCON p50 76.3→44.8 ms (41%), 288 변형 bit-identical', 'ROI integration, separated Variation logging, HALCON p50 76.3→44.8 ms (41%), 288 variants bit-identical')],
      [t('진행 중', 'In progress'), t('Heap Corruption 원인 분석, EfficientAD·PatchCore 적용성 평가', 'Heap-corruption root-cause analysis and EfficientAD/PatchCore feasibility')],
      [t('보안 정책', 'Security'), t('내부 소스·API·설비 식별자·원시 생산 데이터 비공개', 'Internal source, APIs, equipment identifiers, and raw production data omitted')],
    ]},
    figures: [['industrial_vision_mfc.png', t('일반화된 검사 처리 구조와 데이터 경계', 'Generalized inspection flow and data boundaries'), true]],
  },
  {
    title: t('Industrial Vision Intelligence Platform (시냅스이미징)', 'Industrial Vision Intelligence Platform (Synapse Imaging)'),
    meta: t('역할 Full-Stack 개발 및 설비 Client·서버·AI Worker 연동 | 핵심 기술 Python · C# · C++ · WebSocket · Named Pipe IPC · DINOv2/v3', 'Role Full-stack platform and equipment integration | Core Python · C# · C++ · WebSocket · Named Pipe IPC · DINOv2/v3'),
    sections: [
      { title: t('1. 개요 및 담당 범위', '1. Overview & Scope'), bullets: [t('공장 내부 Vision 검사 설비의 상태·데이터·모델 배포·AI 실험을 Monitoring, Teaching, Engineering과 설비 Client·Server·AI Worker로 통합했습니다.', 'Unified equipment health, inspection data, model deployment, and AI experiments across Monitoring, Teaching, Engineering, equipment clients, the server, and AI workers.')]},
      { title: t('2. 영역별 핵심 구현', '2. Core Implementation'), bullets: [
        t('WebSocket·REST·Windows Named Pipe IPC, 무결성 검증 원자적 모델 교체, 장애 복구와 디스크 기반 대용량 스트리밍을 구현했습니다.', 'Implemented WebSocket, REST, Windows Named Pipe IPC, integrity-checked atomic model replacement, crash recovery, and disk-based streaming.'),
        t('C# HDBSCAN·Gaussian KDE 분포 분석, hotspot 시각화, ROI Workbench와 검사 SW DLL 연동을 구축했습니다.', 'Built C# HDBSCAN/Gaussian KDE analytics, hotspot visualization, an ROI Workbench, and inspection-software DLL integration.'),
        t('DINOv2/v3/CNN encoder, embedding, GOOD/NG head, PCA·유사 이미지 검색과 Experiment Lab 실행을 운영 배포 recipe까지 연결했습니다.', 'Connected DINOv2/v3/CNN encoders, embeddings, GOOD/NG heads, PCA/similarity search, and Experiment Lab runs to deployment recipes.'),
      ]},
    ],
    table: { title: t('3. 트러블슈팅 및 현장 운용', '3. Troubleshooting & Field Operation'), headers: [t('과제', 'Problem'), t('해결 및 결과', 'Resolution / Result')], rows: [
      [t('Client UI 프리징', 'Client UI freeze'), t('로그 I/O와 UI 스레드를 분리해 알려진 프리징 조건 제거', 'Isolated log I/O from UI rendering and removed the known freeze condition')],
      [t('현장 배포·전송 안정성', 'Deployment reliability'), t('원자적 교체·복구·스트리밍 경로 구축', 'Implemented atomic replacement, recovery, and streaming flows')],
      [t('현장 운용 규모', 'Operational scope'), t('7개 검사 호기·호기당 3대, 총 21대 PC 연결·3개월 현장 설비 운용', 'Seven inspection machines, 21 PCs total, three months on field equipment')],
    ]},
    flow: ['Inspection SW\nC++/MFC · DLL', 'Equipment Client\nNamed Pipe · TUI', 'Central Server\nWebSocket · REST', 'AI Worker\nDINOv2/v3 · Recipes'],
    note: t('전송량·p50/p95·최대 파일 크기와 DINO 현장 성능은 아직 정량 검증 중입니다.', 'Transfer volume, p50/p95, maximum file size, and DINO field performance are still under quantitative validation.'),
  },
  {
    title: t('PatchCore-Based Visual Anomaly Detection (Edge AI / Jetson Orin Nano)', 'PatchCore-Based Visual Anomaly Detection (Edge AI / Jetson Orin Nano)'),
    meta: t('역할 단독 R&D | 핵심 기술 Python · PyTorch · PatchCore · ONNX · TensorRT · C++17 · CUDA · Jetson Orin Nano', 'Role Independent R&D | Core Python · PyTorch · PatchCore · ONNX · TensorRT · C++17 · CUDA · Jetson Orin Nano'),
    sections: [
      { title: t('1. 배경 및 해결 과제', '1. Background & Problem'), bullets: [t('정상 데이터만으로 미지 불량을 탐지하는 PatchCore를 엣지 GPU에 배포하기 위해 Memory Bank와 최근접 이웃 탐색의 지연·메모리 제약을 해결해야 했습니다.', 'Deploying PatchCore with normal-only training on an edge GPU required controlling Memory Bank size and nearest-neighbor latency.')]},
      { title: t('2. 시스템 아키텍처 및 구현', '2. Architecture & Implementation'), bullets: [
        t('CNN 중간 특징, 정상 Memory Bank와 Coreset Sampling을 구현하고 ONNX/TensorRT C++17·CUDA 런타임으로 연결했습니다.', 'Implemented intermediate CNN features, a normal Memory Bank, Coreset Sampling, and an ONNX/TensorRT C++17 + CUDA runtime.'),
        t('FP32·FP16·INT8 경로와 비동기 tiled CUDA 최근접 이웃 탐색을 동일한 평가 규칙으로 비교했습니다.', 'Compared FP32, FP16, INT8, and asynchronous tiled-CUDA nearest-neighbor paths under one evaluation protocol.'),
      ]},
    ],
    table: { title: t('3. 제어 벤치마크 및 아카이브 상태', '3. Controlled Benchmark & Archive Status'), headers: [t('범위', 'Scope'), t('저장소 보고 결과', 'Repository-reported result')], rows: [
      ['MVTec AD 15', 'Macro Image AUROC 0.983314 · Macro Pixel AUROC 0.979761'],
      [t('bottle 백엔드', 'bottle backend'), t('비동기 tiled CUDA가 CPU exact 대비 35.70×, end-to-end 28.43×', 'Async tiled CUDA: 35.70× over CPU exact, 28.43× end-to-end')],
      [t('4,000 프레임', '4,000-frame run'), '1.964 images/s · p95 517.845 ms'],
      [t('아카이브', 'Archive'), t('SHA-256 manifest는 존재, raw results는 별도 보관 필요', 'SHA-256 manifests exist; raw results require separate archiving')],
    ]},
    figures: [['edge_anomaly_patchcore.png', t('PatchCore 추론 및 이상 맵 파이프라인', 'PatchCore inference and anomaly-map pipeline'), true]],
  },
  {
    title: t('Micro-Pipette Detection & OCR System (학부연구생 프로젝트)', 'Micro-Pipette Detection & OCR System (Undergraduate Research)'),
    meta: t('역할 단독 개발 | 핵심 기술 Python · YOLO · Custom CNN · PaddleOCR · OpenCV · ONNX Runtime · TensorRT', 'Role Independent development | Core Python · YOLO · Custom CNN · PaddleOCR · OpenCV · ONNX Runtime · TensorRT'),
    sections: [
      { title: t('1. 배경 및 해결 과제', '1. Background & Problem'), bullets: [t('실시간 영상에서 피펫 위치, 눈금·숫자 ROI, 서로 다른 문자 형태와 간섭을 하나의 pipeline으로 처리해야 했습니다.', 'The real-time video pipeline had to jointly handle pipette location, scale/digit ROIs, heterogeneous character shapes, and interference latency.')]},
      { title: t('2. 파이프라인 설계 및 추론 최적화', '2. Pipeline Design & Inference Optimization'), bullets: [
        t('직접 수집·라벨링한 데이터로 YOLO 피펫·ROI 검출과 Custom CNN·PaddleOCR 문자 인식을 구성했습니다.', 'Built YOLO pipette/ROI detection and Custom CNN/PaddleOCR recognition from a directly collected and labeled dataset.'),
        t('ROI 유형별 전처리 후 PyTorch 모델을 ONNX Runtime과 TensorRT로 변환해 실시간 영상 추론 경로를 최적화했습니다.', 'Applied ROI-specific preprocessing and converted PyTorch models through ONNX Runtime and TensorRT for real-time video inference.'),
      ]},
    ],
    table: { title: t('3. 검증 결과', '3. Validation Result'), headers: [t('지표', 'Metric'), t('최적화 전', 'Before'), t('최적화 후', 'After')], rows: [[t('실시간 영상 인식 지연', 'Video recognition latency'), '300 ms', '80 ms (−73.3%, 3.75×)']]},
    note: t('사용자 실측 확인값입니다. 정확도·데이터 규모·하드웨어·warm-up 조건은 남아 있지 않아 추가 수치를 주장하지 않습니다.', 'User-confirmed measurement. Accuracy, dataset scale, hardware, and warm-up details were not retained; no additional metric is claimed.'),
    figures: [
      ['pipet_detection.png', t('YOLO 피펫·ROI 검출', 'YOLO pipette and ROI detection')],
      ['pipet_ocr_inference.png', t('CNN·OCR 결합 인식', 'Hybrid CNN/OCR recognition')],
      ['pipet_tensorrt_benchmark.png', t('TensorRT 지연 비교', 'TensorRT latency comparison'), true],
    ],
  },
  {
    title: t('SEM Particle Analyzer — 전자현미경 입자 정량 분석 소프트웨어', 'SEM Particle Analyzer — Quantitative Electron-Microscopy Analysis'),
    meta: t('역할 Vision Software Developer | 핵심 기술 C# · .NET 8 · WPF · OpenCvSharp · CLAHE · Distance Transform · Watershed · xUnit', 'Role Vision Software Developer | Core C# · .NET 8 · WPF · OpenCvSharp · CLAHE · Distance Transform · Watershed · xUnit'),
    sections: [
      { title: t('1. 배경 및 해결 과제', '1. Background & Problem'), bullets: [t('저대비 SEM 영상의 불명확한 경계와 응집 입자를 분리해 입자 수와 치수를 정량화해야 했습니다.', 'Low-contrast SEM images required robust boundaries and separation of touching particles for quantitative measurements.')]},
      { title: t('2. 알고리즘 아키텍처 및 구현', '2. Algorithm Architecture & Implementation'), bullets: [
        t('CLAHE 명암 대비 보정, 적응형 이진화·morphology, Euclidean Distance Transform, 국소 최대점과 Marker-Controlled Watershed를 구성했습니다.', 'Combined CLAHE, adaptive thresholding, morphology, Euclidean distance transform, local maxima, and marker-controlled watershed.'),
        t('pixel-to-µm calibration으로 Feret Diameter, 면적, 둘레, Circularity를 계산하고 ScottPlot으로 분포를 시각화했습니다.', 'Applied pixel-to-micrometer calibration for Feret diameter, area, perimeter, circularity, and ScottPlot distributions.'),
      ]},
    ],
    table: { title: t('3. 검증 결과', '3. Validation'), headers: [t('검증 항목', 'Check'), t('내용', 'Result')], rows: [
      [t('단위 테스트', 'Unit tests'), t('51개 xUnit 메서드 / 59개 실행 케이스, handoff 기록 59/59', '51 xUnit methods / 59 executable cases; handoff reports 59/59')],
      [t('합성 벤치마크', 'Synthetic benchmark'), t('L1–L5 검증 Macro F1 > 0.70; 실사 SEM·TRX 증빙은 추가 필요', 'L1–L5 Macro F1 > 0.70; real-SEM and TRX evidence remain missing')],
    ]},
    figures: [
      ['sem_analyzer_dashboard.png', t('SEM Analyzer WPF 대시보드', 'SEM Analyzer WPF dashboard')],
      ['sem_segmentation_result.png', t('Watershed 기반 응집 입자 분할', 'Watershed-based touching-particle separation')],
    ],
  },
  {
    title: t('VideoOCR — 동영상 기반 다중 ROI 7-Segment OCR 데스크톱 도구', 'VideoOCR — Multi-ROI 7-Segment OCR Desktop Tool'),
    meta: t('역할 단독 개발 | 핵심 기술 .NET 10 · WPF · OpenCvSharp · Tinnci LightSVTR · ONNX Runtime · ScottPlot 5 · Velopack', 'Role Independent development | Core .NET 10 · WPF · OpenCvSharp · Tinnci LightSVTR · ONNX Runtime · ScottPlot 5 · Velopack'),
    sections: [
      { title: t('1. 배경 및 해결 과제', '1. Background & Problem'), bullets: [t('계측 장비 화면 녹화 영상에서 다중 ROI의 7-Segment 값을 추출하고 시간축 보정·검토·내보내기를 로컬에서 수행해야 했습니다.', 'The tool extracts multiple 7-segment ROIs from recorded instrument video and supports local time-series correction, review, and export.')]},
      { title: t('2. 4-Layer Clean Architecture 및 구현', '2. Four-Layer Clean Architecture'), bullets: [
        t('Domain·Application·Infrastructure·Presentation을 분리하고 OpenCvSharp ROI decoding과 Tinnci LightSVTR 로컬 ONNX 추론을 구성했습니다.', 'Separated Domain, Application, Infrastructure, and Presentation while integrating OpenCvSharp ROI decoding and local ONNX inference.'),
        t('시간 보정·redo, ScottPlot 5 그래프, CSV/JSON 내보내기와 Velopack 자동 업데이트를 구현했습니다.', 'Implemented time correction/redo, ScottPlot 5 charts, CSV/JSON export, and Velopack auto-update.'),
      ]},
    ],
    table: { title: t('3. 검증 및 한계', '3. Validation & Limits'), headers: [t('항목', 'Item'), t('확인 결과', 'Result')], rows: [
      [t('자동화 검증', 'Automated validation'), t('18개 xUnit 테스트 그룹, 100% 로컬 ONNX 경로, Velopack v1.0.0', '18 xUnit test groups, fully local ONNX path, Velopack v1.0.0')],
      [t('미확보 지표', 'Open metric'), t('실영상 OCR 정확도·처리 지연·교정 로그 추가 필요', 'Real-video OCR accuracy, latency, and correction logs remain to be measured')],
    ]},
    figures: [
      ['seven_segment_roi_streaming.png', t('다중 ROI 인식 및 검토 화면', 'Multi-ROI recognition and review')],
      ['seven_segment_time_series_calibration.png', t('시계열 보정 및 데이터 검토', 'Time-series correction and data review')],
    ],
  },
  {
    title: t('Q-Log Analyzer & Vision System Utilities', 'Q-Log Analyzer & Vision System Utilities'),
    meta: t('역할 Vision Software R&D Engineer | 핵심 기술 C# · WPF · Compiled Regex · Streaming ReadLine · IQR Outlier · Excel/CSV', 'Role Vision Software R&D Engineer | Core C# · WPF · Compiled Regex · Streaming ReadLine · IQR Outlier · Excel/CSV'),
    sections: [
      { title: t('1. 배경 및 해결 과제', '1. Background & Problem'), bullets: [t('장비 가동 로그에서 알고리즘 처리 시간, 수율, 결함 패턴과 이상치를 빠르게 분석하면서 대용량 파일로 인한 UI 정지를 피해야 했습니다.', 'Equipment logs had to yield algorithm time, yield, defect patterns, and outliers without freezing the UI on large files.')]},
      { title: t('2. 핵심 구현 및 설계', '2. Core Implementation'), bullets: [
        t('파일 전체 적재 대신 정규표현식·비동기 ReadLine 스트리밍으로 통계 메타데이터를 점진 집계했습니다.', 'Replaced full-file loading with regex-driven asynchronous ReadLine streaming and incremental aggregation.'),
        t('사분위수(IQR) 기반 처리 지연 이상치, LOT 유효성 검증·결함 재분류와 Excel/CSV 내보내기를 구현했습니다.', 'Implemented IQR latency outliers, LOT validation, defect reclassification, and Excel/CSV export.'),
        t('파일·처리시간·메모리 로그가 없어 성능 수치는 현재 주장하지 않습니다.', 'No file-size, timing, or memory benchmark is retained, so no performance number is claimed.'),
      ]},
    ],
    figures: [
      ['qlog_dashboard.png', t('수율 및 처리시간 대시보드', 'Yield and processing-time dashboard')],
      ['qlog_parsing_outlier.png', t('스트리밍 파싱 및 IQR 이상치 검출', 'Streaming parsing and IQR outlier detection')],
    ],
  },
  {
    title: t('LLM Alignment & Domain Fine-Tuning Research', 'LLM Alignment & Domain Fine-Tuning Research'),
    meta: t('역할 제1저자·주도 연구 | 핵심 기술 Python · PyTorch · Gemma · Unsloth · SFT · DPO · QLoRA · LLM-as-a-Judge', 'Role First author / lead researcher | Core Python · PyTorch · Gemma · Unsloth · SFT · DPO · QLoRA · LLM-as-a-Judge'),
    sections: [
      { title: t('1. Instruction-Tuned LLM DPO Alignment', '1. Instruction-Tuned LLM DPO Alignment'), bullets: [
        t('Gemma-4-2B-it 모델에 7,000+ SFT 데이터와 약 1,200개 선호도 쌍을 순차 적용하고 200개 평가 문항을 구성했습니다.', 'Applied 7,000+ SFT examples and about 1,200 preference pairs to Gemma-4-2B-it, then evaluated on 200 prompts.'),
        t('Base·SFT·DPO를 동일 prompt/seed의 LLM-as-a-Judge 매트릭스로 비교해 모델 간 trade-off를 기록했습니다.', 'Compared Base, SFT, and DPO models with an LLM-as-a-Judge matrix under shared prompts and seeds.'),
      ]},
      { title: t('2. Slow-Aging Domain Fine-Tuning', '2. Slow-Aging Domain Fine-Tuning'), bullets: [
        t('의학·건강 훈련 데이터와 QLoRA 미세조정을 구성하고 논문에서 5개 문항 평균 80.8% fine-tuned 선호를 보고했습니다.', 'Built a medical/health dataset and QLoRA fine-tuning flow; the paper reports 80.8% average preference for the fine-tuned model across five questions.'),
        t('참여자 수와 raw vote가 보고되지 않아 해당 수치를 사용자 평가 일반화로 확대하지 않습니다.', 'Participant count and raw votes were not reported, so the preference result is not generalized beyond the paper.'),
      ]},
    ],
    figures: [
      ['llm_sft_dpo_flow.png', t('SFT → DPO 순차 정렬 및 평가 흐름', 'Sequential SFT → DPO alignment and evaluation')],
      ['llm_eval_matrix.png', t('동일 문항 기반 모델 비교 매트릭스', 'Shared-prompt model comparison matrix')],
    ],
  },
  {
    title: t('ChwieolUp-AI — 채용 메일 분석 및 면접 회고 질문 생성 AI 서버', 'ChwieolUp-AI — Recruiting Email Analysis & Interview Reflection Server'),
    meta: t('역할 AI Engineer / AI 서버 담당 | 핵심 기술 Python · FastAPI · Ollama · Gemma · Pydantic v2 · Docker · Ubuntu', 'Role AI Engineer / AI server owner | Core Python · FastAPI · Ollama · Gemma · Pydantic v2 · Docker · Ubuntu'),
    sections: [
      { title: t('1. 배경 및 해결 과제', '1. Background & Problem'), bullets: [t('비정형 채용 메일을 구조화하고 Spring Boot 백엔드가 안정적으로 소비할 수 있는 엄격한 JSON 스키마 출력이 필요했습니다.', 'Unstructured recruiting email had to be classified into strict JSON that a Spring Boot backend could consume reliably.')]},
      { title: t('2. 시스템 구현 및 검증', '2. Implementation & Validation'), bullets: [
        t('Ollama 요청에 think: false를 강제해 사고 체인 노출을 차단하고 Pydantic v2로 입력·출력 스키마를 검증했습니다.', 'Forced think: false on Ollama requests to suppress chain-of-thought exposure and validated input/output with Pydantic v2.'),
        t('Ubuntu Server에서 Docker/Docker Compose로 배포하고 저장된 19개 pytest 함수로 분류·요약·회고 질문·스키마 경로를 검증했습니다.', 'Deployed with Docker Compose on Ubuntu Server and retained 19 pytest functions covering classification, summary, reflection questions, and schemas.'),
        t('재현 가능한 지연·정확도 benchmark는 미보유 상태입니다.', 'Reproducible latency and accuracy benchmarks are not yet retained.'),
      ]},
    ],
    figures: [
      ['chwieolup_ai_main.png', t('FastAPI·Docker AI 서버 구조', 'FastAPI and Docker AI-server architecture')],
      ['chwieolup_ai_mail_classify.png', t('비정형 채용 메일 분류 및 근거 반환', 'Recruiting-email classification and evidence output')],
    ],
  },
  {
    title: t('Validation Registry — 정량 성과, 증빙 등급 및 검증 현황', 'Validation Registry — Metrics, Evidence Tiers & Open Gaps'),
    meta: t('기준 확인 가능한 수치와 추가 검증이 필요한 항목을 분리하여 허위·과장 없이 기록', 'Policy Separate verified implementation, reported results, and open validation gaps'),
    registry: [
      ['AlignmentLab', t('7계열·6모델·12구성·3경로; synthetic Local Warp p50 5.80 ms', '7 families · 6 models · 12 configs · 3 paths; synthetic Local Warp p50 5.80 ms'), 'Document-Reported', t('raw log/repo 재감사·real GT', 'Re-audit raw logs/repo; real GT')],
      ['Micro-Pipette OCR', 'TensorRT 300 ms → 80 ms (−73.3%, 3.75×)', 'User-Confirmed', t('사용자 실측 원본', 'Retain measurement record')],
      ['Vision Platform', t('7개 호기·21대 PC·3개월 현장 운용', '7 machines · 21 PCs · 3 months'), 'User-Confirmed', 'p50/p95'],
      ['Universal AVI / HALCON', '330 candidates 76.3→44.8 ms (−41%); 288 bit-identical', 'Audit-Confirmed', 'bf87e22'],
      ['PatchCore Edge AI', '15-cat 0.9833/0.9798 AUROC; bottle 28.43×; 4,000 frames', 'Repo-Reported', t('raw results 보관', 'Archive raw results')],
      ['SEM Analyzer', '51 methods / 59 cases; handoff 59/59', 'Repo-Reported', t('TRX·real SEM 필요', 'TRX / real SEM needed')],
      ['VideoOCR', '18 xUnit groups; local ONNX; Velopack v1.0.0', 'Repo-Confirmed', t('실영상 metric 필요', 'Real-video metrics')],
      ['Q-Log Analyzer', t('streaming·IQR·집계·Excel/CSV 구현', 'Streaming, IQR, aggregation, Excel/CSV'), 'Impl-Only', t('시간·메모리 benchmark', 'Timing/memory benchmark')],
      ['DPO Alignment', '7,000+ SFT / ~1,200 DPO; judge matrix', 'Paper-Reported', t('prompt/seed 보관', 'Retain prompts/seeds')],
      ['ChwieolUp-AI', 'think:false; Pydantic v2; 19 pytest', 'Impl-Only', t('지연·정확도 미보유', 'Latency/accuracy missing')],
      ['DINO Experiment Lab', t('encoder·head·PCA·recipe pipeline 구현', 'Encoder, head, PCA, recipe pipeline'), 'In Progress', t('현장 데이터 정량 비교 중', 'Field-data evaluation')],
    ],
    note: t('공개 가드레일: AlignmentLab의 약 179×는 합성 correction-only 비교이며 생산 speedup이 아닙니다. FAI 정밀 계측은 아직 수행하지 않아 제외했습니다. DINO Experiment Lab은 진행 중이며 성능 수치를 공개하지 않습니다. 내부 소스·고객/설비 식별자·raw 생산 데이터는 포함하지 않습니다.', 'Disclosure guardrails: AlignmentLab ~179× is a synthetic correction-only comparison, not production speedup. FAI precision metrology has not been performed and is excluded. DINO Experiment Lab remains in progress with no performance claim. Internal source, customer/equipment identifiers, and raw production data are omitted.'),
  },
];

const localize = (value, lang) => typeof value === 'string' ? value : value[lang];
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const renderTable = (table, lang) => table ? `<section class="result"><h2>${esc(localize(table.title, lang))}</h2><table><thead><tr>${table.headers.map((x) => `<th>${esc(localize(x, lang))}</th>`).join('')}</tr></thead><tbody>${table.rows.map((row) => `<tr>${row.map((x) => `<td>${esc(localize(x, lang))}</td>`).join('')}</tr>`).join('')}</tbody></table></section>` : '';
const renderFigures = (figures, lang) => figures ? `<div class="figures count-${figures.length}">${figures.map(([name, caption, wide]) => `<figure class="${wide ? 'wide' : ''}"><img src="${asset(name)}"><figcaption>${esc(localize(caption, lang))}</figcaption></figure>`).join('')}</div>` : '';

const renderPage = (project, lang, index) => {
  const body = project.registry
    ? `<table class="registry"><thead><tr><th>${lang === 'ko' ? '프로젝트 / 영역' : 'Project / Area'}</th><th>${lang === 'ko' ? '확인된 수치 및 구현 사실' : 'Verified result or implementation'}</th><th>${lang === 'ko' ? '증빙 등급' : 'Evidence tier'}</th><th>${lang === 'ko' ? '비고 / 다음 액션' : 'Next action'}</th></tr></thead><tbody>${project.registry.map((row) => `<tr>${row.map((x) => `<td>${esc(localize(x, lang))}</td>`).join('')}</tr>`).join('')}</tbody></table>`
    : `${project.sections.map((section) => `<section><h2>${esc(localize(section.title, lang))}</h2><ul>${section.bullets.map((x) => `<li>${esc(localize(x, lang))}</li>`).join('')}</ul></section>`).join('')}${project.flow ? `<div class="flow">${project.flow.map((x, i) => `<div>${esc(x).replace('\n', '<small>')}</small></div>${i < project.flow.length - 1 ? '<span>→</span>' : ''}`).join('')}</div>` : ''}${renderTable(project.table, lang)}${renderFigures(project.figures, lang)}`;
  return `<article class="page"><div class="content"><header><h1>${esc(localize(project.title, lang))}</h1><p>${esc(localize(project.meta, lang))}</p></header>${body}${project.note ? `<aside>${esc(localize(project.note, lang))}</aside>` : ''}</div><footer><span>${lang === 'ko' ? '이민우 (Minwoo Lee)' : 'Minwoo Lee'} · Evidence-Verified Technical Portfolio</span><span>Page ${index + 1} / ${projects.length}</span></footer></article>`;
};

const css = `
*{box-sizing:border-box} @page{size:A4;margin:0} html,body{margin:0;padding:0;background:#ddd;font-family:'Noto Sans KR','Malgun Gothic',Arial,sans-serif;color:#111;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{position:relative;width:210mm;height:297mm;padding:15mm 18mm 17mm;background:#fff;page-break-after:always;overflow:hidden}.page:last-child{page-break-after:auto}.content{height:258mm;overflow:hidden}
header{border-bottom:.45mm solid #111;padding-bottom:2mm;margin-bottom:4mm}h1{margin:0;font-size:14.5pt;line-height:1.18;letter-spacing:-.03em}header p{margin:1.2mm 0 0;font-size:7.2pt;line-height:1.45;color:#444}
section{margin:0 0 3.2mm}h2{margin:0 0 1.6mm;padding-bottom:.8mm;border-bottom:.2mm solid #aaa;font-size:9.3pt;line-height:1.25}ul{margin:0;padding-left:4.2mm}li{margin:0 0 .8mm;font-size:7.65pt;line-height:1.45;color:#222}
table{width:100%;border-collapse:collapse;font-size:7pt;line-height:1.35}th{padding:1.5mm 1.4mm;text-align:left;border-top:.4mm solid #111;border-bottom:.35mm solid #111;background:#f5f5f5;font-weight:800}td{padding:1.35mm 1.4mm;border-bottom:.18mm solid #bbb;vertical-align:top}.registry{font-size:6.7pt}.registry th,.registry td{padding:1.3mm 1.2mm}
.figures{display:grid;grid-template-columns:1fr 1fr;gap:3mm;margin-top:3mm}.figures .wide{grid-column:1/-1}.figures.count-3 figure:not(.wide){height:38mm}.figures.count-3 .wide{height:47mm}.figures.count-4 figure{height:37mm}figure{display:flex;flex-direction:column;margin:0;height:48mm;border:.18mm solid #bbb;background:#fff;overflow:hidden}figure img{width:100%;min-height:0;flex:1;object-fit:contain}figcaption{padding:1.1mm;border-top:.18mm solid #ccc;text-align:center;font-size:6.5pt;color:#666}
aside{margin-top:3mm;padding:2.2mm 2.7mm;border-left:.7mm solid #333;background:#f4f4f4;font-size:6.8pt;line-height:1.45;color:#333}.flow{display:grid;grid-template-columns:1fr auto 1fr auto 1fr auto 1fr;gap:2mm;align-items:center;margin:4mm 0}.flow div{padding:3mm 2mm;border:.25mm solid #777;text-align:center;font-size:7.2pt;font-weight:750}.flow small{display:block;margin-top:1mm;font-size:6.4pt;font-weight:450;color:#555}.flow span{text-align:center;color:#555}
footer{position:absolute;left:18mm;right:18mm;bottom:8mm;display:flex;justify-content:space-between;padding-top:2mm;border-top:.18mm solid #aaa;font-size:6.4pt;color:#666}
`;

const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--allow-file-access-from-files', '--disable-gpu'] });
try {
  for (const lang of ['ko', 'en']) {
    const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>${css}</style></head><body>${projects.map((project, index) => renderPage(project, lang, index)).join('')}</body></html>`;
    const page = await browser.newPage();
    const errors = [];
    page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
    await page.setContent(html, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    const report = await page.evaluate(() => [...document.querySelectorAll('.page')].map((page, index) => {
      const content = page.querySelector('.content');
      return { page: index + 1, overflowX: content.scrollWidth - content.clientWidth, overflowY: content.scrollHeight - content.clientHeight, images: [...page.querySelectorAll('img')].map((img) => ({ complete: img.complete, width: img.naturalWidth })) };
    }));
    if (report.length !== projects.length || report.some((x) => x.overflowX > 1 || x.overflowY > 1 || x.images.some((img) => !img.complete || img.width === 0)) || errors.length) throw new Error(JSON.stringify({ lang, report, errors }, null, 2));
    const temp = path.join(root, 'output', `.portfolio-${lang}.tmp.pdf`);
    await page.pdf({ path: temp, format: 'A4', printBackground: true, preferCSSPageSize: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
    const raw = fs.readFileSync(temp).toString('latin1');
    const count = (raw.match(/\/Type\s*\/Page\b/g) || []).length;
    if (count !== projects.length) throw new Error(`${lang}: expected ${projects.length} pages, got ${count}`);
    const name = lang === 'ko' ? 'portfolio.pdf' : 'portfolio_en.pdf';
    fs.copyFileSync(temp, path.join(root, 'output', name));
    fs.copyFileSync(temp, path.join(root, 'public', 'pdf', name));
    fs.unlinkSync(temp);
    const validationDir = path.join(os.tmpdir(), 'its-minu-portfolio-grayscale-validation');
    fs.mkdirSync(validationDir, { recursive: true });
    for (const number of [1, 2, 3, 6, 12]) {
      const element = await page.$(`.page:nth-of-type(${number})`);
      await element.screenshot({ path: path.join(validationDir, `${lang}-${number}.png`) });
    }
    console.log(JSON.stringify({ lang, pages: count, bytes: fs.statSync(path.join(root, 'output', name)).size, report, errors }));
    await page.close();
  }
} finally {
  await browser.close();
}
