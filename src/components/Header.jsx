import React from 'react';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { AUTHOR } from '../data/siteData';

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'Projects', href: '#projects' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Background', href: '#background' },
  { label: 'Contact', href: '#contact' },
];

export default function Header({ theme, toggleTheme, progress }) {
  const resumeHref = `${import.meta.env.BASE_URL}resume.pdf`;

  return (
    <header className="sticky top-0 z-40 border-b border-paper-border bg-paper/90 backdrop-blur-md dark:border-obsidian-border dark:bg-obsidian/90">
      <div
        className="h-[2px] bg-[#1D4ED8] transition-[width] duration-75 dark:bg-[#60A5FA]"
        style={{ width: `${progress}%` }}
      />
      <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          className="font-serif text-lg font-medium tracking-tight text-[#141413] hover:opacity-75 dark:text-[#ECEAE4]"
        >
          {AUTHOR.name}
        </a>

        <div className="flex items-center gap-5 sm:gap-6">
          <nav className="hidden items-center gap-5 sm:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] font-medium text-[#5C5A55] transition-colors hover:text-[#141413] dark:text-[#9C988E] dark:hover:text-[#ECEAE4]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={resumeHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 border-b border-[#141413]/30 pb-0.5 font-mono text-xs font-medium text-[#141413] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:border-[#ECEAE4]/30 dark:text-[#ECEAE4] dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
            >
              Resume
              <ArrowUpRight className="h-3 w-3" />
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="flex h-7 w-7 items-center justify-center rounded border border-paper-border text-[#5C5A55] transition-colors hover:border-[#141413]/40 hover:text-[#141413] dark:border-obsidian-border dark:text-[#9C988E] dark:hover:border-[#ECEAE4]/40 dark:hover:text-[#ECEAE4]"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
