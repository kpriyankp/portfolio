import { useState, useCallback, lazy, Suspense } from 'react';
import { Scene, ScrollManager } from '@/components/scene';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import Loader from '@/components/ui/Loader';
import Overlay from '@/components/ui/Overlay';
import Navigation from '@/components/ui/Navigation';
import {
  IntroSection,
  AboutSection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection,
  ContactSection,
} from '@/components/sections';
import { SECTIONS } from '@/lib/constants';

export default function Index() {
  const [isLoading, setIsLoading] = useState(true);
  const { progress, sectionIndex, scrollToSection } = useScrollProgress();

  const handleLoadComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      {/* Loading screen */}
      {isLoading && <Loader onComplete={handleLoadComplete} />}

      {/* 3D Scene (fixed background) */}
      <Scene scrollProgress={progress} sectionIndex={sectionIndex} />

      {/* Section title overlay */}
      <Overlay currentSection={sectionIndex} scrollProgress={progress} />

      {/* Navigation */}
      <Navigation
        currentSection={sectionIndex}
        onNavigate={scrollToSection}
        scrollProgress={progress}
      />

      {/* Scrollable content sections */}
      <ScrollManager>
        <div className="relative z-10">
          {/* Each section takes 100vh of scroll space */}
          
          {/* INTRO */}
          <section id="intro" className="relative h-screen">
            <IntroSection isActive={sectionIndex === 0} />
          </section>

          {/* ABOUT ME */}
          <section id="about" className="relative min-h-screen">
            <AboutSection isActive={sectionIndex === 1} />
          </section>

          {/* EXPERIENCE */}
          <section id="experience" className="relative min-h-screen">
            <ExperienceSection isActive={sectionIndex === 2} />
          </section>

          {/* PROJECTS */}
          <section id="projects" className="relative min-h-screen">
            <ProjectsSection isActive={sectionIndex === 3} />
          </section>

          {/* SKILLS */}
          <section id="skills" className="relative min-h-screen">
            <SkillsSection isActive={sectionIndex === 4} />
          </section>

          {/* CONTACT */}
          <section id="contact" className="relative min-h-screen">
            <ContactSection isActive={sectionIndex === 5} />
          </section>
        </div>
      </ScrollManager>
    </>
  );
}
