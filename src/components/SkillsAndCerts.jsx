import React from 'react';
import { Award, Layers } from 'lucide-react';
import { CERTIFICATIONS, SKILL_GROUPS } from '../data/portfolioData';

export default function SkillsAndCerts() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div>
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
          03 / Credentials & Stack
        </span>
        <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Certifications & Technical Skills
        </h2>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.name}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/90"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                  <Award className="h-3.5 w-3.5" />
                  {cert.shortCode}
                </span>
                <span className="text-right text-xs font-medium text-slate-500 dark:text-slate-400">
                  {cert.issuer}
                </span>
              </div>
              <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
                {cert.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {cert.focus}
              </p>
            </div>
            {(cert.issued || cert.credentialId) && (
              <div className="mt-4 border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <div>{cert.issued}</div>
                {cert.credentialId && (
                  <div className="mt-0.5 truncate text-slate-400 dark:text-slate-500">
                    ID: {cert.credentialId}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/80"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Layers className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <span>{group.category}</span>
            </div>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
