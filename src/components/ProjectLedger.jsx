import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { AUTHOR, SELECTED_PROJECTS } from '../data/siteData';

const FILTERS = ['All', 'Open Source', 'Data Systems', 'AI & ML'];

export default function ProjectLedger() {
  const [filter, setFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(SELECTED_PROJECTS[0].id);

  const items =
    filter === 'All'
      ? SELECTED_PROJECTS
      : SELECTED_PROJECTS.filter((item) => item.categories.includes(filter));

  return (
    <section
      id="projects"
      className="mx-auto max-w-4xl border-t border-paper-border px-5 py-14 dark:border-obsidian-border sm:px-8"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-baseline">
        <div className="flex items-baseline gap-4">
          <h2 className="font-serif text-2xl font-normal tracking-tight text-[#141413] dark:text-[#ECEAE4]">
            Selected Projects
          </h2>
          <a
            href={AUTHOR.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-0.5 font-mono text-xs text-[#5C5A55] hover:text-[#1D4ED8] dark:text-[#9C988E] dark:hover:text-[#60A5FA]"
          >
            @{AUTHOR.githubHandle}
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        <div className="flex flex-wrap gap-4" role="tablist" aria-label="Filter projects">
          {FILTERS.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab)}
                className={`border-b pb-0.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#1D4ED8] text-[#141413] dark:border-[#60A5FA] dark:text-[#ECEAE4]'
                    : 'border-transparent text-[#78746C] hover:text-[#141413] dark:text-[#8E8A80] dark:hover:text-[#ECEAE4]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-7 divide-y divide-paper-border border-y border-paper-border dark:divide-obsidian-border dark:border-obsidian-border">
        {items.map((project) => {
          const isOpen = expandedId === project.id;
          return (
            <div key={project.id} className="transition-colors hover:bg-paper-muted/45 dark:hover:bg-obsidian-muted/45">
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : project.id)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-4 px-2 py-4 text-left sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-medium text-[#141413] dark:text-[#ECEAE4]">
                      {project.title}
                    </span>
                    <span className="font-mono text-[11px] text-[#78746C] dark:text-[#8E8A80]">
                      {project.context}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#5C5A55] dark:text-[#9C988E]">
                    {project.oneLiner}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3 pt-0.5 sm:pt-0">
                  <span className="hidden font-mono text-xs text-[#78746C] dark:text-[#8E8A80] sm:inline">
                    {project.year}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#78746C] transition-transform duration-150 dark:text-[#8E8A80] ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-paper-border/70 bg-paper-muted/40 px-4 py-4 dark:border-obsidian-border/70 dark:bg-obsidian-muted/40">
                  <p className="max-w-3xl text-sm leading-relaxed text-[#3F3E3A] dark:text-[#C8C4BA]">
                    {project.details}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[#78746C] dark:text-[#8E8A80]">
                      {project.stack.join(' · ')}
                    </span>
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#1D4ED8] hover:underline dark:text-[#60A5FA]"
                      >
                        View repository on GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
