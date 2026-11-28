import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type ProjectCaseStudy } from './data/portfolioData';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ExperienceSection } from './components/ExperienceSection';
import { FeaturedRail } from './components/FeaturedRail';
import { ProjectArchive } from './components/ProjectArchive';
import { TerminalDossier } from './components/TerminalDossier';
import { OpenSourceProof } from './components/OpenSourceProof';
import { SkillsMatrix } from './components/SkillsMatrix';
import { AboutTimeline } from './components/AboutTimeline';
import { ContactFooter } from './components/ContactFooter';
import { CaseStudyDialog } from './components/CaseStudyDialog';
import { CommandPalette } from './components/CommandPalette';

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const attr = document.documentElement.getAttribute('data-theme');
    return attr === 'light' ? 'light' : 'dark';
  });
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSkillFilter, setActiveSkillFilter] = useState<string | null>(null);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('dc-portfolio-theme', next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  // Listen to OS color scheme changes when user has not explicitly pinned a preference
  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('dc-portfolio-theme')) {
          const next = e.matches ? 'dark' : 'light';
          document.documentElement.setAttribute('data-theme', next);
          setTheme(next);
        }
      } catch {
        /* ignore */
      }
    };
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  // Lenis Smooth Scroll synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(tick);
    };
  }, []);

  // Scroll Progress Fallback for browsers without CSS animation-timeline: scroll()
  useEffect(() => {
    if (CSS.supports('animation-timeline', 'scroll()')) return;
    const progressEl = progressRef.current;
    if (!progressEl) return;

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressEl.style.transform = `scaleX(${ratio})`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div id="scroll-progress" ref={progressRef} aria-hidden="true" />

      <Preloader onComplete={() => setPreloaderDone(true)} />
      <CustomCursor cursorLabel={cursorLabel} />

      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main id="main-content">
        <Hero
          ready={preloaderDone}
          onSelectProject={setSelectedProject}
          onSetCursor={setCursorLabel}
        />

        <ExperienceSection />

        <FeaturedRail
          onSelectProject={setSelectedProject}
          onSetCursor={setCursorLabel}
        />

        <ProjectArchive
          activeSkillFilter={activeSkillFilter}
          onClearSkillFilter={() => setActiveSkillFilter(null)}
          onSelectProject={setSelectedProject}
          onSetCursor={setCursorLabel}
        />

        <TerminalDossier
          onSelectProject={setSelectedProject}
          onToggleTheme={toggleTheme}
        />

        <OpenSourceProof />

        <SkillsMatrix
          activeSkillFilter={activeSkillFilter}
          onSelectSkill={(skill) =>
            setActiveSkillFilter((prev) => (prev === skill ? null : skill))
          }
        />

        <AboutTimeline />

        <ContactFooter />
      </main>

      <CaseStudyDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <CommandPalette
        open={paletteOpen}
        theme={theme}
        onClose={() => setPaletteOpen(false)}
        onToggleTheme={toggleTheme}
        onSelectProject={setSelectedProject}
      />
    </>
  );
}

export default App;
