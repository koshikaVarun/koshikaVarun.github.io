import { useState } from 'react';
import { Printer } from 'lucide-react';
import {
  CREDENTIALS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILL_DOMAINS,
  type SkillCategoryId,
} from '../data/portfolioData';
import { filterSkillDomains } from '../utils/opsEngine';

interface ExperienceAndSkillsProps {
  isRecruiterMode: boolean;
  onOpenContact: () => void;
  onPrintResume: () => void;
}

const SKILL_FILTERS: { id: SkillCategoryId; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'cloud', label: 'AWS & Networking' },
  { id: 'iac', label: 'IaC & CI/CD' },
  { id: 'containers', label: 'Containers' },
  { id: 'security', label: 'Security & Linux' },
];

export function ExperienceAndSkills({
  isRecruiterMode,
  onOpenContact,
  onPrintResume,
}: ExperienceAndSkillsProps) {
  const [activeFilter, setActiveFilter] = useState<SkillCategoryId>('all');
  const visibleDomains = filterSkillDomains(SKILL_DOMAINS, activeFilter);

  return (
    <>
      <section
        id="experience"
        className="py-16 border-t border-slate-200 dark:border-slate-800/80"
      >
        <div className="mb-8">
          <p className="text-xs font-medium tracking-wide text-sky-600 dark:text-sky-400">
            Career History &amp; Credentials
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 md:text-3xl">
            Production Experience, Certifications &amp; Education
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0C121E] lg:col-span-7">
            {EXPERIENCES.map((exp) => (
              <article key={exp.id} className="p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-amber-600 dark:text-amber-400">
                  <span>{exp.period}</span>
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                  <span className="text-slate-600 dark:text-slate-400">{exp.location}</span>
                </div>

                <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-50">
                  {exp.role}
                </h3>
                <p className="mt-0.5 text-sm font-semibold text-sky-700 dark:text-sky-400">
                  {exp.company}
                </p>

                {isRecruiterMode ? (
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {exp.executiveSummary}
                  </p>
                ) : (
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {exp.bullets.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0C121E]">
              <p className="text-xs font-medium tracking-wide text-sky-600 dark:text-sky-400">
                Credentials
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-50">
                Certifications &amp; Training
              </h3>
              <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
                {CREDENTIALS.map((cred) => (
                  <li key={cred.title} className="py-3 first:pt-0 last:pb-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {cred.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                      {cred.issuer} · {cred.year}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0C121E]">
              <p className="text-xs font-medium tracking-wide text-sky-600 dark:text-sky-400">
                Academic Background
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-50">
                {EDUCATION.degree}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {EDUCATION.institution}
              </p>
              <p className="mt-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                {EDUCATION.location} · {EDUCATION.year}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0C121E] print:hidden">
              <p className="text-xs font-medium tracking-wide text-emerald-700 dark:text-emerald-400">
                {PROFILE.availability}
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-50">
                Cloud Engineer · DevOps · SRE
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Available for full-time infrastructure, cloud operations, and DevOps engineering
                opportunities.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="whitespace-nowrap shrink-0 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 cursor-pointer"
                >
                  Open Contact Details
                </button>
                <button
                  type="button"
                  onClick={onPrintResume}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Save Resume PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="skills"
        className="py-16 border-t border-slate-200 dark:border-slate-800/80"
      >
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-sky-600 dark:text-sky-400">
              Technical Capabilities
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 md:text-3xl">
              Interactive Skills Matrix
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900 print:hidden"
            role="group"
            aria-label="Filter skills by domain"
          >
            {SKILL_FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="skills-grid"
          className="grid gap-6 md:grid-cols-2"
        >
          {visibleDomains.map((domain) => (
            <div
              key={domain.id}
              data-testid={`skill-domain-${domain.id}`}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0C121E]"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                {domain.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {domain.description}
              </p>

              <dl className="mt-5 divide-y divide-slate-200 border-t border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                {domain.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-200 whitespace-nowrap shrink-0">
                      {item.name}
                    </dt>
                    <dd className="text-xs text-slate-600 dark:text-slate-400 sm:text-right">
                      {item.focus}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
