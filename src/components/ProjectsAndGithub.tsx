import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, RefreshCw } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  PROFILE,
  type GithubRepoSummary,
} from '../data/portfolioData';
import { getFallbackGithubRepos, normalizeGithubRepos } from '../utils/opsEngine';

interface ProjectsAndGithubProps {
  isRecruiterMode: boolean;
}

type SyncState = 'loading' | 'live' | 'fallback';

export function ProjectsAndGithub({ isRecruiterMode }: ProjectsAndGithubProps) {
  const [repos, setRepos] = useState<GithubRepoSummary[]>([]);
  const [syncState, setSyncState] = useState<SyncState>('loading');

  const fetchRepos = useCallback(async (signal?: AbortSignal) => {
    setSyncState('loading');
    try {
      const response = await fetch(
        `https://api.github.com/users/${PROFILE.githubHandle}/repos?sort=updated&per_page=6`,
        { signal },
      );
      if (!response.ok) {
        throw new Error(`GitHub API returned ${response.status}`);
      }
      const data: unknown = await response.json();
      const normalized = normalizeGithubRepos(data);
      if (normalized.length > 0) {
        setRepos(normalized);
        setSyncState('live');
      } else {
        setRepos(getFallbackGithubRepos());
        setSyncState('fallback');
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }
      setRepos(getFallbackGithubRepos());
      setSyncState('fallback');
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchRepos(controller.signal);
    return () => controller.abort();
  }, [fetchRepos]);

  return (
    <section id="projects" className="py-16 border-t border-slate-200 dark:border-slate-800/80">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-sky-600 dark:text-sky-400">
            Verified Engineering Work
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 md:text-3xl">
            Featured Cloud Projects &amp; GitHub Repositories
          </h2>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono text-slate-600 dark:text-slate-400 print:hidden">
          <span data-testid="github-sync-status">
            {syncState === 'loading' && 'Syncing GitHub API...'}
            {syncState === 'live' && `Live GitHub Sync · ${repos.length} repositories`}
            {syncState === 'fallback' &&
              `Curated GitHub Blueprint · @${PROFILE.githubHandle}`}
          </span>
          <button
            type="button"
            onClick={() => fetchRepos()}
            aria-label="Refresh GitHub repositories"
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RefreshCw className="h-3 w-3" aria-hidden="true" />
            <span>Sync</span>
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {FEATURED_PROJECTS.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0C121E]"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-amber-600 dark:text-amber-400">
                <span>{project.year}</span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="text-slate-600 dark:text-slate-400">
                  {project.stack.join(' / ')}
                </span>
              </div>

              <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-50">
                {project.title}
              </h3>

              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{project.problem}</p>

              {!isRecruiterMode && (
                <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  {project.highlights.map((bullet) => (
                    <li key={bullet} className="leading-relaxed">
                      • {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Verified Outcome
              </p>
              <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">
                {project.outcome}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 print:hidden">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Recent Repositories (@{PROFILE.githubHandle})
          </h3>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-600 hover:underline dark:text-sky-400 whitespace-nowrap shrink-0"
          >
            <span>View GitHub Profile</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {syncState === 'loading' ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((slot) => (
              <div
                key={slot}
                className="h-36 animate-pulse rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900/50"
              />
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-sky-500 dark:border-slate-800 dark:bg-[#0C121E] dark:hover:border-sky-400"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="truncate font-mono text-sm font-semibold text-sky-700 group-hover:underline dark:text-sky-400">
                      {repo.name}
                    </h4>
                    <ExternalLink
                      className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-sky-500"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  <span>{repo.language}</span>
                  <span aria-hidden="true">·</span>
                  <span>{repo.stars} stars</span>
                  <span aria-hidden="true">·</span>
                  <span>Updated {repo.updatedAt}</span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
