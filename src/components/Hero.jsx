import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Database,
  Download,
  Github,
  Linkedin,
  MapPin,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Hero({ onResumeClick }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-grid-pattern dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-sky-200 bg-sky-50/90 px-3.5 py-1 text-xs font-medium text-sky-800 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{PROFILE.role}</span>
              <span className="text-slate-400 dark:text-slate-500">•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {PROFILE.location}
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              {PROFILE.name}
            </h1>

            <p className="mt-4 text-lg font-medium text-sky-700 dark:text-sky-400 sm:text-xl">
              {PROFILE.headline}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onResumeClick}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </button>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-400"
              >
                Featured Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-slate-600 dark:text-slate-400">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-slate-950 dark:hover:text-white"
              >
                <Github className="h-4 w-4" />
                github.com/{PROFILE.githubHandle}
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-slate-950 dark:hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
                linkedin.com/{PROFILE.linkedinHandle}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-lg shadow-slate-200/50 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 dark:shadow-none">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 dark:border-slate-800">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <Terminal className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                  <span>elt_pipeline_architecture.yml</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  QA → PROD
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {PROFILE.pipelineStages.map((stage) => (
                  <div
                    key={stage.step}
                    className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/70"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
                        {stage.step}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {stage.name}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {stage.sub}
                        </div>
                      </div>
                    </div>
                    <span className="rounded-md bg-white px-2 py-1 font-mono text-[11px] font-medium text-slate-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-sky-300 dark:ring-slate-700">
                      {stage.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-sky-50/80 px-3.5 py-2.5 text-xs text-sky-900 dark:bg-sky-500/10 dark:text-sky-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Database className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                  Certified: SnowPro Core &amp; Native Apps · AWS DE &amp; AI · Fivetran HVR
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {PROFILE.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-200/90 bg-white/90 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90"
            >
              <div className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-0.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
                {metric.label}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
