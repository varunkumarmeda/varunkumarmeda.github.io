import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ExperienceTimeline from './components/ExperienceTimeline';
import ProjectLedger from './components/ProjectLedger';
import CredentialsTable from './components/CredentialsTable';
import ToolkitAndBackground from './components/ToolkitAndBackground';
import FooterContact from './components/FooterContact';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'light';
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('v2-theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-paper text-[#171715] transition-colors duration-200 dark:bg-obsidian dark:text-[#ECEAE4]">
      <Header
        theme={theme}
        toggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        progress={progress}
      />
      <main>
        <HeroSection />
        <ExperienceTimeline />
        <ProjectLedger />
        <CredentialsTable />
        <ToolkitAndBackground />
      </main>
      <FooterContact />
    </div>
  );
}
