import { useEffect, useState } from 'react';
import type { Language } from '../../i18n';
import { getText } from '../../i18n';
import type { TrackData, ProjectCardInfo } from '../../data/tracks';
import { SectionHeading } from '../common/sectionHeading/SectionHeading';
import { ProjectCard } from '../common/projectCard/ProjectCard';
import { SelectTabBar } from '../common/selectTabBar/SelectTabBar';
import styles from './projects.module.scss';

interface ProjectsProps {
  language: Language;
  trackData: TrackData;
  onProjectClick: (projectId: number) => void;
  onArchiveClick?: () => void;
}

const SELECTED_OUTCOME: Record<number, { ko: string; en: string }> = {
  1: {
    ko: 'ONNX Runtime · TensorRT 추론 최적화로 실측 처리 시간 300ms → 80ms (-73.3%)',
    en: 'Measured inference latency cut from 300ms to 80ms (-73.3%) via ONNX Runtime & TensorRT',
  },
  21: {
    ko: 'Feature Bank · Coreset Sampling 구현 완료, ONNX/TensorRT C++ 실측 벤치마크 [수치 입력 필요]',
    en: 'Feature Bank and Coreset Sampling implemented; ONNX/TensorRT C++ benchmark [수치 입력 필요]',
  },
  18: {
    ko: '통합 .NET 10/WPF 데스크톱 앱(v0.3.3), External/Managed 서비스 오케스트레이션, Evidence·PDF 미리보기 및 Velopack 자동 업데이트 구현 (xUnit 50 + pytest 68 통과)',
    en: 'Unified .NET 10/WPF desktop app (v0.3.3), External/Managed service orchestration, Evidence/PDF preview & Velopack auto-updates (50 xUnit + 68 pytest passing)',
  },
};

const PREVIEW_ARCHIVE_IDS = [2, 3, 4, 5];

export const Projects = ({
  language,
  trackData,
  onProjectClick,
  onArchiveClick,
}: ProjectsProps) => {
  const { projects } = trackData;
  const isVisionTrack = trackData.id === 'computer-vision';
  const [selectedMainCategory, setSelectedMainCategory] = useState<string>('all');

  useEffect(() => {
    setSelectedMainCategory('all');
  }, [trackData.id]);

  const filteredMainProjects =
    selectedMainCategory === 'all'
      ? projects.items
      : projects.items.filter((p) => p.category === selectedMainCategory);

  const otherConfig = projects.otherProjects;
  const otherItems = otherConfig?.items ?? [];

  const previewOtherItems: ProjectCardInfo[] = isVisionTrack
    ? PREVIEW_ARCHIVE_IDS.map((id) => otherItems.find((item) => item.id === id)).filter(
        (item): item is ProjectCardInfo => Boolean(item)
      )
    : otherItems.slice(0, 4);

  const getCategoryLabel = (category: string) => {
    if (category === 'vision') return language === 'ko' ? 'Vision / SW' : 'Vision & SW';
    if (category === 'ai') return language === 'ko' ? 'AI / Research' : 'AI & Research';
    if (category === 'mobile') return 'Mobile';
    if (category === 'web') return 'Web';
    return 'Engineering';
  };

  return (
    <div className={styles.wrapper}>
      {/* 1. Selected / Track Projects */}
      <section className={styles.section} id='selected-projects'>
        <div className={styles.container}>
          <SectionHeading
            title={
              isVisionTrack
                ? language === 'ko'
                  ? '계측·검사 R&D 핵심 프로젝트'
                  : 'Selected Projects'
                : getText(language, projects.titleText)
            }
            description={
              isVisionTrack
                ? language === 'ko'
                  ? '광학·노이즈·연산 제약을 영상 알고리즘, 실시간 SW, 추론 최적화로 해결한 프로젝트입니다.'
                  : 'Projects addressing optical, noise, and compute constraints through vision algorithms, real-time software, and inference optimization.'
                : getText(language, projects.subText)
            }
          />

          {projects.categoryOptions.length > 1 && (
            <SelectTabBar
              options={projects.categoryOptions}
              selected={selectedMainCategory}
              getLabel={(category) =>
                projects.categoryLabels[category]
                  ? getText(language, projects.categoryLabels[category])
                  : category
              }
              onSelect={(cat) => setSelectedMainCategory(cat)}
            />
          )}

          {isVisionTrack ? (
            <div className={styles.selectedStack}>
              {filteredMainProjects.map((item) => (
                <ProjectCard
                  key={item.id}
                  language={language}
                  variant='featureRow'
                  period={item.period ? getText(language, item.period) : undefined}
                  statusBadge={
                    item.statusBadge ? getText(language, item.statusBadge) : undefined
                  }
                  title={getText(language, item.title)}
                  summary={getText(language, item.description)}
                  outcome={SELECTED_OUTCOME[item.id]?.[language]}
                  techs={item.techs}
                  maxTechsDesktop={6}
                  imgUrl={item.imgUrl || undefined}
                  onClick={() => onProjectClick(item.id)}
                />
              ))}
            </div>
          ) : (
            <div className={styles.twoColGrid}>
              {filteredMainProjects.map((item) => (
                <ProjectCard
                  key={item.id}
                  language={language}
                  variant='standard'
                  period={item.period ? getText(language, item.period) : undefined}
                  statusBadge={
                    item.statusBadge ? getText(language, item.statusBadge) : undefined
                  }
                  title={getText(language, item.title)}
                  summary={getText(language, item.description)}
                  outcome={SELECTED_OUTCOME[item.id]?.[language]}
                  techs={item.techs}
                  maxTechsDesktop={5}
                  imgUrl={item.imgUrl || undefined}
                  onClick={() => onProjectClick(item.id)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. Compact Other Projects Preview -> Dedicated Archive */}
      {otherConfig && previewOtherItems.length > 0 && (
        <section className={`${styles.section} ${styles.archivePreview}`} id='other-projects'>
          <div className={styles.container}>
            <SectionHeading
              title={language === 'ko' ? '기타 프로젝트' : 'Additional Projects'}
              description={
                language === 'ko'
                  ? '이전 영상처리 유틸리티, LLM 연구, 모바일·웹 프로젝트 중 주요 4건을 미리 보여드립니다.'
                  : 'Selected highlights from earlier image-processing utilities, LLM research, mobile apps, and web systems.'
              }
              action={
                onArchiveClick && (
                  <button
                    type='button'
                    className={styles.archiveLink}
                    onClick={onArchiveClick}
                  >
                    {language === 'ko'
                      ? `전체 아카이브 보기 (${otherItems.length}) →`
                      : `Open Project Archive (${otherItems.length}) →`}
                  </button>
                )
              }
              compact
            />

            <div className={styles.compactGrid}>
              {previewOtherItems.map((item) => (
                <ProjectCard
                  key={item.id}
                  language={language}
                  variant='compact'
                  eyebrow={getCategoryLabel(item.category)}
                  title={getText(language, item.title)}
                  summary={getText(language, item.description)}
                  techs={item.techs}
                  maxTechsDesktop={4}
                  onClick={() => onProjectClick(item.id)}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
