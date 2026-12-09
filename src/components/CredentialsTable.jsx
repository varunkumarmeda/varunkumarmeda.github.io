import React from 'react';
import { CERTIFICATIONS_LIST } from '../data/siteData';

export default function CredentialsTable() {
  return (
    <section
      id="credentials"
      className="mx-auto max-w-4xl border-t border-paper-border px-5 py-14 dark:border-obsidian-border sm:px-8"
    >
      <div className="flex items-baseline justify-between">
        <h2 className="font-serif text-2xl font-normal tracking-tight text-[#141413] dark:text-[#ECEAE4]">
          Certifications
        </h2>
        <span className="font-mono text-xs text-[#78746C] dark:text-[#8E8A80]">
          {CERTIFICATIONS_LIST.length} active credentials
        </span>
      </div>

      <div className="mt-7 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-paper-border font-mono text-[11px] uppercase tracking-wider text-[#78746C] dark:border-obsidian-border dark:text-[#8E8A80]">
              <th className="py-2.5 pr-4 font-medium">Credential</th>
              <th className="py-2.5 pr-4 font-medium">Issuer</th>
              <th className="py-2.5 text-right font-medium">Issued / ID</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-paper-border dark:divide-obsidian-border">
            {CERTIFICATIONS_LIST.map((cert) => (
              <tr key={cert.name} className="align-top">
                <td className="py-3.5 pr-4 font-medium text-[#141413] dark:text-[#ECEAE4]">
                  {cert.name}
                </td>
                <td className="py-3.5 pr-4 text-[#5C5A55] dark:text-[#9C988E]">
                  {cert.issuer}
                </td>
                <td className="py-3.5 text-right font-mono text-xs text-[#5C5A55] dark:text-[#9C988E]">
                  <div>{cert.issued}</div>
                  {cert.credentialId && (
                    <div className="mt-0.5 text-[11px] text-[#78746C] dark:text-[#8E8A80]">
                      {cert.credentialId}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
