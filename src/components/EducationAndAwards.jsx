import React from 'react';
import { GraduationCap, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION } from '../data/portfolioData';

export default function EducationAndAwards() {
  return (
    <section
      id="education"
      className="border-t border-slate-200/80 bg-slate-100/60 dark:border-slate-800/80 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            04 / Background & Recognition
          </span>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Education & Achievements
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <p className="mt-4 font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
                {EDUCATION.period} · {EDUCATION.location}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                {EDUCATION.school}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {EDUCATION.degree}
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                CGPA: {EDUCATION.cgpa}
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
                    <Trophy className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
