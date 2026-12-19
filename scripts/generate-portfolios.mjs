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
        t('카메라 설치·높이·제품 안착 편차로 Translation부터 Perspective까지 호기 간 기하 차이가 발생하며, 정적 ROI가 다른 픽셀을 가리켜 오검·미검이 유발될 수 있습니다.', 'Camera placement, height, and product seating introduce translation through perspective differences, causing static ROIs to address shifted pixels.'),
        t('영상 특성에 맞는 변환 모델과 정합 계열을 선택하고, 전체 영상 워핑 대신 필요한 ROI만 보정하는 경로를 비교해 연산량과 메모리 할당을 최소화했습니다.', 'Compared transformation models and registration families while rectifying only the target ROI when full-frame warping is unnecessary.'),
        t('기존 검사 SW와의 통합을 염두에 두고 UI·백엔드에 종속되지 않는 독립 보정 코어와 명시적 실패 상태 계약을 설계했습니다.', 'Designed a backend-independent correction core with explicit failure-state contracts for future native C++/MFC integration.'),
      ]},
      { title: t('2. 시스템 및 알고리즘 아키텍처', '2. System & Algorithm Architecture'), bullets: [
        t('SIFT, Four-Corner, HALCON Planar, Contour, Multi-Edge, Edge Chamfer, SIFT+Edge의 7개 계열과 12개 구성을 공통 실험 인터페이스에 통합했습니다.', 'Integrated seven families and 12 configurations—SIFT, Four-Corner, HALCON Planar, Contour, Multi-Edge, Edge Chamfer, and SIFT+Edge—under one interface.'),
        t('Translation·Rigid·Similarity·Anisotropic·Affine·Homography 6개 모델과 ROI 좌표·국소(Local Warp)·전체(Full Warp) 3개 보정 경로를 일관된 실행 모델로 구성했습니다.', 'Unified six geometric models and three correction paths (ROI-coordinate, local-warp, and full-warp) sharing one registration matrix.'),
        t('UI와 OpenCV/HALCON 백엔드에서 보정 코어를 분리해 향후 C++/MFC 검사 SW 통합 시 재컴파일·의존성 경계를 명확히 했습니다.', 'Decoupled the correction core from the UI and OpenCV/HALCON backends to establish clean C++/MFC integration boundaries.'),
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
    title: t('UniversalAVI — C++/MFC 검사 SW · Teaching 불량 수집 연동 (시냅스이미징)', 'UniversalAVI — C++/MFC Inspection SW & Teaching Pipeline (Synapse Imaging)'),
    meta: t('역할 검사 로직·로그·Teaching(불량 수집/학습 연동) 개발 (2026.07~2026.12) | 핵심 기술 C++ · MFC · HALCON · Multithreading · Vision IPC', 'Role Inspection logic, logging & Teaching pipeline integration (2026.07–2026.12) | Core C++ · MFC · HALCON · Multithreading · Vision IPC'),
    sections: [
      { title: t('1. 배경 및 해결 과제', '1. Background & Problem'), bullets: [
        t('카메라 모듈 외관 검사기(UniversalAVI)에서 발생한 불량 후보를 Teaching 서버로 전송해 학습에 활용하고, 학습된 시그니처로 현장 과검(오검)을 안전하게 해제(NG→OK)해야 했습니다.', 'Needed to stream defect candidates from a C++/MFC camera-module inspector (UniversalAVI) to a Teaching server and safely override false rejects (NG→OK) in production.'),
        t('고해상도 검사 사이클의 택타임(Takt Time)을 보호하면서 재시작 복구·디스크 우선 기록·멀티스레드 안전성·기존 로그 호환성을 모두 만족해야 했습니다.', 'Had to protect inspection tact time while guaranteeing crash recovery, disk-first durability, thread safety, and backward-compatible result logging.'),
      ]},
      { title: t('2. 핵심 설계 및 구현 (Teaching 연동 · HALCON 비동기화 · 안정화)', '2. Architecture & Implementation (Teaching · Async HALCON · Reliability)'), bullets: [
        t('불변 Capture Outbox & 단계적 해제: 재시작 시 미전송분을 복구하는 파일 기반 Outbox(Blob Crop·Mask·ROI 미리보기·Lot/바코드)와 영속적 ROI 자동 식별(roiUid)을 구축하고, COMPARE → SIMULATE → ENFORCE 단계적 운영 및 해제 전 사전 기록 원칙을 적용했습니다.', 'Crash-Safe Capture Outbox & Staged Enforcement: Built a file-based Outbox (crop, mask, ROI preview, barcode/lot metadata) with restart recovery, persistent roiUid mapping, and COMPARE → SIMULATE → ENFORCE rollout logging decisions before NG overrides.'),
        t('HALCON 백엔드(Core 2.1 / FeatureSet v3) & 택타임 보호: 채널 공통 Ring/Boundary Region 공유와 Compose3 일괄 처리로 특징 추출 지연을 41% 단축(p50 76.3→44.8 ms)하고, OFF/SIMULATE 계산을 작업 큐 워커로 비동기 분리해 검사 스레드 택타임을 보호했습니다.', 'HALCON Backend & Tact Protection: Integrated Core 2.1 (FeatureSet v3), cut feature latency 41% (p50 76.3→44.8 ms) via Region sharing and Compose3 batching, and offloaded OFF/SIMULATE computation to async worker queues.'),
        t('양품 조건 ROI · 현장 장애 대응: 양품 조건 ROI·OR 판정·Local Align을 연동하고, Variation 분리 로깅·ResultLog 저장 스레드 수명 정리·스레드별 사이클 상태 분리(PR #34)·마스크 BMP 오버런 및 MEDIA_GEOMETRY_MISMATCH 보정을 완료했습니다.', 'Good-Condition ROI & Hardening: Added good-condition ROI with OR/Local Align integration, separated Variation logging, stabilized ResultLog persistence threads, isolated per-thread cycle state (PR #34), and fixed mask BMP overrun and crop geometry mismatches.'),
      ]},
    ],
    table: { title: t('3. 핵심 설계 요약 및 성과', '3. Engineering Summary & Impact'), headers: [t('영역', 'Area'), t('핵심 설계 및 결과', 'Design & Outcome')], rows: [
      [t('Teaching 연동', 'Teaching Pipeline'), t('재시작 복구형 Capture Outbox, roiUid 영속화, Vision IPC 시그니처 로드(LOAD_MODEL), 3단계 안전 롤아웃', 'Crash-safe Capture Outbox, persistent roiUid, Vision IPC LOAD_MODEL, 3-stage safe rollout')],
      [t('HALCON · 택타임 보호', 'HALCON & Tact'), t('Region 공유·Compose3 일괄 처리(p50 76.3→44.8 ms, -41%) 및 작업 큐 워커 비동기 분리', 'Region sharing + Compose3 batching (p50 76.3→44.8 ms, -41%) & async worker offloading')],
      [t('안정화 · 로깅', 'Stability & Logging'), t('양품 조건 ROI, Variation 분리 로깅, ResultLog 스레드 비정상 종료 및 스레드 경합·BMP 오버런 수정', 'Good-condition ROI, separated Variation logs, ResultLog crash fix, thread isolation & BMP overrun fix')],
    ]},
    figures: [['industrial_vision_mfc.png', t('일반화된 검사 처리 구조와 데이터 경계', 'Generalized inspection flow and data boundaries'), true]],
  },
  {
    title: t('Industrial Vision Intelligence Platform (시냅스이미징)', 'Industrial Vision Intelligence Platform (Synapse Imaging)'),
    meta: t('역할 Full-Stack 개발 및 설비 Client·서버·AI Worker 연동 | 핵심 기술 Python · C# · C++ · WebSocket · Named Pipe IPC · DINOv2/v3', 'Role Full-stack platform and equipment integration | Core Python · C# · C++ · WebSocket · Named Pipe IPC · DINOv2/v3'),
    sections: [
      { title: t('1. 개요 및 담당 범위', '1. Overview & Scope'), bullets: [
        t('분산된 Vision 검사 설비의 상태 점검, 모델 배포, 이미지·로그 수집 및 AI 모델 실험을 Monitoring·Teaching·Engineering과 설비 Client·Server·AI Worker로 통합했습니다.', 'Unified equipment monitoring, model deployment, data collection, and AI experimentation across Monitoring, Teaching, Engineering, equipment clients, the server, and AI workers.'),
        t('공장 내부망 환경에서 네트워크 단절, 비정상 종료, 대용량 파일 전송 및 로그 폭주 시 UI 블로킹을 견딜 수 있는 운영 안정성을 확보했습니다.', 'Engineered operational resilience against factory network drops, unexpected shutdowns, large-file transfers, and log-burst UI blocking.'),
      ]},
      { title: t('2. 영역별 핵심 구현', '2. Core Implementation'), bullets: [
        t('Monitoring & 설비 Client: WebSocket·Heartbeat, REST API, Windows Named Pipe IPC(자동 재시도·세션 복구), 무결성(체크섬) 검증 원자적 모델 교체, 장애 복구 및 디스크 기반 스트리밍을 구현했습니다.', 'Monitoring & Client: Implemented WebSocket/Heartbeat, REST, Windows Named Pipe IPC (auto-retry/recovery), checksum-verified atomic model replacement, and disk streaming.'),
        t('Teaching & 결함 분석: C# 기반 HDBSCAN 군집화, 2D Gaussian KDE 핫스팟 시각화, 미니맵·ROI Workbench, 군집 라벨링·시그니처 검증 및 기존 검사 SW DLL 연동을 구축했습니다.', 'Teaching & Analytics: Built C# HDBSCAN clustering, 2D Gaussian KDE hotspot visualization, ROI Workbench, signature verification, and inspection-SW DLL integration.'),
        t('Engineering & AI Lab: DINOv2·DINOv3·CNN 인코더 등록, 자동 임베딩, GOOD/NG Head 학습·평가, PCA·유사 검색, 설정 복제 및 Experiment Lab을 운영 임베딩 레시피까지 연결했습니다.', 'Engineering & AI Lab: Connected DINOv2/v3/CNN encoders, automated embeddings, GOOD/NG heads, PCA/similarity search, config cloning, and Experiment Lab to deployment recipes.'),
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
      { title: t('1. 배경 및 해결 과제', '1. Background & Problem'), bullets: [
        t('제조 현장에서는 정상 이미지는 풍부하지만 불량 샘플 확보가 어려워 정상 데이터만으로 학습하는 비지도 이상 탐지(PatchCore)가 유리합니다.', 'In manufacturing inspection, normal samples are abundant while defect types are scarce, making normal-only PatchCore anomaly detection practical.'),
        t('그러나 전체 정상 패치 임베딩을 Memory Bank에 적재하고 CPU k-NN으로 탐색할 경우 메모리 점유와 추론 지연이 Jetson Orin Nano 엣지 배포의 핵심 병목이 됩니다.', 'However, storing all patch embeddings and running CPU nearest-neighbor search creates severe memory and latency bottlenecks on Jetson Orin Nano.'),
      ]},
      { title: t('2. 시스템 아키텍처 및 구현', '2. Architecture & Implementation'), bullets: [
        t('사전학습 CNN 중간 계층 특징 추출과 정상 Memory Bank 구축 후, Coreset Sampling으로 특징 분포를 대표하는 패치 부분집합만 선택해 메모리와 탐색 대상을 압축했습니다.', 'Extracted mid-level CNN features into a normal Memory Bank, then applied Coreset Sampling to retain representative patches and compress search cost.'),
        t('해시 추적 ONNX/TensorRT C++17 추론 런타임과 비동기 타일 CUDA 최근접 이웃 백엔드, 단계별 프로파일링을 구현해 CPU k-NN 병목을 해소했습니다.', 'Built a hash-traced ONNX/TensorRT C++17 runtime with asynchronous tiled-CUDA nearest-neighbor backends and stage-level profiling.'),
        t('FP32·FP16·INT8 정밀도, Coreset 비율, 백엔드, MVTec AD 15개 카테고리 및 4,000프레임(33.94분) 연속 운전 제어 실험을 수행했습니다.', 'Executed controlled FP32/FP16/INT8, coreset-ratio, backend, 15-category MVTec AD, and 4,000-frame (33.94-min) sustained-run experiments.'),
      ]},
    ],
    flow: ['Input & Preprocess\nNormal / Test Frame', 'TensorRT Backbone\nFP32 / FP16 / INT8', 'Coreset Memory Bank\nRepresentative Patches', 'Async Tiled CUDA\nk-NN Anomaly Map'],
    table: { title: t('3. 제어 벤치마크 및 아카이브 상태', '3. Controlled Benchmark & Archive Status'), headers: [t('범위', 'Scope'), t('저장소 보고 결과', 'Repository-reported result')], rows: [
      ['MVTec AD 15', 'Macro Image AUROC 0.983314 · Macro Pixel AUROC 0.979761 (mean 574.334 ms, 1.991 img/s)'],
      [t('bottle 백엔드', 'bottle backend'), t('비동기 tiled CUDA가 CPU exact 대비 35.70×, end-to-end 28.43× 가속(AUROC 보존)', 'Async tiled CUDA: 35.70× over CPU exact, 28.43× end-to-end (AUROC preserved)')],
      [t('4,000 프레임', '4,000-frame run'), '33.94 min · 1.964 images/s · p95 517.845 ms · max GPU 63.906°C (열화 없음)'],
      [t('아카이브', 'Archive'), t('동결 보고서·SHA-256 manifest 보유, gitignore된 raw results 별도 보관 진행 중', 'Frozen reports & SHA-256 manifests exist; raw results require separate archiving')],
    ]},
    note: t('주의: 비공식 레거시 자료의 14.3 ms · 69.9 FPS · 99.0% 수치는 저장소 제어 실험 결과와 충돌하므로 사용하지 않습니다.', 'Note: Legacy unverified values (14.3 ms, 69.9 FPS, 99.0%) conflict with controlled repository reports and are excluded.'),
  },
  {
    title: t('Micro-Pipette Detection & OCR System (학부연구생 프로젝트)', 'Micro-Pipette Detection & OCR System (Undergraduate Research)'),
    meta: t('역할 단독 개발 | 핵심 기술 Python · YOLO · Custom CNN · PaddleOCR · OpenCV · ONNX Runtime · TensorRT', 'Role Independent development | Core Python · YOLO · Custom CNN · PaddleOCR · OpenCV · ONNX Runtime · TensorRT'),
    sections: [
      { title: t('1. 배경 및 해결 과제', '1. Background & Problem'), bullets: [
        t('로봇 팔 회전축에 의해 다른 마이크로피펫이 선택·회전하며 카메라 앞에 위치하는 동적 환경에서, 곡면 유리창 반사광과 조명 편차 속 분주량 숫자를 정확히 인식해야 했습니다.', 'A robotic arm axis rotates to swap micro-pipettes in front of the camera, requiring robust volume readout despite curved-window glare and illumination shifts.'),
        t('실시간 영상 프레임 숫자 인식에 300 ms 지연이 발생해 분주량 다이얼을 목표치로 맞추는 폐루프 모터 제어의 수렴 응답성을 확보하기 위한 지연 단축이 필요했습니다.', 'Live-frame digit readout incurred 300 ms latency, requiring faster per-frame inference so the closed-loop volume motor controller could converge responsively.'),
      ]},
      { title: t('2. 파이프라인 설계 · 추론 최적화 · 모터 제어', '2. Pipeline Design, TensorRT & Motor Control'), bullets: [
        t('실험실 실데이터를 직접 수집·라벨링해 YOLO로 움직이는 피펫 ROI를 검출·크롭하고, 실데이터로 학습한 EfficientNet-B0 OCR에 조명 편차 보완용 PaddleOCR을 하이브리드로 결합해 98.7% 정확도를 달성했습니다.', 'Collected and labeled lab data for YOLO ROI detection/cropping, trained an EfficientNet-B0 OCR model, and combined it with PaddleOCR in a hybrid pipeline (98.7% accuracy).'),
        t('PyTorch → ONNX → TensorRT 변환으로 프레임당 숫자 인식 지연을 300 ms→80 ms(73.3%↓, 3.75×)로 단축해, 목표값-현재값 차이(error)를 순차적으로 줄이는 폐루프 모터 제어 로직이 빠르게 목표 분주량에 수렴하도록 구현했습니다.', 'Converted PyTorch → ONNX → TensorRT to cut per-frame digit readout latency from 300 ms to 80 ms (73.3%↓, 3.75×), enabling responsive closed-loop motor convergence on target-minus-current error.'),
      ]},
    ],
    table: { title: t('3. 검증 결과', '3. Validation Result'), headers: [t('지표', 'Metric'), t('최적화 전 / 단일', 'Baseline'), t('최적화 후 / 하이브리드', 'Optimized / Hybrid')], rows: [
      [t('실시간 영상 인식 지연', 'Video recognition latency'), '300 ms', '80 ms (−73.3%, 3.75×)'],
      [t('하이브리드 OCR 정확도', 'Hybrid OCR accuracy'), t('조명 편차 영향', 'Illumination-sensitive'), '98.7% (EfficientNet-B0 + PaddleOCR)'],
    ]},
    note: t('사용자 실측 확인값(로봇 팔 회전축 피펫 환경, 실데이터 직접 라벨링 · 폐루프 모터 제어 포함).', 'User-confirmed measurements on robotic-arm pipette setup with lab-labeled data and closed-loop motor control.'),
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
      { title: t('1. 배경 및 해결 과제', '1. Background & Problem'), bullets: [
        t('저대비 SEM 영상의 불명확한 경계와 밀집·응집된 미세 입자로 인해 단순 이진화만으로는 개별 입자 수와 치수를 정량화할 수 없었습니다.', 'Low-contrast SEM imagery and densely touching particles caused global thresholding to merge adjacent structures, distorting counts and sizes.'),
        t('밀집 영역에서 발생하는 과분할(Over-segmentation)을 억제하면서 재현 가능한 결정론적 계측 파이프라인이 필요했습니다.', 'Required a deterministic measurement pipeline capable of suppressing dense-cluster over-segmentation.'),
      ]},
      { title: t('2. 알고리즘 아키텍처 및 트러블슈팅', '2. Algorithm Architecture & Troubleshooting'), bullets: [
        t('CLAHE 명암 대비 보정, 적응형 이진화·morphology 후 Euclidean Distance Transform 맵에 Gaussian Smoothing과 h-minima 기반 마커 억제를 적용해 과분할을 완화하고 Marker-Controlled Watershed로 접촉 입자를 분리했습니다.', 'Applied CLAHE, adaptive thresholding, morphology, and Gaussian-smoothed Distance Transform with h-minima marker suppression to mitigate over-segmentation before Watershed separation.'),
        t('스케일바 기반 pixel-to-µm calibration으로 Feret Diameter·면적·둘레·Circularity를 산출하고, C# .NET 8 WPF MVVM으로 UI와 OpenCvSharp 엔진을 분리했습니다.', 'Implemented scale-bar pixel-to-µm calibration for Feret diameter, area, perimeter, and circularity, decoupled via C# .NET 8 WPF MVVM.'),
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
      { title: t('1. 배경 및 해결 과제', '1. Background & Problem'), bullets: [
        t('클라우드 API 사용이 제한된 보안 환경에서 계측 장비 녹화 영상의 다중 ROI 7-Segment 수치를 추출하고, 시간축 보정·검토·내보내기를 로컬에서 완결해야 했습니다.', 'Security constraints prohibited cloud APIs while requiring multi-ROI 7-segment extraction, time-axis alignment, manual review, and export from instrument videos.'),
      ]},
      { title: t('2. 4-Layer Clean Architecture 및 구현', '2. Four-Layer Clean Architecture'), bullets: [
        t('Domain·Application·Infrastructure·Presentation 4계층으로 비전/OCR 로직과 UI를 분리하고, OpenCvSharp 다중 ROI 디코딩과 Tinnci LightSVTR 로컬 ONNX Runtime 추론을 구성했습니다.', 'Separated Domain, Application, Infrastructure, and Presentation layers while integrating OpenCvSharp multi-ROI decoding and local Tinnci LightSVTR ONNX inference.'),
        t('프레임 타임스탬프 보정·redo/undo 검토 워크플로, ScottPlot 5 시계열 시각화, CSV/JSON 내보내기, .vocr 프로젝트 영속화 및 Velopack v1.0.0 자동 업데이트를 구현했습니다.', 'Implemented timestamp calibration, review/redo workflows, ScottPlot 5 time-series charts, CSV/JSON export, .vocr persistence, and Velopack v1.0.0 auto-updates.'),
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
      { title: t('1. 배경 및 해결 과제', '1. Background & Problem'), bullets: [
        t('장비 가동 중 누적되는 대용량 검사 로그에서 스테이지별 처리 시간(Tact Time)·수율·결함 패턴을 분석해야 했으며, 전체 파일 적재로 인한 메모리 급증과 UI 프리징을 방지해야 했습니다.', 'Large equipment logs had to yield stage tact times, yield, and defect patterns while avoiding full-file memory spikes and UI freezes.'),
        t('대시보드 통계와 내보낸 리포트 수치가 어긋나지 않도록 단일 집계 파이프라인이 필요했습니다.', 'Required a single aggregation path so dashboard metrics and exported reports remain identical.'),
      ]},
      { title: t('2. 핵심 구현 및 설계', '2. Core Implementation'), bullets: [
        t('컴파일 정규표현식과 비동기 ReadLine 스트리밍으로 전체 파일을 메모리에 적재하지 않고 통계 메타데이터만 점진 집계했습니다.', 'Replaced full-file loading with compiled-regex asynchronous ReadLine streaming and incremental summary aggregation.'),
        t('사분위수(IQR) 기반 처리 지연 이상치 검출로 병목 구간을 식별하고, LOT 유효성 검증·결함 재분류를 단일 집계 경로로 통합해 Excel(.xlsx)/CSV 내보내기를 구현했습니다.', 'Implemented IQR latency outlier detection for bottleneck isolation and unified LOT validation/defect reclassification for Excel (.xlsx)/CSV export.'),
        t('독립 저장소 및 재현 가능한 타이밍/메모리 로그가 없어 속도·메모리 절감률은 주장하지 않습니다.', 'No standalone repository or timing/memory benchmark log is retained, so speedup and memory percentages are omitted.'),
      ]},
    ],
    figures: [
      ['qlog_dashboard.png', t('수율 및 처리시간 대시보드', 'Yield and processing-time dashboard')],
      ['qlog_parsing_outlier.png', t('스트리밍 파싱 및 IQR 이상치 검출', 'Streaming parsing and IQR outlier detection')],
    ],
  },
  {
    title: t('LLM Alignment & Domain Fine-Tuning Research (KIIT 금상 · 은상 · KCI 2편)', 'LLM Alignment & Domain Fine-Tuning Research (KIIT Gold · Silver · 2 KCI Papers)'),
    meta: t('역할 제1저자·주도 연구 (2024–2026) | 핵심 기술 Python · PyTorch · Gemma · Llama-3 · Unsloth · SFT/DPO · QLoRA', 'Role First Author / Lead Researcher (2024–2026) | Core Python · PyTorch · Gemma · Llama-3 · Unsloth · SFT/DPO · QLoRA'),
    sections: [
      { title: t('1. Instruction-Tuned LLM DPO Alignment (2026 KIIT 하계 금상 · 제1저자)', '1. Instruction-Tuned LLM DPO Alignment (2026 KIIT Summer Gold · 1st Author)'), bullets: [
        t('Gemma-4-E2B-it에 7,000+ SFT 데이터와 ~1,200개 선호도 쌍(Chosen/Rejected)을 순차 적용하고, 200개 평가 문항에 대해 자동 매칭 및 GPT-5-mini LLM-as-a-Judge 평가를 수행했습니다.', 'Sequentially applied 7,000+ SFT examples and ~1,200 preference pairs to Gemma-4-E2B-it, then evaluated 200 prompts via automatic matching and GPT-5-mini LLM-as-a-Judge.'),
        t('자동 매칭(Base/SFT/DPO 8/15/15) 및 GPT-5-mini 종합 우세(128/3/10, 동점 59) 결과를 통해 이미 정렬된 Instruction-Tuned 모델에 대한 추가 DPO의 한계를 실증했습니다.', 'Demonstrated the limits of extra DPO on already instruction-tuned models via automatic match (8/15/15) and GPT-5-mini overall win counts (128/3/10, 59 ties).'),
      ]},
      { title: t('2. Slow-Aging LLM (2025 하계 은상) · 빅데이터 회귀(2024 추계 동상) · 환경 지원', '2. Slow-Aging LLM (2025 Summer Silver) · Regression (2024 Fall Bronze) & Lab Setup'), bullets: [
        t('저속노화 문헌 기반 JSONL Q&A 데이터셋을 구축하고 beomi/Llama-3-Open-Ko-8B를 Unsloth 4-bit(NF4) LoRA로 파인튜닝해 5문항 사용자 평가 평균 80.8% 선호를 기록했습니다(2024 추계 제1저자 빅데이터 다중 선형 회귀 MSE 0.087 동상 · KCI 2편 완주).', 'Curated slow-aging JSONL Q&A data and fine-tuned beomi/Llama-3-Open-Ko-8B via Unsloth 4-bit NF4 LoRA (80.8% 5-prompt preference; plus 2024 Fall Bronze 1st-author Multiple Linear Regression MSE 0.087 & 2 KCI papers).'),
        t('ETRI 산학(25ZD1170) 연구에서는 연구실 온디바이스 AI 실험을 위한 Jetson Orin Nano 하드웨어·AI 모델·실행 환경 세팅을 지원했습니다.', 'In ETRI project 25ZD1170, configured Jetson Orin Nano hardware, experimental AI models, and runtime environments for lab research.'),
      ]},
    ],
    figures: [
      ['llm_sft_dpo_flow.png', t('SFT → DPO 순차 정렬 및 평가 흐름', 'Sequential SFT → DPO alignment and evaluation')],
      ['llm_eval_matrix.png', t('동일 문항 기반 모델 비교 매트릭스', 'Shared-prompt model comparison matrix')],
    ],
  },
  {
    title: t('Offline RAG (dograc v0.3.3, 2026 동상) & ChwieolUp-AI', 'Offline RAG (dograc v0.3.3, 2026 Bronze) & ChwieolUp-AI'),
    meta: t('역할 단독/AI 서버 담당 | 핵심 기술 .NET 10 · WPF · FastAPI · Qdrant · Ollama · Pydantic v2 · Docker', 'Role Solo / AI Server Owner | Core .NET 10 · WPF · FastAPI · Qdrant · Ollama · Pydantic v2 · Docker'),
    sections: [
      { title: t('1. dograc v0.3.3 — Zero-Data-Egress 로컬 RAG (2026 KIIT 추계 동상)', '1. dograc v0.3.3 — Zero-Data-Egress Offline RAG (2026 KIIT Fall Bronze)'), bullets: [
        t('사내 규정·계약·특허 문서를 외부 전송 없이 질의응답·인라인 인용 감사하도록 초기 Python/Next.js 프로토타입을 네이티브 .NET 10 WPF + 비동기 FastAPI + Qdrant/PostgreSQL/SQLite 폴백으로 통합했습니다.', 'Consolidated an early Python/Next.js UI into a native .NET 10 WPF app with async FastAPI and Qdrant/PostgreSQL/SQLite fallback for zero-egress citation auditing.'),
        t('WebView2 PDF 근거 미리보기·External/Managed 서비스 오케스트레이션·Velopack 자동 업데이트를 구현하고, 50 xUnit + 68 pytest 검증 및 20문항 벤치마크(qwen2.5:7b + bge-m3)에서 트랩 거절 5/5(100%), 근거 미지원 주장 0.0%, 충실도 73.3%를 기록했습니다.', 'Implemented WebView2 PDF evidence preview, service orchestration, and Velopack auto-updates; verified with 50 xUnit + 68 pytest and 5/5 trap refusal / 0.0% unsupported claims / 73.3% faithfulness.'),
      ]},
      { title: t('2. ChwieolUp-AI — FastAPI · Ollama · Docker 서빙', '2. ChwieolUp-AI — FastAPI · Ollama · Docker Serving'), bullets: [
        t('비정형 채용 메일의 전형 명칭 변칙을 처리하기 위해 사용자 정의 전형 메타데이터 동적 주입과 근거(reason/evidence) 반환을 설계하고, Ollama think: false 강제 및 Pydantic v2 계약 검증·보수적 후처리로 Spring Boot 백엔드 연동을 구현했습니다.', 'Designed dynamic user-stage metadata injection with reason/evidence output, forced think: false, and Pydantic v2 validation for Spring Boot integration.'),
        t('Ubuntu Server 24.04 LTS에서 Docker/Docker Compose로 배포하고 19개 pytest 함수(메일 분류·칸반 추천·회고 질문·폴백)로 계약을 검증했습니다(재현 지연/정확도 벤치마크 미보유).', 'Deployed on Ubuntu Server 24.04 via Docker Compose and verified with 19 pytest functions covering classification, Kanban, reflection questions, and fallbacks.'),
      ]},
    ],
    figures: [
      ['dograc_chat_evidence.png', t('dograc 인라인 인용 및 PDF 근거 감사 UI', 'dograc inline citation & PDF audit UI')],
      ['chwieolup_ai_main.png', t('ChwieolUp-AI FastAPI·Docker 서빙 구조', 'ChwieolUp-AI FastAPI & Docker serving architecture')],
    ],
  },
  {
    title: t('Technical Summary, Publications & Credentials', 'Technical Summary, Publications & Credentials'),
    meta: t('이민우 (Minwoo Lee) · 계측·검사 비전 알고리즘 / 실시간 C++ / Edge AI R&D', 'Minwoo Lee · Metrology & Inspection Algorithms / Real-Time C++ / Edge AI R&D'),
    sections: [
      { title: t('1. 핵심 R&D 역량 요약 (Core Engineering Capabilities)', '1. Core Engineering Capabilities'), bullets: [
        t('계측 · 기하 정합: C++20/Qt6 영상 정합(7계열·6모델·12구성), HALCON 특징 백엔드 최적화, 저대비 SEM Watershed·Feret 캘리브레이션 계측.', 'Metrology & Registration: C++20/Qt6 image registration (7 families, 6 models, 12 configs), HALCON feature-backend optimization, and SEM Watershed/Feret metrology.'),
        t('실시간 C++ · 분산 설비 플랫폼: C++/MFC 검사 파이프라인 확장, Windows Named Pipe IPC·WebSocket·DLL 연동, 원자적 모델 교체 및 로그 I/O 격리(7개 호기·21대 PC 3개월 현장 운용).', 'Real-Time C++ & Systems: C++/MFC pipeline extensions, Windows Named Pipe IPC/WebSocket/DLL integration, atomic model replacement, and log I/O isolation across 7 machines (21 PCs) for 3 months.'),
        t('Edge AI · 추론 최적화: TensorRT 변환(300→80 ms, 3.75×), PatchCore C++17·비동기 타일 CUDA k-NN(28.43× 가속, 0.9833 AUROC), 로컬 ONNX Runtime 및 Zero-Data-Egress RAG.', 'Edge AI & Optimization: TensorRT deployment (300→80 ms, 3.75×), PatchCore C++17 + async tiled CUDA k-NN (28.43× speedup, 0.9833 AUROC), local ONNX Runtime, and offline RAG.'),
      ]},
    ],
    table: { title: t('2. 주요 프로젝트 및 정량 성과 요약 (Project & Benchmark Summary)', '2. Project & Benchmark Summary'), headers: [t('프로젝트', 'Project'), t('핵심 아키텍처 및 구현', 'Architecture & Implementation'), t('주요 성과', 'Measured Result')], rows: [
      ['AlignmentLab', t('C++20/Qt6 7계열·6모델·12구성·3보정 경로', 'C++20/Qt6 7 families, 6 models, 12 configs'), t('합성 4096² Local Warp p50 5.80 ms', 'Synthetic 4096² Local Warp p50 5.80 ms')],
      ['UniversalAVI SW', t('불변 Capture Outbox · 단계적 시그니처 해제 · 비동기 HALCON · ResultLog 안정화', 'Crash-safe Capture Outbox, COMPARE→ENFORCE rollout, async HALCON, ResultLog stability'), t('HALCON 지연 41%↓(76.3→44.8 ms) · 스레드·BMP 장애 해결', 'HALCON -41% (76.3→44.8 ms), thread & BMP crashes fixed')],
      ['Vision Platform', t('Named Pipe IPC · WebSocket · HDBSCAN/KDE · DINOv2/v3', 'Named Pipe IPC, WebSocket, HDBSCAN/KDE, DINOv2/v3'), t('7개 호기(21대 PC) 3개월 현장 운용 · UI 프리징 해소', '7 machines (21 PCs) 3-mo live · UI-freeze zero')],
      ['PatchCore Edge AI', t('ONNX/TensorRT C++17 · Coreset · 비동기 타일 CUDA', 'ONNX/TensorRT C++17, Coreset, async tiled CUDA'), t('MVTec 15종 0.9833 AUROC · bottle 28.43× · 4,000프레임', '15-cat 0.9833 AUROC · bottle 28.43× · 4,000 frames')],
      ['Micro-Pipette OCR', t('YOLO 크롭 + EfficientNet-B0·PaddleOCR + TensorRT + 폐루프 모터 제어', 'YOLO Crop + EfficientNet-B0/PaddleOCR + TensorRT + Motor Control'), t('정확도 98.7% · 300→80 ms (73.3%↓, 3.75×)', '98.7% accuracy · 300→80 ms (73.3%↓, 3.75×)')],
      ['SEM & VideoOCR', t('CLAHE·Watershed·Feret 계측 / 4-Layer 로컬 ONNX OCR', 'CLAHE/Watershed/Feret / 4-Layer local ONNX OCR'), t('51 xUnit (L1–L5 F1>0.70) / 18 xUnit · Velopack v1.0.0', '51 xUnit (L1–L5 F1>0.70) / 18 xUnit · Velopack v1.0.0')],
      ['LLM & Offline RAG', t('Gemma SFT·DPO / Llama-3 LoRA / dograc 로컬 RAG', 'Gemma SFT/DPO, Llama-3 LoRA, dograc Offline RAG'), t('2026 금상 (200문항) / 트랩 거절 5/5 (환각 0.0%)', '2026 Gold (200-sample) / 5/5 trap refusal (0.0% halluc.)')],
    ]},
    extraSection: {
      title: t('3. 학술 성과 · 학력 및 자격 (Publications, Awards & Credentials)', '3. Publications, Awards & Credentials'),
      bullets: [
        t('KCI 등재 논문 2편: 2026.10 한국정보기술학회논문지 Vol.24 No.10 (제1저자) · 2025.04 Vol.23 No.4 (제2저자).', '2 KCI Journal Publications: Oct 2026 Journal of KIIT Vol. 24 No. 10 (1st Author) & Apr 2025 Vol. 23 No. 4 (2nd Author).'),
        t('학술대회 수상: 2026 KIIT 하계 금상(제1저자 · DPO) · 2025 KIIT 하계 은상(제1저자 · Llama-3 LoRA) · 2026/2025/2024 KIIT 추계 동상(로컬 RAG · 학습플랫폼 · 회귀분석 MSE 0.087).', 'KIIT Conference Awards: 2026 Summer Gold (1st Author, DPO), 2025 Summer Silver (1st Author, Llama-3 LoRA), 2026/2025/2024 Fall Bronze (Offline RAG / Campus Timer / Regression MSE 0.087).'),
        t('학력·자격·어학: 국립금오공과대학교 컴퓨터공학과 학사(3.86/4.5, 2027.02 예정) · 정보처리기사 · 빅데이터분석기사 · ADsP · TOEIC Speaking IH(140) · 육군 병장 만기전역.', 'Education & Certs: B.S. Computer Engineering, Kumoh National Institute of Technology (3.86/4.5, Exp. Feb 2027) · Engineer Info Processing · Big Data Analysis · ADsP · TOEIC Speaking IH (140).'),
      ],
    },
  },
];

const localize = (value, lang) => typeof value === 'string' ? value : value[lang];
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const renderTable = (table, lang) => table ? `<section class="result"><h2>${esc(localize(table.title, lang))}</h2><table><thead><tr>${table.headers.map((x) => `<th>${esc(localize(x, lang))}</th>`).join('')}</tr></thead><tbody>${table.rows.map((row) => `<tr>${row.map((x) => `<td>${esc(localize(x, lang))}</td>`).join('')}</tr>`).join('')}</tbody></table></section>` : '';
const renderFigures = (figures, lang) => figures ? `<div class="figures count-${figures.length}">${figures.map(([name, caption, wide]) => `<figure class="${wide ? 'wide' : ''}"><img src="${asset(name)}"><figcaption>${esc(localize(caption, lang))}</figcaption></figure>`).join('')}</div>` : '';

const renderPage = (project, lang, index) => {
  const extra = project.extraSection ? `<section style="margin-top:3.5mm"><h2>${esc(localize(project.extraSection.title, lang))}</h2><ul>${project.extraSection.bullets.map((x) => `<li>${esc(localize(x, lang))}</li>`).join('')}</ul></section>` : '';
  const body = project.registry
    ? `<table class="registry"><thead><tr><th>${lang === 'ko' ? '프로젝트 / 영역' : 'Project / Area'}</th><th>${lang === 'ko' ? '확인된 수치 및 구현 사실' : 'Verified result or implementation'}</th><th>${lang === 'ko' ? '증빙 등급' : 'Evidence tier'}</th><th>${lang === 'ko' ? '비고 / 다음 액션' : 'Next action'}</th></tr></thead><tbody>${project.registry.map((row) => `<tr>${row.map((x) => `<td>${esc(localize(x, lang))}</td>`).join('')}</tr>`).join('')}</tbody></table>`
    : `${project.sections.map((section) => `<section><h2>${esc(localize(section.title, lang))}</h2><ul>${section.bullets.map((x) => `<li>${esc(localize(x, lang))}</li>`).join('')}</ul></section>`).join('')}${project.flow ? `<div class="flow">${project.flow.map((x, i) => `<div>${esc(x).replace('\n', '<small>')}</small></div>${i < project.flow.length - 1 ? '<span>→</span>' : ''}`).join('')}</div>` : ''}${renderTable(project.table, lang)}${extra}${renderFigures(project.figures, lang)}`;
  return `<article class="page"><div class="content"><header><h1>${esc(localize(project.title, lang))}</h1><p>${esc(localize(project.meta, lang))}</p></header>${body}${project.note ? `<aside>${esc(localize(project.note, lang))}</aside>` : ''}</div><footer><span>${lang === 'ko' ? '이민우 (Minwoo Lee)' : 'Minwoo Lee'} · Technical R&amp;D Portfolio</span><span>Page ${index + 1} / ${projects.length}</span></footer></article>`;
};

const css = `
*{box-sizing:border-box} @page{size:A4;margin:0} html,body{margin:0;padding:0;background:#ddd;font-family:'Gothic A1','Noto Sans KR','Malgun Gothic',Arial,sans-serif;color:#111;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{position:relative;width:210mm;height:297mm;padding:14mm 17mm 16mm;background:#fff;page-break-after:always;overflow:hidden}.page:last-child{page-break-after:auto}.content{height:260mm;overflow:hidden}
header{border-bottom:.45mm solid #111;padding-bottom:2mm;margin-bottom:3.8mm}h1{margin:0;font-size:14.5pt;line-height:1.2;letter-spacing:-.03em}header p{margin:1.2mm 0 0;font-size:7.6pt;line-height:1.45;color:#444}
section{margin:0 0 3.5mm}h2{margin:0 0 1.8mm;padding-bottom:.8mm;border-bottom:.2mm solid #aaa;font-size:9.8pt;line-height:1.25}ul{margin:0;padding-left:4.4mm}li{margin:0 0 1.15mm;font-size:8.35pt;line-height:1.48;color:#222}
table{width:100%;border-collapse:collapse;font-size:7.6pt;line-height:1.38}th{padding:1.6mm 1.5mm;text-align:left;border-top:.4mm solid #111;border-bottom:.35mm solid #111;background:#f5f5f5;font-weight:800}td{padding:1.45mm 1.5mm;border-bottom:.18mm solid #bbb;vertical-align:top}.registry{font-size:7.1pt}.registry th,.registry td{padding:1.35mm 1.25mm}
.figures{display:grid;grid-template-columns:1fr 1fr;gap:3mm;margin-top:3mm;align-items:start}.figures .wide{grid-column:1/-1}
figure{margin:0;padding:1.5mm;border:.18mm solid #bbb;background:#fff;break-inside:avoid}
figure img{width:100%;height:auto;max-height:46mm;object-fit:contain;display:block}
.figures.count-1 figure img,.figures .wide img{max-height:54mm}
.figures.count-3 figure:not(.wide) img{max-height:36mm}
.figures.count-4 figure img{max-height:35mm}
figcaption{padding-top:1.1mm;margin-top:1.1mm;border-top:.18mm solid #ddd;text-align:center;font-size:6.9pt;color:#555}
aside{margin-top:3mm;padding:1.8mm 0;border-top:.18mm solid #ccc;border-bottom:.18mm solid #ccc;background:transparent;font-size:7.2pt;line-height:1.45;color:#555}
.flow{display:grid;grid-template-columns:1fr auto 1fr auto 1fr auto 1fr;gap:2mm;align-items:center;margin:4mm 0}.flow div{padding:3.2mm 2mm;border:.25mm solid #777;text-align:center;font-size:7.6pt;font-weight:750}.flow small{display:block;margin-top:1mm;font-size:6.7pt;font-weight:450;color:#555}.flow span{text-align:center;color:#555}
footer{position:absolute;left:17mm;right:17mm;bottom:8mm;display:flex;justify-content:space-between;padding-top:2mm;border-top:.18mm solid #aaa;font-size:6.8pt;color:#666}
`;

const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--allow-file-access-from-files', '--disable-gpu'] });
try {
  for (const lang of ['ko', 'en']) {
    const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Gothic+A1:wght@400;500;600;700;800&display=swap" rel="stylesheet"><style>${css}</style></head><body>${projects.map((project, index) => renderPage(project, lang, index)).join('')}</body></html>`;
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
