import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ARCHITECTURE_NODES, type CodeArtifact } from '../data/portfolioData';
import { getArtifactIdForNode } from '../utils/opsEngine';
import { CodeArtifactViewer } from './CodeArtifactViewer';

interface ArchitectureBlueprintProps {
  isRecruiterMode: boolean;
}

export function ArchitectureBlueprint({ isRecruiterMode }: ArchitectureBlueprintProps) {
  const [selectedId, setSelectedId] = useState<string>(ARCHITECTURE_NODES[0].id);
  const [activeArtifactId, setActiveArtifactId] = useState<CodeArtifact['id']>('terraform');
  const selectedNode =
    ARCHITECTURE_NODES.find((node) => node.id === selectedId) ?? ARCHITECTURE_NODES[0];

  const handleSelectNode = (nodeId: string) => {
    setSelectedId(nodeId);
    setActiveArtifactId(getArtifactIdForNode(nodeId));
  };

  return (
    <section
      id="architecture"
      className="py-16 border-t border-slate-200 dark:border-slate-800/80 print:hidden"
    >
      <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-sky-600 dark:text-sky-400">
            Infrastructure Blueprint
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 md:text-3xl">
            Multi-Tier AWS VPC &amp; CI/CD Architecture
          </h2>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Select any layer to inspect engineering decisions and trade-offs.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
            <span className="font-mono text-xs font-medium text-slate-700 dark:text-slate-300">
              AWS VPC (10.0.0.0/16) · Modular Terraform + GitHub Actions
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Multi-AZ Isolation
            </span>
          </div>

          <div
            className="grid flex-1 gap-3 sm:grid-cols-2"
            role="group"
            aria-label="AWS Architecture Layers"
          >
            {ARCHITECTURE_NODES.map((node, index) => {
              const isSelected = node.id === selectedNode.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectNode(node.id)}
                  className={`group flex flex-col justify-between rounded-xl border p-5 text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
                    isSelected
                      ? 'border-sky-600 bg-sky-50/80 dark:border-sky-400 dark:bg-sky-950/35'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-[#0C121E] dark:hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span
                        className={
                          isSelected
                            ? 'text-sky-700 dark:text-sky-300 font-semibold'
                            : 'text-amber-600 dark:text-amber-400'
                        }
                      >
                        0{index + 1}. {node.layer}
                      </span>
                      <ArrowRight
                        className={`h-3.5 w-3.5 transition-transform ${
                          isSelected
                            ? 'translate-x-0.5 text-sky-600 dark:text-sky-400'
                            : 'text-slate-400 group-hover:translate-x-0.5'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                      {node.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-xs text-slate-600 dark:text-slate-400 font-mono">
                    {node.subnet}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="architecture-inspector"
          className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0C121E] lg:col-span-5"
        >
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-amber-600 dark:text-amber-400">
              <span>{selectedNode.layer}</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-500 dark:text-slate-400">{selectedNode.subnet}</span>
            </div>
            <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-50">
              {selectedNode.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {selectedNode.summary}
            </p>

            <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                {isRecruiterMode ? 'Business & Reliability Impact' : 'Engineering Trade-Off & Rationale'}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedNode.tradeoff}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Enforced Controls
            </p>
            <ul className="space-y-1.5">
              {selectedNode.controls.map((control) => (
                <li
                  key={control}
                  className="flex items-center gap-2 text-xs font-mono text-slate-700 dark:text-slate-300"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>{control}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <CodeArtifactViewer
        activeArtifactId={activeArtifactId}
        onSelectArtifact={setActiveArtifactId}
      />
    </section>
  );
}
