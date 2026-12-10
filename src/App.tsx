import { About } from './components/about/About';
import { ProjectArchive } from './components/archive/ProjectArchive';
import { CoreCompetencies } from './components/coreCompetencies/CoreCompetencies';
import { DetailProjects } from './components/detailProjects/DetailProjects';
import { Footer } from './components/Footer/Footer';
import { Header } from './components/header/Header';
import { Intro } from './components/intro/Intro';
import { Portal } from './components/portal/Portal';
import { PrintableResume } from './components/printableResume/PrintableResume';
import { Projects } from './components/projects/Projects';
import { Techs } from './components/techs/Techs';
import { Awards } from './components/awards/Awards';
import { Experience } from './components/experience/Experience';
import { ProfessionalWork } from './components/professionalWork/ProfessionalWork';
import { ProfessionalProjectDetail } from './components/professionalProjectDetail/ProfessionalProjectDetail';
import { CoreExpertise } from './components/coreExpertise/CoreExpertise';
import { tracksData, type TrackId } from './data/tracks';
import { projectsDetailData } from './data/projectsDetail';
import { getProfessionalProject } from './data/professionalProjects';
import styles from './App.module.scss';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Language } from './i18n';
import { getText } from './i18n';

type Route =
  | { name: 'portal' }
  | { name: 'archive' }
  | { name: 'track'; trackId: TrackId }
  | { name: 'projectDetail'; trackId: TrackId; projectId: number };

type SectionKey =
  | 'about'
  | 'experience'
  | 'competencies'
  | 'techs'
  | 'projects'
  | 'selectedProjects'
  | 'awards';

const normalizeTrackSegment = (segment: string): TrackId | null => {
  const clean = segment.toLowerCase().replace(/^\/+|\/+$/g, '').trim();

  for (const [id, data] of Object.entries(tracksData) as [
    TrackId,
    (typeof tracksData)[TrackId],
  ][]) {
    if (clean === id || data.aliases.includes(clean)) {
      return id;
    }
  }

  return null;
};

const getRelativePathname = (): string => {
  const baseUrl = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const pathname = window.location.pathname.replace(/\/+$/, '');

  if (baseUrl && pathname.startsWith(baseUrl)) {
    return pathname.slice(baseUrl.length).replace(/^\/+|\/+$/g, '');
  }

  return pathname.replace(/^\/+|\/+$/g, '');
};

const getLanguageFromPath = (): Language => {
  const [languageSegment] = getRelativePathname().split('/');
  return languageSegment === 'en' ? 'en' : 'ko';
};

const getCurrentRoute = (): Route => {
  const hash = window.location.hash.replace(/^#\/?|\/$/g, '');
  const relativePath = getRelativePathname()
    .replace(/^(ko|en)(?:\/|$)/, '')
    .replace(/^\/+|\/+$/g, '');

  // 1. Check hash route first (most robust for GitHub Pages)
  if (hash) {
    if (hash === 'portal') {
      return { name: 'portal' };
    }
    if (hash === 'archive') {
      return { name: 'archive' };
    }

    // Pattern: {trackId}/projects/{projectId}
    const hashProjectMatch = hash.match(/^([^/]+)\/projects\/(\d+)$/);
    if (hashProjectMatch) {
      const track = normalizeTrackSegment(hashProjectMatch[1]);
      return {
        name: 'projectDetail',
        trackId: track || 'computer-vision',
        projectId: Number(hashProjectMatch[2]),
      };
    }

    // Pattern: projects/{projectId}
    const hashLegacyProjectMatch = hash.match(/^projects\/(\d+)$/);
    if (hashLegacyProjectMatch) {
      return {
        name: 'projectDetail',
        trackId: 'computer-vision',
        projectId: Number(hashLegacyProjectMatch[1]),
      };
    }

    // Pattern: {trackId}
    const hashTrack = normalizeTrackSegment(hash);
    if (hashTrack) {
      return { name: 'track', trackId: hashTrack };
    }
  }

  // 2. Check path route
  if (relativePath) {
    if (relativePath === 'portal') {
      return { name: 'portal' };
    }
    if (relativePath === 'archive') {
      return { name: 'archive' };
    }

    const pathProjectMatch = relativePath.match(/^([^/]+)\/projects\/(\d+)$/);
    if (pathProjectMatch) {
      const track = normalizeTrackSegment(pathProjectMatch[1]);
      return {
        name: 'projectDetail',
        trackId: track || 'computer-vision',
        projectId: Number(pathProjectMatch[2]),
      };
    }

    const pathTrack = normalizeTrackSegment(relativePath);
    if (pathTrack) {
      return { name: 'track', trackId: pathTrack };
    }
  }

  // Default entry route: C++ Computer Vision & Systems Software Engineer portfolio directly
  return { name: 'track', trackId: 'computer-vision' };
};

const buildPath = (route: Route, language: Language): string => {
  const baseUrl = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const languagePath = `${baseUrl}/${language}`;

  if (route.name === 'portal') {
    return `${languagePath}/portal`;
  }

  if (route.name === 'archive') {
    return `${languagePath}/archive`;
  }

  if (route.name === 'track') {
    return route.trackId === 'computer-vision'
      ? languagePath
      : `${languagePath}/${route.trackId}`;
  }

  if (route.name === 'projectDetail') {
    return `${languagePath}/${route.trackId}/projects/${route.projectId}`;
  }

  return languagePath;
};

function App() {
  const aboutRef = useRef<HTMLDivElement | null>(null);
  const experienceRef = useRef<HTMLDivElement | null>(null);
  const competenciesRef = useRef<HTMLDivElement | null>(null);
  const techsRef = useRef<HTMLDivElement | null>(null);
  const projectsRef = useRef<HTMLDivElement | null>(null);
  const awardsRef = useRef<HTMLDivElement | null>(null);

  const [language, setLanguage] = useState<Language>(() =>
    getLanguageFromPath(),
  );
  const [route, setRoute] = useState<Route>(() => getCurrentRoute());
  const [pendingSection, setPendingSection] = useState<SectionKey | null>(null);

  const activeTrackId: TrackId =
    route.name === 'track' || route.name === 'projectDetail'
      ? route.trackId
      : 'computer-vision';

  const activeTrackData = tracksData[activeTrackId];

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToSelectedProjects = useCallback(() => {
    const el = document.getElementById('selected-projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (projectsRef.current) {
      projectsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateTo = (nextRoute: Route) => {
    const nextPath = buildPath(nextRoute, language);
    const currentPath = `${window.location.pathname}${window.location.hash}`;

    if (currentPath !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }

    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLanguageChange = (nextLanguage: Language) => {
    if (nextLanguage === language) return;

    window.history.pushState({}, '', buildPath(route, nextLanguage));
    setLanguage(nextLanguage);
  };

  const navigateTrack = (trackId: TrackId, section?: SectionKey) => {
    if (section) {
      setPendingSection(section);
    }
    navigateTo({ name: 'track', trackId });
  };

  const handleProjectOpen = (projectId: number) => {
    setPendingSection(null);
    navigateTo({
      name: 'projectDetail',
      trackId: activeTrackId,
      projectId,
    });
  };

  const handlePdfDownload = () => {
    const base = import.meta.env.BASE_URL || '/';
    const file = language === 'ko' ? 'pdf/resume_ko.pdf' : 'pdf/resume_en.pdf';
    const downloadName =
      language === 'ko' ? '이민우_이력서.pdf' : 'Minwoo_Lee_Resume.pdf';
    const link = document.createElement('a');
    link.href = `${base}${file}`;
    link.download = downloadName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const canonicalPath = buildPath(route, language);
    const currentPath = `${window.location.pathname}${window.location.hash}`;

    if (currentPath !== canonicalPath) {
      window.history.replaceState({}, '', canonicalPath);
    }
  }, [language, route]);

  useEffect(() => {
    if (route.name === 'portal') {
      document.title =
        language === 'ko'
          ? '이민우 | C++ Software Engineer'
          : 'Minwoo Lee | C++ Software Engineer';
    } else if (route.name === 'archive') {
      document.title =
        language === 'ko'
          ? '프로젝트 아카이브 | 이민우 (Minwoo Lee)'
          : 'Project Archive | Minwoo Lee';
    } else if (route.name === 'track') {
      const role =
        activeTrackId === 'computer-vision'
          ? 'C++ Software Engineer'
          : getText(language, activeTrackData.intro.role);
      document.title = `${role} | 이민우 (Minwoo Lee)`;
    } else if (route.name === 'projectDetail') {
      const project =
        getProfessionalProject(route.projectId) ??
        projectsDetailData.find((p) => p.id === route.projectId);
      const title = project
        ? getText(language, project.title)
        : 'Project Detail';
      document.title = `${title} | 이민우 (Minwoo Lee)`;
    }
  }, [route, language, activeTrackData, activeTrackId]);

  useEffect(() => {
    const handlePopState = () => {
      setLanguage(getLanguageFromPath());
      setRoute(getCurrentRoute());
      setPendingSection(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (route.name !== 'track' || pendingSection === null) {
      return;
    }

    if (pendingSection === 'about') scrollToSection(aboutRef);
    else if (pendingSection === 'experience') scrollToSection(experienceRef);
    else if (pendingSection === 'competencies') scrollToSection(competenciesRef);
    else if (pendingSection === 'techs') scrollToSection(techsRef);
    else if (pendingSection === 'projects') scrollToSection(projectsRef);
    else if (pendingSection === 'selectedProjects') scrollToSelectedProjects();
    else if (pendingSection === 'awards') scrollToSection(awardsRef);

    setPendingSection(null);
  }, [pendingSection, route, scrollToSelectedProjects]);

  return (
    <div className={styles.container}>
      <div className={styles.screenContent}>
        {route.name === 'portal' ? (
          <Portal
            language={language}
            onLanguageChange={handleLanguageChange}
            onSelectTrack={(trackId) => navigateTrack(trackId)}
            onArchiveClick={() => navigateTo({ name: 'archive' })}
          />
        ) : (
          <>
            <Header
              language={language}
              currentTrack={activeTrackId}
              onLanguageChange={handleLanguageChange}
              onLogoClick={
                route.name === 'track'
                  ? scrollToTop
                  : () => navigateTrack('computer-vision')
              }
              onPdfClick={handlePdfDownload}
              onAboutClick={
                activeTrackId === 'computer-vision'
                  ? () =>
                      route.name === 'track'
                        ? scrollToSection(aboutRef)
                        : navigateTrack(activeTrackId, 'about')
                  : undefined
              }
              onExperienceClick={
                activeTrackId === 'computer-vision'
                  ? () =>
                      route.name === 'track'
                        ? scrollToSection(experienceRef)
                        : navigateTrack(activeTrackId, 'experience')
                  : undefined
              }
              onCompetenciesClick={() =>
                route.name === 'track'
                  ? scrollToSection(competenciesRef)
                  : navigateTrack(activeTrackId, 'competencies')
              }
              onTechClick={
                activeTrackId === 'computer-vision'
                  ? undefined
                  : () =>
                      route.name === 'track'
                        ? scrollToSection(techsRef)
                        : navigateTrack(activeTrackId, 'techs')
              }
              onProjectClick={() =>
                route.name === 'track'
                  ? scrollToSection(projectsRef)
                  : navigateTrack(activeTrackId, 'projects')
              }
              onOtherProjectsClick={() =>
                route.name === 'track'
                  ? scrollToSelectedProjects()
                  : navigateTrack(activeTrackId, 'selectedProjects')
              }
              onArchiveClick={() => navigateTo({ name: 'archive' })}
              onPortalClick={() => navigateTo({ name: 'portal' })}
              onAwardsClick={() =>
                route.name === 'track'
                  ? scrollToSection(awardsRef)
                  : navigateTrack(activeTrackId, 'awards')
              }
            />

            {route.name === 'archive' ? (
              <ProjectArchive
                language={language}
                onProjectClick={handleProjectOpen}
                onBackClick={() => navigateTrack('computer-vision')}
              />
            ) : route.name === 'track' ? (
              <>
                <Intro
                  language={language}
                  trackData={activeTrackData}
                  onProjectsClick={() => scrollToSection(projectsRef)}
                  onPdfClick={handlePdfDownload}
                />
                {activeTrackId === 'computer-vision' ? (
                  <>
                    <div ref={aboutRef} style={{ width: '100%' }}>
                      <About language={language} />
                    </div>
                    <div ref={experienceRef} style={{ width: '100%' }}>
                      <Experience language={language} />
                    </div>
                  </>
                ) : (
                  <div className={styles.trackContextWrap}>
                    <div className={styles.trackContextBar}>
                      <span>
                        {language === 'ko'
                          ? '현재 재직 중: 시냅스이미징 Vision Software R&D Engineer (C++/MFC · Vision Intelligence Platform)'
                          : 'Current Role: Vision Software R&D Engineer at Synapse Imaging (C++/MFC & Vision Platform)'}
                      </span>
                      <button
                        type='button'
                        onClick={() => navigateTrack('computer-vision')}
                      >
                        {language === 'ko'
                          ? '메인 C++ / Vision 포트폴리오 보기 →'
                          : 'View Primary C++ / Vision Portfolio →'}
                      </button>
                    </div>
                  </div>
                )}
                <div ref={projectsRef} style={{ width: '100%' }}>
                  {activeTrackId === 'computer-vision' && (
                    <ProfessionalWork
                      language={language}
                      onProjectClick={handleProjectOpen}
                    />
                  )}
                  <Projects
                    language={language}
                    trackData={activeTrackData}
                    onProjectClick={handleProjectOpen}
                    onArchiveClick={() => navigateTo({ name: 'archive' })}
                  />
                </div>
                {activeTrackId === 'computer-vision' ? (
                  <div ref={competenciesRef} style={{ width: '100%' }}>
                    <CoreExpertise language={language} />
                  </div>
                ) : (
                  <>
                    <div ref={competenciesRef} style={{ width: '100%' }}>
                      <CoreCompetencies
                        language={language}
                        trackData={activeTrackData}
                      />
                    </div>
                    <div ref={techsRef} style={{ width: '100%' }}>
                      <Techs language={language} trackData={activeTrackData} />
                    </div>
                  </>
                )}
                <div ref={awardsRef} style={{ width: '100%' }}>
                  <Awards language={language} />
                </div>
              </>
            ) : (
              <main className={styles.detailPage}>
                <button
                  type='button'
                  className={styles.backButton}
                  onClick={() => navigateTrack(activeTrackId, 'projects')}
                >
                  {language === 'ko'
                    ? `← 프로젝트 목록으로 돌아가기`
                    : `← Back to Projects`}
                </button>
                {getProfessionalProject(route.projectId) ? (
                  <ProfessionalProjectDetail
                    language={language}
                    project={getProfessionalProject(route.projectId)!}
                    onProjectClick={handleProjectOpen}
                  />
                ) : (
                  <DetailProjects
                    language={language}
                    projectId={route.projectId}
                    onProjectClick={handleProjectOpen}
                  />
                )}
              </main>
            )}

            <Footer
              language={language}
              onTopClick={
                route.name === 'track'
                  ? scrollToTop
                  : () => navigateTrack(activeTrackId)
              }
              onProjectsClick={() => navigateTrack(activeTrackId, 'projects')}
              onArchiveClick={() => navigateTo({ name: 'archive' })}
              onPortalClick={() => navigateTo({ name: 'portal' })}
            />
          </>
        )}
      </div>

      {route.name !== 'portal' && (
        <PrintableResume language={language} trackData={activeTrackData} />
      )}
    </div>
  );
}

export default App;
