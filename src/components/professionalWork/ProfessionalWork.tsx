import type { Language } from '../../i18n';
import { getText } from '../../i18n';
import { professionalProjects } from '../../data/professionalProjects';
import { SectionHeading } from '../common/sectionHeading/SectionHeading';
import styles from './professionalWork.module.scss';

interface ProfessionalWorkProps {
  language: Language;
  onProjectClick: (projectId: number) => void;
}

const OUTCOME_BY_ID: Record<number, { ko: string; en: string }> = {
  32: {
    ko: '7개 알고리즘 계열·6개 변환 모델·12개 정합 구성 · 합성 4096²/500×400 ROI Local Warp p50 5.80ms',
    en: '7 algorithm families · 6 transformation models · 12 registration configurations · synthetic 4096²/500×400 ROI Local Warp p50 5.80ms',
  },
  31: {
    ko: '불변 Capture Outbox · 단계적 시그니처 해제(COMPARE→ENFORCE) · 비동기 HALCON 백엔드(-41%) · ResultLog 안정화',
    en: 'Crash-safe Capture Outbox · Staged signature enforcement (COMPARE→ENFORCE) · Async HALCON backend (-41%) · ResultLog stability',
  },
  30: {
    ko: 'Monitoring·Teaching·Engineering 연동 및 원자적 모델 배포 · 7개 호기·21대 PC, 현장 3개월 운용',
    en: 'Integrated Monitoring/Teaching/Engineering and atomic model deployment · 7 machines, 21 PCs, 3 months in field operation',
  },
};

export const ProfessionalWork = ({
  language,
  onProjectClick,
}: ProfessionalWorkProps) => {
  const orderedProjects = [...professionalProjects].sort((a, b) => b.id - a.id);

  return (
    <section className={styles.wrapper} aria-labelledby='professional-work-title'>
      <div className={styles.container}>
        <SectionHeading
          id='professional-work-title'
          title={language === 'ko' ? '실무 프로젝트' : 'Professional Projects'}
          description={
            language === 'ko'
              ? '시냅스이미징에서 수행한 산업용 계측·검사 알고리즘, 실시간 C++ Vision SW 및 AI 운영 플랫폼 프로젝트입니다.'
              : 'Industrial metrology and inspection algorithms, real-time C++ vision software, and AI operations platform engineering at Synapse Imaging.'
          }
        />

        <div className={styles.list}>
          {orderedProjects.map((project) => {
            const outcome = OUTCOME_BY_ID[project.id]?.[language];
            const statusText =
              project.status === 'mixed'
                ? language === 'ko'
                  ? '일부 진행 중'
                  : 'Partly in progress'
                : undefined;

            return (
              <article
                key={project.id}
                className={styles.entry}
                onClick={() => onProjectClick(project.id)}
                role='button'
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onProjectClick(project.id);
                  }
                }}
              >
                <div className={styles.leadCol}>
                  <p className={styles.meta}>
                    <span>{getText(language, project.period)}</span>
                    {statusText && (
                      <span className={styles.status}> · {statusText}</span>
                    )}
                  </p>

                  <h3 className={styles.title}>
                    {getText(language, project.title)}
                  </h3>

                  <p className={styles.role}>{getText(language, project.role)}</p>

                  <p className={styles.summary}>
                    {getText(language, project.summary)}
                  </p>

                  {outcome && <p className={styles.outcome}>{outcome}</p>}
                </div>

                <div className={styles.detailCol}>
                  <ul className={styles.highlights}>
                    {project.cardContributions.slice(0, 3).map((item) => (
                      <li key={getText(language, item)}>
                        {getText(language, item)}
                      </li>
                    ))}
                  </ul>

                  <div className={styles.footer}>
                    <p className={styles.techLine} aria-label='Technologies'>
                      {project.technologies.slice(0, 6).join(' · ')}
                    </p>
                    <span className={styles.detailCue} aria-hidden='true'>
                      {language === 'ko' ? '상세 보기 →' : 'Details →'}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
