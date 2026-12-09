import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { AUTHOR } from '../data/siteData';

function formatBengaluruTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return null;
  }
}

export default function HeroSection() {
  const [istTime, setIstTime] = useState(formatBengaluruTime);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setIstTime(formatBengaluruTime()), 30000);
    return () => clearInterval(id);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(AUTHOR.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${AUTHOR.email}`;
    }
  };

  return (
    <section id="top" className="mx-auto max-w-4xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#5C5A55] dark:text-[#9C988E]">
        <span>{AUTHOR.location}</span>
        {istTime && (
          <>
            <span aria-hidden="true">/</span>
            <span className="tabular-nums">{istTime} IST</span>
          </>
        )}
        <span aria-hidden="true">/</span>
        <span>{AUTHOR.role}</span>
      </div>

      <h1 className="mt-5 max-w-3xl font-serif text-[2.25rem] font-normal leading-[1.15] tracking-[-0.02em] text-[#141413] dark:text-[#ECEAE4] sm:text-[3rem]">
        {AUTHOR.headline}
      </h1>

      <div className="mt-10 grid gap-10 border-t border-paper-border pt-8 dark:border-obsidian-border md:grid-cols-12">
        <div className="space-y-4 text-[15px] leading-[1.7] text-[#3F3E3A] dark:text-[#C8C4BA] md:col-span-7">
          {AUTHOR.introParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 text-sm">
            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              download="Varun_Kumar_Meda_Resume.pdf"
              className="inline-flex items-center gap-1.5 font-medium text-[#1D4ED8] underline decoration-[#1D4ED8]/35 underline-offset-4 hover:decoration-[#1D4ED8] dark:text-[#60A5FA] dark:decoration-[#60A5FA]/35 dark:hover:decoration-[#60A5FA]"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume (PDF)
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5C5A55] underline decoration-paper-border underline-offset-4 transition-colors hover:text-[#141413] dark:text-[#9C988E] dark:decoration-obsidian-border dark:hover:text-[#ECEAE4]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-emerald-700 dark:text-emerald-400">Copied {AUTHOR.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{AUTHOR.email}</span>
                </>
              )}
            </button>

            <a
              href={AUTHOR.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#5C5A55] hover:text-[#141413] dark:text-[#9C988E] dark:hover:text-[#ECEAE4]"
            >
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>

            <a
              href={AUTHOR.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#5C5A55] hover:text-[#141413] dark:text-[#9C988E] dark:hover:text-[#ECEAE4]"
            >
              LinkedIn
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        <aside className="md:col-span-5">
          <div className="border border-paper-border bg-paper-muted/60 p-4 dark:border-obsidian-border dark:bg-obsidian-muted/60">
            <div className="border-b border-paper-border pb-2 font-mono text-[11px] uppercase tracking-wider text-[#5C5A55] dark:border-obsidian-border dark:text-[#9C988E]">
              At a glance
            </div>
            <dl className="divide-y divide-paper-border dark:divide-obsidian-border">
              {AUTHOR.ledgerFacts.map((fact) => (
                <div key={fact.label} className="py-2.5">
                  <dt className="font-mono text-[11px] text-[#78746C] dark:text-[#8E8A80]">
                    {fact.label}
                  </dt>
                  <dd className="mt-0.5 text-[13px] font-medium text-[#141413] dark:text-[#ECEAE4]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}
