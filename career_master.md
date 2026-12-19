# Career Master — 이민우 / Minwoo Lee

- Last updated: 2026-12-11
- Status: Master source of truth for portfolio, Korean resume, English resume, and technical portfolio
- Primary source: active files under `src/`
- Metric policy: never promote an unverified number; use `[수치 입력 필요]` when evidence is missing
- Confidentiality: do not disclose internal source code, API specifications, equipment identifiers, or raw production data from Synapse Imaging

## 1. Contact

- Name: 이민우 / Minwoo Lee / Lee Min-woo
- Email: minwoo1119@naver.com
- GitHub: https://github.com/minwoo1119
- Blog: https://lmw1119.tistory.com
- LinkedIn: https://linkedin.com/in/sksmsalsndi
- Portfolio: https://minwoo1119.github.io/its-minu
- Location: South Korea
- Phone: `[정보 입력 필요]`

## 2. Target Roles

1. Metrology & Inspection Algorithm Engineer
   - Target domains: semiconductor and battery inspection, dimensional metrology, industrial machine vision
   - Target companies: KLA, ASML, Applied Materials, Onto Innovation, Carl Zeiss, and specialized metrology vendors
2. Real-Time Vision / Image Processing Software Engineer
   - Target domains: defense R&D, semiconductor equipment, industrial vision systems
3. Edge AI / Inference Optimization Engineer
   - Target domains: ONNX, TensorRT, quantization, C++ inference runtime, AI accelerators, robotics
4. Computer Vision / Sensor Fusion R&D Engineer
   - Target domains: 2D/3D perception, low-contrast and noisy imagery, ROS 2

## 3. Positioning Statements

### Korean — Primary

산업용 계측·검사 환경에서 영상처리와 치수 계측 알고리즘을 C++/Windows 실시간 소프트웨어로 구현하고, 장비 연동과 AI 추론 최적화까지 연결하는 R&D 엔지니어입니다. 기존 C++/MFC 검사 실행 경로를 분석해 ROI 판정과 결과 데이터 구조를 확장했으며, OpenCV 기반 입자 분할·캘리브레이션 계측과 ONNX Runtime·TensorRT 추론 최적화를 수행했습니다.

### English — Primary

R&D engineer implementing image-processing and dimensional-metrology algorithms in real-time C++/Windows inspection software. Experienced in extending legacy C++/MFC inspection pipelines, calibration-based quantitative image analysis, equipment integration, multithreaded reliability, and optimized ONNX Runtime/TensorRT inference.

### Korean — Edge AI Variant

산업용 Vision 문제를 데이터·모델 실험에서 끝내지 않고 ONNX/TensorRT 런타임, Windows 장비 연동, 운영 배포까지 연결합니다. YOLO·CNN·OCR 실시간 영상 인식 처리시간을 300ms에서 80ms로 단축했으며, PatchCore ONNX/TensorRT C++17·CUDA 런타임과 MVTec AD 15개 범주 제어 벤치마크를 완료했습니다.

### English — Edge AI Variant

Edge AI engineer connecting vision-model development to ONNX/TensorRT runtimes, Windows equipment integration, and operational deployment. Reduced real-time YOLO/CNN/OCR video-recognition processing from 300ms to 80ms and completed a hash-traced PatchCore ONNX/TensorRT C++17 + CUDA runtime with controlled evaluation across all 15 MVTec AD categories.

## 4. Core Technical Skills

### Metrology & Image Processing

- OpenCV / OpenCvSharp
- Geometric image registration: Translation, Rigid, Similarity, Anisotropic, Affine, Homography
- SIFT feature matching, normalized DLT, contour alignment, Multi-Edge and Chamfer matching
- ROI coordinate transformation, local rectification, and full-image rectification
- CLAHE, Otsu thresholding, morphology
- Distance Transform, Watershed segmentation
- Feret Diameter, area, perimeter, circularity, calibrated geometric measurement
- ROI processing, multi-ROI pipelines, low-contrast and aggregated-particle analysis
- HALCON planar matching and feature extraction; externally published claims must remain within the documented implementation and benchmark scope

### Real-Time C++ / Windows Inspection Software

- C++, C++17/20, MFC, Win32, Visual Studio
- Legacy inspection-flow analysis and backward-compatible feature extension
- Multithreading, object lifetime analysis, heap-corruption diagnostics
- Windows Named Pipe IPC and DLL interfaces
- C#, .NET, WPF, Clean Architecture

### Vision AI & Inference Optimization

- Python, PyTorch, YOLO, Custom CNN, PaddleOCR
- ONNX, ONNX Runtime, TensorRT
- PatchCore, EfficientAD feasibility analysis
- Feature Bank, Memory Bank, Coreset Sampling
- HDBSCAN, Gaussian KDE, PCA, similarity search
- DINOv2, DINOv3, CNN encoders, GOOD/NG classification heads

### Systems & AI Platform Integration

- Python equipment-client TUI
- WebSocket, REST API, FastAPI, Windows IPC
- Integrity-checked atomic model replacement and crash recovery
- Large-file streaming and thread-isolated log processing
- Docker, Ubuntu, SQLite, PostgreSQL, Qdrant, Ollama
- Velopack and GitHub Actions release automation

## 5. Professional Experience

### Synapse Imaging — Vision Software R&D Engineer

- Period: 2026.07–Present
- Location: South Korea
- Domain: Industrial Machine Vision Software & Vision Intelligence Platform
- Stack: C++20, C++, Qt6, MFC, OpenCV, HALCON, Windows, Multithreading, Debugging, Python, C#, WebSocket, Windows IPC, HDBSCAN, Gaussian KDE, DINOv2/v3

#### Korean master bullets

- C++20·Qt6 기반 영상 정합 연구 워크벤치에서 7개 알고리즘 계열, 6개 기하 변환 모델, 12개 정합 구성과 ROI 좌표·국소·전체 보정 3개 경로를 통합했습니다.
- 등록과 보정을 분리한 Qt 비종속 보정 코어를 설계하고, 합성 4096×4096 float 영상의 500×400 ROI 조건에서 Local Warp p50 5.80 ms를 기록했습니다(워밍업 5회·측정 30회, registration·GUI·I/O 제외). 동일 조건의 자체 scalar Full Warp p50 1,041 ms 대비 약 179배 짧았지만, 이는 생산 Tact Time 개선 수치가 아닙니다.
- 카메라 모듈 외관 검사 SW(UniversalAVI)에서 양품 조건 ROI 검사, 재시작 복구 가능한 파일 기반 불변 Capture Outbox, 단계적 시그니처 해제(COMPARE→SIMULATE→ENFORCE) 및 Vision IPC 시그니처 로드(LOAD_MODEL)를 구현했습니다.
- Teaching Core 2.1(FeatureSet v3) 어댑터 전환 및 HALCON 백엔드 최적화(Region 공유·Compose3 일괄 처리)로 특징 추출 지연을 41% 단축(p50 76.3→44.8 ms)하고, OFF/SIMULATE 계산을 작업 큐 워커로 비동기 분리해 검사 택타임을 보호했습니다.
- Variation 분리 로깅, ResultLog 저장 스레드 수명·예외 처리 개선, 스레드별 사이클 상태 분리(PR #34), 마스크 BMP 버퍼 오버런 및 MEDIA_GEOMETRY_MISMATCH Crop 보정을 수행했습니다.
- WebSocket·Windows Named Pipe IPC, 모델 무결성 검증, 원자적 교체, 장애 복구 및 대용량 스트리밍을 구현하고 로그 I/O를 별도 스레드로 분리해 설비 Client UI 프리징을 해결했습니다. 현재 7개 검사 호기, 총 21대 PC가 연결되어 3개월째 현장 설비에서 운용 중입니다.
- C# 기반 HDBSCAN·Gaussian KDE 결함 분포 분석, 핫스팟 시각화, ROI Workbench와 검사 SW DLL 연동을 구현했습니다. 분석 데이터 규모와 검증 지표는 `[수치 입력 필요]`입니다.
- DINOv2·DINOv3·CNN Encoder 관리, 임베딩 생성, GOOD/NG 분류 Head 학습·평가, PCA·유사 이미지 검색 및 Experiment Lab을 운영용 임베딩 레시피까지 연결했습니다. Experiment Lab의 현장 데이터 기반 정량 비교는 진행 중이며 아직 성능 수치를 공개하지 않습니다.

#### English master bullets

- Architected a C++20/Qt6 image-registration research workbench integrating seven algorithm families, six geometric transformation models, 12 registration configurations, and three correction paths: ROI-coordinate, local-warp, and full-warp correction.
- Decoupled registration from a Qt-independent correction core and recorded 5.80 ms median Local Warp on a synthetic 4096×4096 float frame with a 500×400 ROI (5 warm-ups, 30 measured runs; registration, GUI, and I/O excluded). This was approximately 179× shorter than the custom scalar Full Warp median of 1,041 ms under the same condition, not a production tact-time claim.
- Built good-condition ROI inspection, a crash-safe file-based Capture Outbox, staged signature enforcement (COMPARE → SIMULATE → ENFORCE), and Vision IPC signature loading (LOAD_MODEL) in UniversalAVI (C++/MFC).
- Integrated Teaching Core 2.1 (FeatureSet v3), cut HALCON feature latency by 41% (p50 76.3 → 44.8 ms) via Region sharing and Compose3 batching, and offloaded OFF/SIMULATE work to async worker queues to protect inspection tact time.
- Added separated Variation logging, stabilized ResultLog persistence threads, isolated per-thread cycle state (PR #34), and resolved mask BMP buffer overruns and MEDIA_GEOMETRY_MISMATCH crop rejections.
- Implemented WebSocket and Windows Named Pipe IPC, integrity-checked atomic model replacement, crash recovery, and large-file streaming; eliminated equipment-client UI freezes by isolating log I/O. The platform currently connects seven inspection machines and 21 PCs and has operated on production equipment for three months.
- Built C# HDBSCAN/Gaussian KDE defect-distribution analytics, hotspot visualization, an ROI Workbench, and inspection-software DLL integration; dataset scale and validation metrics: `[수치 입력 필요]`.
- Connected DINOv2/DINOv3/CNN encoder management, embedding generation, GOOD/NG head training and evaluation, PCA/similarity search, and Experiment Lab runs to operational embedding recipes; field-data performance evaluation remains in progress and no quantitative result is claimed yet.

#### Keywords covered

`C++20`, `Qt6`, `OpenCV`, `HALCON`, `image registration`, `homography`, `geometric correction`, `ROI rectification`, `C++`, `MFC`, `industrial inspection`, `machine vision`, `multithreading`, `debugging`, `Windows IPC`, `equipment integration`, `defect analytics`, `DINOv2`, `DINOv3`, `model deployment`

## 6. Professional Projects

### 6.1 Synapse AlignmentLab — Geometric Image Registration & ROI Alignment

- Period: `[기간 확인 필요]`–Present
- Status: Research and validation in progress; production deployment is not claimed
- Role: Current-company Vision R&D; exact team composition and individual ownership boundaries require confirmation before external publication
- Stack: C++20, Qt6 Widgets, OpenCV, HALCON, Visual Studio/MSBuild, Windows x64

#### Background / Problem

- Camera installation, height, seating, and machine-to-machine variation can introduce translation, rotation, scale, affine, and perspective differences between inspection images.
- Misaligned ROI geometry can cause an inspection region to cover the wrong pixels, increasing over-inspection and under-inspection risk.
- The research objective is to compare image-registration and correction strategies; it is not documented as completed defect-judgment production software.

#### Architecture / Implementation

- Integrated seven algorithm families across 12 selectable registration configurations: SIFT feature matching, Four-Corner Homography, HALCON Planar Matching, Contour Homography, Multi-Edge Homography, Edge Chamfer Homography, and SIFT with edge refinement.
- Supported six transformation models: Translation (2 DOF), Rigid (3), Similarity (4), Anisotropic (4), Affine (6), and Homography (8, normalized DLT).
- Implemented SIFT matching with KNN, Lowe ratio 0.75, mutual checking, spatially distributed feature selection, model-specific robust consensus, and an approximately 25% automatic holdout when enough matches are available. The holdout is an internal consistency check, not independent ground truth.
- Designed Multi-Edge registration around LSD segments, Sobel orientation, Euclidean distance transform, spatial-grid sampling, symmetric Chamfer distance, direction penalty, and coordinate descent over eight homography parameters.
- Decoupled registration from correction and cached the estimated homography for three correction modes: ROI coordinate transformation, ROI local rectification, and full-image rectification.
- Designed the correction engine without a Qt dependency for future integration with native C++/MFC inspection software; preserved ring/hole ROI geometry and avoided overwriting source images or ROI definitions.
- Restricted local correction to the required ROI bounding box and source window, with explicit Complete, Partial, FullyOutside, and Invalid boundary states.

#### Document-Reported Validation

- Benchmark record: Windows Release x64, synthetic 4096×4096 float single-channel image, 500×400 ROI, approximately 3° rotation plus translation and weak perspective, 5 warm-up runs and 30 measured runs.
- ROI Geometry: p50 0.0004 ms, p95 0.0005 ms, zero processed pixels, estimated major allocation 64 B.
- ROI + Local Mask: p50 0.060 ms, p95 0.113 ms, 219,632 processed pixels, estimated major allocation 219,696 B.
- Local Warp: p50 5.80 ms, p95 6.25 ms, 200,000 processed pixels, estimated major allocation 1,200,064 B.
- Custom scalar C++ Full Warp: p50 1,041 ms, p95 1,128 ms, 16,777,216 processed pixels, estimated major allocation 83,886,080 B.
- Under this synthetic correction-only condition, Local Warp took approximately 1/179 of the custom Full Warp time, processed 1.19% of the frame pixels, and reduced estimated major allocation from about 80 MiB to 1.14 MiB.
- A separate 2048×1536 float baseline recorded approximately 107–111 ms for the custom C++ rectifier, 17–21 ms for OpenCV `warpPerspective` with one thread, and approximately 4 ms with 16 threads. This separate condition demonstrates the importance of optimized baselines and must not be merged into the 4096×4096 comparison.
- The development record also reports 96.6 ms registration on a 640×480 synthetic GUI test, but this is not a production throughput or end-to-end inspection result.

#### Evidence Status / Limitations

- Evidence source: `Synapse_AlignmentLab_Portfolio.md`, dated 2026-12-11, which reports a static source audit and existing development records associated with commit `6be02326b1d4cc281561bbb8c26cb58ff16099f2` and PR #30.
- The audit bundle currently available for this career master does not contain the referenced ZIP/repository, raw benchmark logs, `docs/IMPLEMENTATION_STATUS.md`, or reproducible benchmark command. Results are therefore Tier B document-reported evidence, not independently rerun Tier A evidence.
- Multi-Edge appeared visually strongest on one metal-module case; this is a single observation and must not be presented as a general algorithm ranking.
- Current holdout validation is not an independent ground-truth accuracy test.
- Actual multi-machine/product accuracy, over-/under-inspection impact, production tact time, full Windows GUI revalidation, and Universal Vision integration remain unverified or future work.
- Company/project name, UI screenshots, internal timing comparisons, and implementation details require public-disclosure approval before publication. Use `Industrial Vision Alignment R&D` and omit UI captures when approval is unavailable.

### 6.2 Industrial Vision Software Development & Reliability

- Period: 2026.07–Present
- Status: Mixed — ROI and logging implemented; heap diagnostics and anomaly-detection evaluation in progress
- Role: C++/MFC inspection-software feature development, data structure, and reliability

#### Background / Problem

- Region-specific good-condition rules had to be introduced without disrupting the legacy inspection pipeline or decision consistency.
- Variation outcomes were not isolated in the result structure, limiting traceability and post-analysis.
- Intermittent heap corruption and abnormal termination were observed around multithreaded result persistence.
- Deep-learning anomaly detection needed evaluation under production latency, memory, and operational constraints.

#### Architecture / Implementation

- Traced ROI decision branches, inspection execution order, aggregation, and persistence paths.
- Integrated configurable good-condition ROI decisions into the existing C++/MFC flow.
- Added dedicated Variation fields and updated logging without breaking existing consumers.
- Investigated memory ownership, object lifetimes, allocation/deallocation boundaries, and inter-thread handoffs.
- Compared EfficientAD and PatchCore feature extraction, memory characteristics, and anomaly scoring.

#### Result

- Implemented crash-safe Capture Outbox, staged COMPARE→SIMULATE→ENFORCE signature rollout, good-condition ROI/Variation logging, ResultLog thread stabilization, and HALCON feature-backend optimization (-41%, p50 76.3→44.8 ms) with async worker offloading in UniversalAVI.

### 6.3 Industrial Vision Intelligence Platform

- Period: 2026.08–Present
- Status: Implemented scope described below; platform operation continues
- Role: Full-stack development across Monitoring, Teaching, Engineering, equipment Client, server, and AI Worker components

#### Background / Problem

- Distributed inspection machines required manual health checks, model deployment, and image/log collection.
- Factory PCs faced network interruption, unexpected shutdown, large-file transfer, and UI blocking risks.
- Log analysis, defect-distribution analysis, and AI experimentation were fragmented across tools.

#### Architecture / Implementation

- Connected Vision inspection SW, Python equipment Client, server, and AI Worker through Windows Named Pipe IPC, DLL, WebSocket, and REST APIs.
- Implemented integrity verification, atomic model replacement, crash recovery, auto-updates, and disk-based streaming.
- Integrated the C# WPF Q-Log Analyzer and isolated heavy log processing from display rendering.
- Built HDBSCAN/Gaussian KDE defect clustering, density analysis, hotspot visualization, ROI Workbench, and signature validation.
- Built DINOv2/v3/CNN encoder registration, automated embedding, GOOD/NG head training/evaluation, PCA, similarity search, Experiment Lab matrix runs, config cloning, and embedding-recipe deployment.

#### Result

- Eliminated the known client UI-freeze condition through thread isolation.
- Established atomic model deployment, recovery, and large-file streaming flows.
- Connected defect analysis and AI experimentation to operational embedding recipes.
- Connected seven inspection machines with three PCs each (21 PCs total) and sustained three months of field-equipment operation.
- File-volume, transfer-latency, model-count, and dataset-scale measurements remain unavailable.

## 7. Core R&D Projects

### 7.1 Micro-Pipette Detection & OCR System

- Period: 2025.05–2026.02
- Context: Undergraduate vision research project
- Stack: Python, YOLO, Custom CNN, PaddleOCR, OpenCV, ONNX Runtime, TensorRT

#### Problem

- A robotic arm axis rotated to swap micro-pipettes in front of the camera, requiring real-time detection of moving pipettes alongside reflections, curved-window distortion, and lighting shifts.
- The original inference path (300 ms) exceeded real-time response targets, and volume adjustment required closed-loop motor control.

#### Design and Implementation

- Collected and manually labeled real laboratory image data to train a YOLO detector that locates and crops the moving pipette ROI.
- Trained an EfficientNet-B0-based OCR model on collected lab data, and combined it in a hybrid pipeline with PaddleOCR to overcome illumination variations.
- Exported models from PyTorch to ONNX and compiled TensorRT engines to cut per-frame digit-readout latency (300 ms → 80 ms), ensuring responsive closed-loop motor control convergence (`target - current` error).

#### Verified Result

- Achieved **98.7% OCR accuracy** via the hybrid EfficientNet-B0 + PaddleOCR pipeline (user-confirmed).
- Reduced measured processing latency from 300 ms to 80 ms, a 73.3% reduction and 3.75× speedup (user-confirmed).

#### English resume bullet

- Engineered a YOLO, EfficientNet-B0 + PaddleOCR hybrid recognition (98.7% accuracy) and closed-loop motor-control system for moving robotic-arm pipettes, cutting TensorRT latency from 300 ms to 80 ms (73.3%↓, 3.75×).

### 7.2 SEM Particle Analyzer

- Period: 2026.08–2026.09
- Role: Vision Software Developer
- Stack: C#, .NET 8, WPF, OpenCvSharp, Watershed, Distance Transform, CLAHE, ScottPlot

#### Problem

- Low-contrast SEM images and touching/aggregated particles made direct thresholding insufficient for dimensional analysis.

#### Design and Implementation

- Applied CLAHE and threshold/morphology preprocessing.
- Separated touching particles with Distance Transform and Watershed.
- Computed calibration-based area, perimeter, Feret Diameter, and circularity metrics.
- Built a WPF analysis interface and quantitative plots.

#### Repository Validation

- Current source defines 51 xUnit test methods and 59 executable cases; the latest repository handoff records 59/59 passing.
- The deterministic L1–L5 synthetic suite contains five images and 18 ground-truth objects, with an overall Macro F1 acceptance threshold above 0.70.
- A persisted TRX report and real-SEM dataset benchmark are still required before claiming external measurement accuracy.

### 7.3 VideOCR — Video-Based 7-Segment OCR Tool

- Period: 2026.08–2026.11
- Scope: Solo project
- Stack: .NET 10, WPF, OpenCvSharp, Tinnci LightSVTR, ONNX Runtime, ScottPlot 5, Velopack

#### Problem

- Video-recorded instrument displays required multi-ROI extraction, local OCR, temporal correction, review, and reproducible export without cloud APIs.

#### Design and Implementation

- Designed a four-layer Domain/Application/Infrastructure/Presentation architecture.
- Implemented multi-ROI video decoding, local ONNX OCR, time correction, record review, plotting, CSV/JSON export, and `.vocr` project persistence.
- Automated win-x64 packaging and GitHub Releases updates with Velopack.

#### Repository Metrics

- 18 xUnit unit/integration test groups.
- 100% local ONNX processing with multi-ROI support.
- Velopack v1.0.0 win-x64 release pipeline.

### 7.4 Q-Log Analyzer & Vision System Utilities

- Period: 2026.07–2026.08
- Role: Vision Software R&D Engineer
- Stack: C#, WPF, Regex, IQR, data visualization, Excel/CSV export

#### Problem

- High-volume inspection logs required fast parsing, outlier filtering, consistent yield/latency aggregation, and report generation.

#### Design and Implementation

- Built regex-based streaming parsing and IQR outlier detection.
- Unified defect reclassification and LOT validation so dashboards and exported reports share one aggregation path.
- Visualized algorithm processing time, yield, and defect patterns.

#### Evidence Status

- Streaming parsing, IQR outlier filtering, shared aggregation, and Excel/CSV export are supported by implementation descriptions and screenshots.
- No independent Q-Log repository or reproducible timing/memory benchmark was found; no parsing-speed or memory-reduction percentage is claimed.

### 7.5 PatchCore-Based Visual Anomaly Detection

- Period: 2026 — research benchmark completed; manuscript/reporting in progress
- Scope: Personal R&D project
- Stack: Python, PyTorch, PatchCore, ONNX, TensorRT, C++17, CUDA, Jetson Orin Nano

#### Problem

- Industrial defects are scarce, making normal-only anomaly detection valuable, while PatchCore memory and runtime costs complicate edge deployment.

#### Implemented Scope

- Pretrained CNN intermediate-feature extraction.
- Normal-feature Memory Bank construction.
- Coreset Sampling for feature-storage optimization.
- Hash-traced ONNX/TensorRT C++ runtime with CUDA nearest-neighbor backends and stage-level profiling.
- Controlled FP32/FP16/INT8, coreset-ratio, backend, system-stage, 15-category, and sustained-run experiments.

#### Repository-Reported Results — Raw Artifact Archive Required

- Across all 15 MVTec AD categories: macro image AUROC 0.983314, macro pixel AUROC 0.979761, mean end-to-end latency 574.334 ms, and mean throughput 1.991 images/s.
- On the controlled bottle backend matrix, asynchronous tiled CUDA reduced exact-search latency by 35.70× and end-to-end latency by 28.43× versus CPU while preserving the recorded AUROC.
- A 4,000-frame, 33.94-minute sustained run recorded 1.964 images/s, p95 pipeline interval 517.845 ms, and maximum GPU temperature 63.906°C without degradation under the preregistered criterion.
- The repository contains frozen reports and SHA-256 evidence manifests, but the gitignored raw `results/` artifact store must be retained for independent reproduction.

#### Explicit Exclusion

- Do not claim the inactive legacy values 14.3 ms, 69.9 FPS, or 99.0% AUROC; they do not match the controlled repository reports.

### 7.6 Offline RAG Platform for Document Question Answering — dograc v0.3.3

- Period: 2026.07–2026.11
- Scope: Solo systems and AI project
- Stack: .NET 10, WPF, FastAPI, PostgreSQL, Qdrant, Ollama, SQLite, WebView2, Velopack

#### Problem

- Internal regulations, contracts, patents, and technical documents required local question answering without cloud data egress and with evidence-level auditability.

#### Design and Implementation

- Consolidated an earlier Python/Next.js interface into a native WPF desktop application.
- Built an async FastAPI RAG backend, Docker services, and SQLite/local fallback.
- Implemented inline citations, evidence audit, PDF preview, External/Managed service orchestration, and auto-updates.

#### Repository Metrics

- 50 xUnit and 68 pytest tests.
- Zero Data Egress architecture.
- Local 20-query benchmark: 5/5 trap-question refusal, 0.0% unsupported-claim rate, and 73.3% faithfulness, using three policy PDFs and qwen2.5:7b + BAAI/bge-m3.

### 7.7 ChwieolUp-AI

- Period: 2026.05–2026.06
- Role: AI Engineer / AI-server owner in a team project
- Stack: Python, FastAPI, Ollama, Gemma, Pydantic v2, Docker, Ubuntu Server 24.04

#### Problem

- Recruitment emails contained irregular stage names and unstructured text, while the Spring Boot backend required stable structured responses.

#### Design and Implementation

- Built email-stage classification, Kanban movement recommendations, and role-specific retrospective-question generation.
- Enforced JSON output through Pydantic v2 schemas and deployed the service with Docker on Ubuntu Server.

#### Repository Validation

- The service forces `think: false`, validates request/response contracts with Pydantic v2, and applies conservative post-processing and user-confirmation rules.
- The current repository defines 19 pytest functions covering mail-stage classification, Kanban recommendations, retrospective questions, and schema-preserving fallbacks.
- No reproducible latency, classification-accuracy, or schema-success benchmark is present; no percentage is claimed.

### 7.8 Instruction-Tuned LLM DPO Alignment Research

- Period: 2025.03–2026.06
- Stack: Python, PyTorch, Gemma, Unsloth, SFT, DPO, QLoRA, Hugging Face

- Applied SFT and DPO sequentially to Gemma-4-E2B-it using 7,000+ SFT examples and approximately 1,200 preference pairs, then evaluated 200 samples through automatic matching and GPT-5-mini LLM-as-a-Judge criteria.
- Won the 2026 KIIT Summer Conference Gold Award and the 2025 KIIT Fall Conference Silver Award across related research work.
- The empirical result found marginal differences on most criteria and stronger base-model results for fluency, helpfulness, and overall quality, demonstrating the limits of applying DPO to an already aligned instruction-tuned model.

### 7.9 Slow-Aging Domain LLM Fine-Tuning

- Period: 2025.03–2025.05
- Stack: Python, `beomi/Llama-3-Open-Ko-8B`, Unsloth, 4-bit NF4 LoRA (`q_proj`, `k_proj`, `v_proj`), JSONL, PyTorch, Hugging Face

- Extracted slow-aging magazine PDF knowledge and augmented Instruction/Input/Output JSONL pairs stored on Hugging Face Datasets.
- Fine-tuned `beomi/Llama-3-Open-Ko-8B` with Unsloth 4-bit NF4 LoRA (`max_seq_len=2048`) and deployed to Hugging Face Hub/Spaces.
- Won the 2025 KIIT Summer Conference Silver Award (1st Author, pp. 744–747); reported 80.8% average user preference across 5 evaluation questions (90.9%, 81.8%, 63.6%, 79.6%, 88.2%).

## 8. Supporting Software Projects

These projects are secondary evidence for system design, product delivery, mobile performance, and end-to-end ownership. Do not place them above metrology, inspection, real-time C++, or inference-optimization work for the primary target role.

### JobForeigner / JobTalk

- React, TypeScript, FastAPI, TanStack Query, Kakao Map.
- Built multilingual job discovery with geospatial filtering and caching.
- Repository claim: 70% API-call reduction through viewport bounding-box caching; evidence review required.

### Geumpumta

- Flutter, Riverpod, iOS Screen Time, App Store, Google Play.
- Solo-built and released a campus study-time verification and live-ranking app.
- Implemented Wi-Fi gateway verification and lifecycle-aware timer recovery.

### UhDyL

- React Native, Expo, TypeScript, Zustand, TanStack Query.
- Built a direct-to-consumer produce-commerce MVP with discovery, cart, and order preparation.

### Chirp-aid

- Flutter, Riverpod, WebSocket.
- Refactored state management and implemented transparent donation feeds and real-time communication.
- Published the architecture and trust-improvement study in a KCI-indexed journal.

### JoinUs

- React, TypeScript, Tailwind CSS, Vite.
- Built an interactive assessment and track-recommendation recruiting service.
- Repository result: 160% year-over-year applicant growth.

### Babzip

- React, TypeScript, Zustand, Kakao Map API.
- Built a personalized restaurant archive with search, map markers, CRUD, and drag-and-drop rankings.

### Cake Workshop

- React, JavaScript, Styled Components, Vite.
- Delivered a calendar and interactive-letter social platform within a hackathon schedule.

### Yesang

- React Native, Expo Router, TypeScript, Zustand, TanStack Query, SecureStore, Zod.
- Designed one domain interface across server APIs and guest SecureStore persistence.
- “100% common domain API” and “Zero Stale State” are repository labels rather than externally validated metrics.

### SaSang

- React Native, Expo, TypeScript, react-native-svg, Reanimated, Zustand, Turborepo.
- Preprocessed GIS boundaries and rendered travel photos inside SVG ClipPaths.
- Repository metrics: 161 Korean regions + 175 countries, 60 FPS interaction, and 90% data-size reduction; retain benchmark and dataset evidence before external use.

## 9. Education, Military Service & Credentials

### Kumoh National Institute of Technology

- Degree: B.S. in Computer Engineering
- Korean: 국립금오공과대학교 컴퓨터공학과 학사 (2027.02 졸업 예정)
- Period: 2021.03–2027.02 (Expected)
- GPA: 3.86 / 4.5

### Military Service

- Republic of Korea Army (ROKA), Active Duty — Sergeant, Honorable Discharge (육군 현역복무 병장 만기전역, 2022.02.08–2023.08.07)

### Certifications & Language

- Certifications: 정보처리기사 (Engineer Information Processing) · 빅데이터분석기사 (Engineer Big Data Analysis) · ADsP
- Language: TOEIC Speaking IH (140) · TOEIC 775 · Campus International Exchange Buddy (2025 Fall – 2026 Spring)

## 10. Honors, Publications, and Training

### KCI-Indexed Journal Publication (1st Author) — 2026.10

- Paper: A Community-based Multilingual Platform for Foreign Workers' Information Access and Settlement Support (외국인 근로자의 정보 격차 해소 및 정주 지원을 위한 커뮤니티 기반 다국어 통합 플랫폼 개발)
- Journal: Journal of KIIT, Vol. 24, No. 10, pp. 265–276 (Oct. 2026)

### 2026 KIIT Summer Conference Gold Award (1st Author)

- Paper: An Empirical Study on the Effectiveness and Limitations of DPO in Instruction-Tuned Language Models
- Organization: Korean Institute of Information Technology

### 2026 KIIT Fall Conference Bronze Award

- Topic: Zero-Data-Egress Offline Local-Model RAG System (`dograc`)
- Organization: Korean Institute of Information Technology

### 2025 ETRI Industry-Academic Project & Jetson Testbed Support

- ETRI-Supported Project (`25ZD1170`): Owned YOLO/CNN/PaddleOCR micro-pipette recognition (`300 ms → 80 ms` via TensorRT) and motor control logic. (Note: AprilTag/FastSAM/KCF tracking in the companion paper was implemented by a teammate and is excluded from personal claims.)
- On-Device AI Testbed Setup (3rd Author): Configured Jetson Orin Nano hardware, experimental AI models, and runtime environments to enable lab members' HTTPS/TLS inference benchmarks; the TLS benchmark analysis itself was conducted by lab teammates.

### 2025 KIIT Summer Conference Silver Award (1st Author)

- Paper: Domain-Specific Dataset Engineering and Lightweight LLM Fine-Tuning for Slow-Aging Knowledge (LLM 파인튜닝을 통한 저속노화 식단 정보 통합 질의응답 시스템 개발, pp. 744–747)
- Organization: Korean Institute of Information Technology (`beomi/Llama-3-Open-Ko-8B` + Unsloth 4-bit NF4 LoRA)

### 2025 KIIT Fall Conference Bronze Award (Campus Network Study Platform)

- Paper: A Fair Study-Time Management and Department-Level Competition Platform Based on Campus Network Verification (캠퍼스 네트워크 검증 기반 학습 시간 관리 및 랭킹 플랫폼, pp. 643–646)
- Organization: Korean Institute of Information Technology

### KCI-Indexed Journal Publication (2nd Author) — 2025.04

- Paper: Chirp Aid: Direct Donation Platform for Orphanages using Item Crawling and Local Customized Service
- Journal: Journal of KIIT, Vol. 23, No. 4, pp. 213–221 (Apr. 2025)

### 2024 KIIT Fall Conference Bronze Award (1st Author)

- Paper: Analysis of Youth Regional Cultural and Leisure Preferences Using a Big Data-Based Multiple Linear Regression Model (pp. 770–773; 8:2 split Test MSE 0.087 across 17 regions)
- Organization: Korean Institute of Information Technology

### LG Aimers 6th Intensive Certificate — 2025

- Organization: LG AI Research
- Focus: industrial AI/ML problem solving, modeling, and applied data analysis

## 11. Metric Registry

### Tier A — Consistent in active sources

- Micro-Pipette real-time video recognition: user-confirmed 98.7% hybrid EfficientNet-B0 + PaddleOCR accuracy, 300 ms → 80 ms after TensorRT conversion (73.3%↓, 3.75×), and closed-loop error-driven motor control.
- Vision Intelligence Platform: user-confirmed seven inspection machines, three PCs per machine (21 PCs total), operating on field equipment for three months.
- Universal AVI audit: 330-candidate HALCON feature-backend p50 76.3 ms → 44.8 ms (41%) with bit-identical output across 288 synthetic variants at `bf87e22`.
- dograc tests: 50 xUnit + 68 pytest.
- dograc local evaluation: 20 queries, including 5/5 trap refusal; dataset and model configuration documented in active source.
- Education GPA: 3.86 / 4.5 (Expected graduation Feb 2027); ROKA Sergeant (2022.02.08–2023.08.07).
- KIIT Gold 2026 (Summer, 1st author), KIIT Silver 2025 (Summer), KIIT Bronze 2024 & 2026 (Fall), 2 KCI publications (Oct 2026 1st author, Apr 2025 2nd author), LG Aimers 6th, ETRI micro-pipette OCR (`300→80 ms`) & motor control.
- App Store and Google Play release experience for Geumpumta.

### Tier B — Present in active sources; retain evidence before external use

- AlignmentLab: the 2026-12-11 portfolio document reports the C++20/Qt6/OpenCV/HALCON architecture and synthetic correction-only benchmark. Local Warp p50 5.80 ms and custom scalar Full Warp p50 1,041 ms were measured on a synthetic 4096×4096 float frame with a 500×400 ROI, 5 warm-ups, and 30 measured runs. The referenced source ZIP/repository, raw logs, and reproduction command are absent from the audited bundle, so these results must remain condition-bound Tier B evidence.
- SEM: 51 xUnit methods / 59 executable cases; handoff reports 59/59 passing, but persisted TRX and real-SEM benchmark are absent.
- PatchCore: controlled repository reports and SHA-256 manifests support the stated 15-category, CUDA-backend, and sustained-run metrics; raw `results/` artifacts are gitignored and must be archived separately.
- Slow-Aging LLM: the paper reports 80.8% average fine-tuned-model preference across five questions, but participant count and raw votes are not reported.
- JobForeigner: 70% API-call reduction.
- JoinUs: 160% year-over-year applicant growth.
- SaSang: 60 FPS, 90% data reduction, 161 Korean regions + 175 countries.
- Geumpumta: “100% error-free recovery” needs a reproducible failure matrix before being treated as a hard metric.

### Tier C — Missing

- AlignmentLab project start date, team size, and exact individual ownership boundaries: `[확인 필요]`.
- AlignmentLab independent ground-truth registration accuracy across real machines and products: `[수치 입력 필요]`.
- AlignmentLab over-inspection/under-inspection change and production tact-time impact: `[수치 입력 필요]`.
- AlignmentLab production integration, deployment scope, and sustained field-operation result: `[확인 필요]`.
- ROI validation samples, accuracy, throughput, and regression coverage: `[수치 입력 필요]`.
- Variation logging adoption scope and analysis-time improvement: `[수치 입력 필요]`.
- UI-freeze rate and latency before/after thread isolation: `[수치 입력 필요]`.
- Maximum streamed file size, memory peak, and transfer throughput: `[수치 입력 필요]`.
- Operational image/log volume, transfer p50/p95, and maximum file size: `[수치 입력 필요]`.
- HDBSCAN/KDE dataset size and validation result: `[수치 입력 필요]`.
- DINOv2/v3 field dataset, experiment count, and model-comparison metrics: in progress; no result claimed.
- Q-Log parser timing and memory benchmark: `[수치 입력 필요]`.
- ChwieolUp-AI latency, schema-success rate, and classification accuracy: `[수치 입력 필요]`.

## 12. Evidence Gaps and Guardrails

- Treat AlignmentLab timings as document-reported synthetic, correction-engine-only measurements until the referenced repository and raw benchmark artifacts are independently audited and rerun.
- Never rewrite the AlignmentLab Local Warp comparison as “179× production speedup.” The comparison is against the custom scalar Full Warp under one synthetic 4096×4096 condition and excludes registration, GUI, I/O, and the rest of the inspection pipeline.
- Keep the separate 2048×1536 OpenCV `warpPerspective` baseline separate from the 4096×4096 custom Full Warp benchmark; the input size, threading, and comparison purpose differ.
- Do not claim that Multi-Edge is generally the best registration algorithm; only one documented metal-module case favored it visually.
- Do not describe the internal holdout as independent ground truth or claim verified real-machine alignment accuracy without labeled control points and error statistics.
- Do not claim production deployment, tact-time reduction, or over-/under-inspection improvement for AlignmentLab until integration and field-validation evidence is available.
- Obtain company approval before exposing `Synapse AlignmentLab`, company-identifying UI, UI screenshots, internal performance logs, repository identifiers, or detailed HALCON comparisons. Without approval, use `Industrial Vision Alignment R&D`, conceptual diagrams, and condition-bound public-safe metrics only.
- ROS 2, MoveIt, and UR5e simulation are included in the user-provided positioning context but are not present in the active repository sources. Do not add implementation details until evidence is provided.
- Sensor fusion is a target-domain keyword, not a verified current competency in the repository.
- PatchCore 14.3 ms, 69.9 FPS, and 99.0% AUROC appear only in inactive legacy material and conflict with controlled repository reports. Do not use them.
- Do not infer patents; no patent record was found in the active portfolio sources.

## 13. Tailoring Map

### Korean one-page resume

1. Primary positioning statement
2. Core stack: C++20/Qt6/MFC, OpenCV/HALCON, image registration, geometric correction, multithreading, ONNX Runtime/TensorRT
3. Synapse Imaging experience
4. AlignmentLab, Industrial Vision SW, and Vision Intelligence Platform
5. Micro-Pipette and PatchCore; retain SEM only if one-page space permits
6. Education and KIIT/KCI honors

### English one-page resume

1. `Metrology & Inspection Algorithm Engineer` headline
2. Single-column ATS structure
3. Action verbs: Engineered, Implemented, Optimized, Integrated, Diagnosed, Validated
4. Preserve only Tier A metrics by default
5. Use AlignmentLab Tier B metrics only with the synthetic correction-only condition in the same bullet; prefer the architecture bullet when space is limited
6. Remove or compress less relevant systems projects before reducing AlignmentLab, Micro-Pipette, or PatchCore evidence

### Detailed technical portfolio

1. AlignmentLab image registration and ROI correction, with synthetic benchmark conditions and disclosure guardrails
2. Industrial Vision Software Development & Reliability
3. Industrial Vision Intelligence Platform
4. Micro-Pipette Detection & OCR
5. SEM Particle Analyzer
6. VideOCR
7. Q-Log Analyzer
8. PatchCore anomaly detection, with controlled benchmark results and raw-artifact caveat
9. dograc and ChwieolUp-AI as systems/AI-depth evidence

## 14. Update Workflow

- Update this file first whenever a project, metric, award, or role changes.
- Replace `[수치 입력 필요]` only with reproducible measurements or documented operational counts.
- Record benchmark hardware, dataset, input size, precision, warm-up, sample count, and measurement method with every performance number.
- Tailored resumes and portfolio PDFs must be derived from this file; do not edit generated copies as the primary source.
- Review quarterly and before every major application batch.
