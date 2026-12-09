import React from 'react';
import { BACKGROUND_ITEMS, TOOLKIT_SPEC } from '../data/siteData';

export default function ToolkitAndBackground() {
  return (
    <section
      id="background"
      className="mx-auto max-w-4xl border-t border-paper-border px-5 py-14 dark:border-obsidian-border sm:px-8"
    >
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-6">
          <h2 className="font-serif text-2xl font-normal tracking-tight text-[#141413] dark:text-[#ECEAE4]">
            Tools &amp; Stack
          </h2>

          <dl className="mt-6 divide-y divide-paper-border border-t border-paper-border dark:divide-obsidian-border dark:border-obsidian-border">
            {TOOLKIT_SPEC.map((row) => (
              <div key={row.label} className="py-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#78746C] dark:text-[#8E8A80]">
                  {row.label}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#141413] dark:text-[#ECEAE4]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="md:col-span-6">
          <h2 className="font-serif text-2xl font-normal tracking-tight text-[#141413] dark:text-[#ECEAE4]">
            Education &amp; Recognition
          </h2>

          <div className="mt-6 divide-y divide-paper-border border-t border-paper-border dark:divide-obsidian-border dark:border-obsidian-border">
            {BACKGROUND_ITEMS.map((item) => (
              <div key={item.title} className="py-3.5">
                <h3 className="text-sm font-semibold text-[#141413] dark:text-[#ECEAE4]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#5C5A55] dark:text-[#9C988E]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
