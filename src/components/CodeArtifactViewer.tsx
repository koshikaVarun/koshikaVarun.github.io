import { useState } from 'react';
import { Check, Copy, FileCode2 } from 'lucide-react';
import { CODE_ARTIFACTS, type CodeArtifact } from '../data/portfolioData';
import { copyTextToClipboard } from '../utils/opsEngine';

interface CodeArtifactViewerProps {
  activeArtifactId: CodeArtifact['id'];
  onSelectArtifact: (id: CodeArtifact['id']) => void;
}

export function CodeArtifactViewer({
  activeArtifactId,
  onSelectArtifact,
}: CodeArtifactViewerProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeArtifact =
    CODE_ARTIFACTS.find((artifact) => artifact.id === activeArtifactId) ?? CODE_ARTIFACTS[0];

  const codeLines = activeArtifact.code.split('\n');

  const handleCopy = async () => {
    const copied = await copyTextToClipboard(activeArtifact.code);
    if (copied) {
      setCopiedId(activeArtifact.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } else {
      setCopiedId(null);
    }
  };

  return (
    <div
      data-testid="code-artifact-viewer"
      className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0C121E] print:hidden"
    >
      <div className="flex flex-col gap-4 border-b border-slate-200 p-5 dark:border-slate-800 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-sky-600 dark:text-sky-400">
            <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Infrastructure &amp; Pipeline Source Artifacts</span>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {activeArtifact.summary}
          </p>
        </div>

        <div
          className="flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900"
          role="group"
          aria-label="Select infrastructure artifact"
        >
          {CODE_ARTIFACTS.map((artifact) => {
            const isActive = artifact.id === activeArtifact.id;
            return (
              <button
                key={artifact.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectArtifact(artifact.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {artifact.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-[#070B12] text-slate-100">
        <div className="flex items-center justify-between gap-4 border-b border-slate-800 bg-[#0C1322] px-5 py-2.5">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
            <span className="font-semibold text-sky-400">{activeArtifact.filename}</span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span className="text-slate-400">{activeArtifact.language}</span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 font-mono text-xs text-slate-200 transition-colors hover:border-sky-500/60 hover:text-sky-300 cursor-pointer"
          >
            {copiedId === activeArtifact.id ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Snippet</span>
              </>
            )}
          </button>
        </div>

        <div className="max-h-[340px] overflow-auto px-4 py-4 font-mono text-xs leading-relaxed">
          <table className="w-full border-collapse">
            <tbody>
              {codeLines.map((line, index) => (
                <tr key={index} className="hover:bg-slate-900/50">
                  <td className="w-10 select-none pr-4 text-right tabular-nums text-slate-500">
                    {index + 1}
                  </td>
                  <td className="whitespace-pre text-slate-200">{line || ' '}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
