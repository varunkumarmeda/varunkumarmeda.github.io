import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mb-10">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
          01 / Work History
        </span>
        <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Experience
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Building reliable cloud data warehouses, governed dbt ELT pipelines, and AI-driven engineering workflows.
        </p>
      </div>

      <div className="relative space-y-8 before:absolute before:left-4 before:top-2 before:hidden before:h-[calc(100%-1rem)] before:w-px before:bg-slate-200 dark:before:bg-slate-800 md:before:block">
        {EXPERIENCES.map((exp) => (
          <article
            key={`${exp.company}-${exp.role}`}
            className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80 md:ml-10"
          >
            <span
              className={`absolute -left-[2.15rem] top-7 hidden h-3.5 w-3.5 rounded-full border-2 border-white dark:border-slate-950 md:block ${
                exp.current ? 'bg-sky-500 ring-4 ring-sky-500/20' : 'bg-slate-400 dark:bg-slate-600'
              }`}
            />

            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800 sm:flex-row sm:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {exp.role}
                  </h3>
                  {exp.current && (
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                      Current
                    </span>
                  )}
                </div>
                <div className="mt-1 flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-sky-400">
                  <Briefcase className="h-4 w-4" />
                  <span>{exp.company}</span>
                </div>
              </div>

              <div className="flex flex-col gap-1 text-xs text-slate-500 dark:text-slate-400 sm:items-end">
                <span className="inline-flex items-center gap-1.5 font-mono font-medium">
                  <Calendar className="h-3.5 w-3.5" />
                  {exp.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  {exp.location}
                </span>
              </div>
            </div>

            <ul className="mt-5 space-y-3">
              {exp.highlights.map((item) => (
                <li key={item.area} className="flex gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                  <div>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {item.area}:{' '}
                    </span>
                    {item.text}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
