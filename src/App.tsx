import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, Mail, Printer } from 'lucide-react';
import { ArchitectureBlueprint } from './components/ArchitectureBlueprint';
import { CloudWatchTelemetry } from './components/CloudWatchTelemetry';
import { ContactDialog } from './components/ContactDialog';
import { ExperienceAndSkills } from './components/ExperienceAndSkills';
import { OpsTerminal } from './components/OpsTerminal';
import { ProjectsAndGithub } from './components/ProjectsAndGithub';
import { KPI_METRICS, PROFILE } from './data/portfolioData';

type ViewMode = 'ops' | 'recruiter';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    try {
      const saved = window.localStorage.getItem('portfolio_view_mode');
      return saved === 'recruiter' ? 'recruiter' : 'ops';
    } catch {
      return 'ops';
    }
  });
  const [contactOpen, setContactOpen] = useState(false);

  const isRecruiterMode = viewMode === 'recruiter';

  useEffect(() => {
    const root = document.documentElement;
    if (viewMode === 'ops') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    try {
      window.localStorage.setItem('portfolio_view_mode', viewMode);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [viewMode]);

  const handlePrintResume = useCallback(() => {
    const root = document.documentElement;
    const wasDark = root.classList.contains('dark');
    if (wasDark) {
      root.classList.remove('dark');
    }

    const restoreTheme = () => {
      if (wasDark && viewMode === 'ops') {
        root.classList.add('dark');
      }
      window.removeEventListener('afterprint', restoreTheme);
    };

    window.addEventListener('afterprint', restoreTheme);
    window.setTimeout(() => {
      window.print();
      window.setTimeout(restoreTheme, 500);
    }, 40);
  }, [viewMode]);

  return (
    <div
      id="top"
      data-theme-mode={viewMode}
      className="min-h-screen ops-grid-surface bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#070B12] dark:text-slate-100 print:bg-white print:text-slate-900 print:transition-none"
    >
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#070B12]/90 print:hidden">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0"
          >
            {PROFILE.name}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400"
          >
            <a
              href="#architecture"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline dark:hover:text-slate-100"
            >
              Architecture
            </a>
            <a
              href="#telemetry"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline dark:hover:text-slate-100"
            >
              Telemetry
            </a>
            <a
              href="#projects"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline dark:hover:text-slate-100"
            >
              Projects
            </a>
            <a
              href="#experience"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline dark:hover:text-slate-100"
            >
              Experience
            </a>
            <a
              href="#skills"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline dark:hover:text-slate-100"
            >
              Skills
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="whitespace-nowrap shrink-0 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <div
          data-testid="print-resume-header"
          className="hidden border-b border-slate-300 pb-4 pt-2 print:block"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{PROFILE.name}</h1>
              <p className="text-sm font-semibold text-sky-700">{PROFILE.role}</p>
            </div>
            <div className="text-right font-mono text-xs text-slate-700">
              <p>{PROFILE.email}</p>
              <p>
                {PROFILE.location} · {PROFILE.linkedinHandle} · github.com/{PROFILE.githubHandle}
              </p>
            </div>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-700">{PROFILE.recruiterLead}</p>
        </div>

        <section className="py-12 lg:py-16 print:py-4">
          <div className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-5 dark:border-slate-800/80 sm:flex-row sm:items-center sm:justify-between print:hidden">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-slate-600 dark:text-slate-400">
              <span className="whitespace-nowrap">{PROFILE.certificationLead}</span>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <span className="whitespace-nowrap">{PROFILE.location}</span>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <span className="whitespace-nowrap text-emerald-700 dark:text-emerald-400">
                24×7 US SaaS Ops
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
              <div
                className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900"
                role="group"
                aria-label="Presentation mode"
              >
                <button
                  type="button"
                  aria-pressed={viewMode === 'ops'}
                  onClick={() => setViewMode('ops')}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    viewMode === 'ops'
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  Cloud Ops Console
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'recruiter'}
                  onClick={() => setViewMode('recruiter')}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    viewMode === 'recruiter'
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  Recruiter Quick-View
                </button>
              </div>

              <button
                type="button"
                onClick={handlePrintResume}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Save Resume PDF</span>
              </button>
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch print:hidden">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-sm font-semibold text-sky-600 dark:text-sky-400">
                  {PROFILE.role}
                </p>
                <h1 className="mt-3 text-balance text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl">
                  {PROFILE.headline}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {isRecruiterMode ? PROFILE.recruiterLead : PROFILE.opsLead}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Me</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <span>GitHub (@{PROFILE.githubHandle})</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-2 py-2 text-sm font-medium text-slate-700 hover:text-sky-600 hover:underline dark:text-slate-300 dark:hover:text-sky-400"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <OpsTerminal />
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {KPI_METRICS.map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0C121E]"
              >
                <div className="font-mono text-2xl font-bold tabular-nums text-sky-700 dark:text-sky-400">
                  {kpi.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {kpi.label}
                </div>
                <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {kpi.context}
                </div>
              </div>
            ))}
          </div>
        </section>

        <ArchitectureBlueprint isRecruiterMode={isRecruiterMode} />
        <CloudWatchTelemetry />
        <ProjectsAndGithub isRecruiterMode={isRecruiterMode} />
        <ExperienceAndSkills
          isRecruiterMode={isRecruiterMode}
          onOpenContact={() => setContactOpen(true)}
          onPrintResume={handlePrintResume}
        />
      </main>

      <footer className="border-t border-slate-200 py-10 text-sm text-slate-600 dark:border-slate-800/80 dark:text-slate-400 print:hidden">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <p>
            © 2026 {PROFILE.name} · {PROFILE.location}
          </p>
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-slate-900 hover:underline dark:hover:text-slate-100"
            >
              Email
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 hover:underline dark:hover:text-slate-100"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 hover:underline dark:hover:text-slate-100"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      <ContactDialog
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        onPrintResume={handlePrintResume}
      />
    </div>
  );
}
