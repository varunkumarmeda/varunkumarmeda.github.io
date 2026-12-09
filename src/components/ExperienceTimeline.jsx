import React from 'react';
import { WORK_HISTORY } from '../data/siteData';

export default function ExperienceTimeline() {
  return (
    <section
      id="work"
      className="mx-auto max-w-4xl border-t border-paper-border px-5 py-14 dark:border-obsidian-border sm:px-8"
    >
      <div className="flex items-baseline justify-between">
        <h2 className="font-serif text-2xl font-normal tracking-tight text-[#141413] dark:text-[#ECEAE4]">
          Work Experience
        </h2>
        <span className="font-mono text-xs text-[#78746C] dark:text-[#8E8A80]">
          2024 – Present
        </span>
      </div>

      <div className="mt-8 divide-y divide-paper-border dark:divide-obsidian-border">
        {WORK_HISTORY.map((job) => (
          <article key={`${job.company}-${job.role}`} className="py-8 first:pt-0 last:pb-0">
            <div className="grid gap-4 md:grid-cols-12">
              <div className="md:col-span-4">
                <div className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                  {job.period}
                </div>
                <h3 className="mt-1.5 text-base font-semibold text-[#141413] dark:text-[#ECEAE4]">
                  {job.company}
                </h3>
                <div className="mt-0.5 text-sm text-[#5C5A55] dark:text-[#9C988E]">
                  {job.role} · {job.location}
                </div>
              </div>

              <div className="md:col-span-8">
                <p className="text-sm font-medium text-[#141413] dark:text-[#ECEAE4]">
                  {job.summary}
                </p>

                <ul className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-[#3F3E3A] dark:text-[#C8C4BA]">
                  {job.points.map((point, index) => (
                    <li key={index} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#78746C] dark:bg-[#8E8A80]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 font-mono text-xs text-[#78746C] dark:text-[#8E8A80]">
                  {job.stack.join(' · ')}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
