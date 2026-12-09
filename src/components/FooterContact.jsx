import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { AUTHOR } from '../data/siteData';

export default function FooterContact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(AUTHOR.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${AUTHOR.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="mx-auto max-w-4xl border-t border-paper-border px-5 pb-16 pt-14 dark:border-obsidian-border sm:px-8"
    >
      <h2 className="font-serif text-2xl font-normal tracking-tight text-[#141413] dark:text-[#ECEAE4]">
        Get in Touch
      </h2>

      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#3F3E3A] dark:text-[#C8C4BA]">
        If you&apos;re hiring for Snowflake, dbt, or AWS data engineering roles—or want to chat about ELT migrations and MCP tooling—feel free to reach out directly.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <a
          href={`mailto:${AUTHOR.email}`}
          className="font-medium text-[#1D4ED8] underline decoration-[#1D4ED8]/35 underline-offset-4 hover:decoration-[#1D4ED8] dark:text-[#60A5FA] dark:decoration-[#60A5FA]/35 dark:hover:decoration-[#60A5FA]"
        >
          Email Me
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5C5A55] hover:text-[#141413] dark:text-[#9C988E] dark:hover:text-[#ECEAE4]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-emerald-700 dark:text-emerald-400">Copied email</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>{AUTHOR.email}</span>
            </>
          )}
        </button>

        <a
          href={AUTHOR.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-medium text-[#141413] hover:text-[#1D4ED8] dark:text-[#ECEAE4] dark:hover:text-[#60A5FA]"
        >
          LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <a
          href={AUTHOR.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-medium text-[#141413] hover:text-[#1D4ED8] dark:text-[#ECEAE4] dark:hover:text-[#60A5FA]"
        >
          GitHub
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <a
          href={`${import.meta.env.BASE_URL}resume.pdf`}
          download="Varun_Kumar_Meda_Resume.pdf"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5C5A55] hover:text-[#141413] dark:text-[#9C988E] dark:hover:text-[#ECEAE4]"
        >
          <Download className="h-3.5 w-3.5" />
          Resume PDF
        </a>
      </div>

      <div className="mt-12 flex flex-col justify-between gap-2 border-t border-paper-border pt-6 font-mono text-xs text-[#78746C] dark:border-obsidian-border dark:text-[#8E8A80] sm:flex-row">
        <span>{AUTHOR.name} · {AUTHOR.location}</span>
        <span>Updated Dec {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
