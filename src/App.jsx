import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import SkillsAndCerts from './components/SkillsAndCerts';
import EducationAndAwards from './components/EducationAndAwards';
import ContactFooter from './components/ContactFooter';
import ResumeModal from './components/ResumeModal';
import PortfolioChatbot from './components/PortfolioChatbot';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleResumeClick = async () => {
    const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;
    try {
      const response = await fetch(resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const link = document.createElement('a');
        link.href = resumeUrl;
        link.download = 'Varun_Kumar_Meda_Resume.pdf';
        link.target = '_blank';
        link.rel = 'noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
    } catch {
      // Fallback to placeholder instructions modal
    }
    setResumeModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-surface-light text-slate-900 transition-colors duration-200 dark:bg-surface-dark dark:text-slate-100">
      <Navbar theme={theme} toggleTheme={toggleTheme} onResumeClick={handleResumeClick} />
      <main>
        <Hero onResumeClick={handleResumeClick} />
        <Experience />
        <Projects />
        <SkillsAndCerts />
        <EducationAndAwards />
      </main>
      <ContactFooter onResumeClick={handleResumeClick} />
      <ResumeModal open={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
      <PortfolioChatbot />
    </div>
  );
}
