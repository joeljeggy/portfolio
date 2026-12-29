import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import HighlightsFocusSection from './components/HighlightsFocusSection';
import ExperienceTimeline from './components/ExperienceTimeline';
import SkillsView from './components/SkillsView';
import ContactSection from './components/ContactSection';
import ProjectDetailView from './components/ProjectDetailView';
import Footer from './components/Footer';

export default function App() {
  const [activeProject, setActiveProject] = useState(null);

  const goTo = (id) => {
    const wasOnDetail = activeProject !== null;
    setActiveProject(null);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: wasOnDetail ? 'auto' : 'smooth' });
      else window.scrollTo({ top: 0 });
    }, wasOnDetail ? 30 : 0);
  };

  const openProject = (project) => {
    setActiveProject(project);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="min-h-screen bg-night text-ink">
      <Navbar onNavigate={goTo} />
      <main>
        {activeProject ? (
          <ProjectDetailView project={activeProject} onBack={() => goTo('work')} />
        ) : (
          <>
            <HeroSection />
            <ProjectsSection onSelectProject={openProject} />
            <HighlightsFocusSection />
            <ExperienceTimeline />
            <SkillsView />
            <ContactSection />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
