import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { ContactSection } from './components/Contact';
import { EducationSection } from './components/Education';
import { ExperienceSection } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { usePortfolioData } from './hooks/usePortfolioData';

export function App() {
  const { profile, experiences, skills, education, projects } = usePortfolioData();
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#011C40' : '#eef8fb');
    }
  }, [theme]);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar
        profile={profile}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills skills={skills} />
        <ExperienceSection experiences={experiences} profile={profile} />
        <Projects projects={projects} />
        <EducationSection education={education} />
        <ContactSection profile={profile} />
      </main>
      <Footer profile={profile} />
    </MotionConfig>
  );
}

export default App;
