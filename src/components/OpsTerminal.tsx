import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Terminal } from 'lucide-react';
import { executeTerminalCommand } from '../utils/opsEngine';

interface TerminalLine {
  id: number;
  text: string;
  tone: 'command' | 'info' | 'success' | 'error';
}

const INITIAL_LINES: TerminalLine[] = [
  {
    id: 1,
    text: 'AWS Operations Bastion Ready — Interactive Portfolio CLI',
    tone: 'success',
  },
  {
    id: 2,
    text: "Type 'help' or select a quick command below to inspect workflows.",
    tone: 'info',
  },
];

const QUICK_COMMANDS = [
  'whoami',
  'terraform plan',
  'cicd status',
  'journalctl',
  'netstat',
  'systemctl',
  'df -h',
  'runbook',
  'clear',
] as const;

export function OpsTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const nextIdRef = useRef(3);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const runCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const result = executeTerminalCommand(trimmed);
    if (result.clear) {
      setLines([]);
      setHistory((prev) => [trimmed, ...prev].slice(0, 20));
      setHistoryIndex(-1);
      return;
    }

    const cmdLine: TerminalLine = {
      id: nextIdRef.current++,
      text: `$ ${trimmed}`,
      tone: 'command',
    };
    const outLine: TerminalLine = {
      id: nextIdRef.current++,
      text: result.output,
      tone: result.tone,
    };

    setLines((prev) => [...prev, cmdLine, outLine]);
    setHistory((prev) => [trimmed, ...prev].slice(0, 20));
    setHistoryIndex(-1);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      if (history.length === 0) return;
      event.preventDefault();
      const nextIndex = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    } else if (event.key === 'ArrowDown') {
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
        return;
      }
      event.preventDefault();
      const nextIndex = historyIndex - 1;
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    }
  };

  const getLineClass = (tone: TerminalLine['tone']) => {
    switch (tone) {
      case 'command':
        return 'text-sky-400 font-medium';
      case 'success':
        return 'text-emerald-400';
      case 'error':
        return 'text-rose-400';
      default:
        return 'text-slate-300';
    }
  };

  return (
    <section
      aria-label="Interactive Cloud Operations Terminal"
      className="flex h-full min-h-[420px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#0A0F1A] text-slate-100 dark:border-slate-800"
    >
      <div className="flex items-center justify-between border-b border-slate-800 bg-[#0F172A] px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-300 font-mono">
          <Terminal className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
          <span>arun@aws-prod-bastion:~</span>
        </div>
        <span className="text-xs text-slate-400 font-mono">interactive shell</span>
      </div>

      <div
        ref={scrollRef}
        data-testid="terminal-output"
        className="flex-1 space-y-2.5 overflow-y-auto p-4 font-mono text-xs leading-relaxed max-h-[290px]"
      >
        {lines.length === 0 ? (
          <p className="text-slate-500">Terminal buffer cleared. Type &apos;help&apos; to begin.</p>
        ) : (
          lines.map((line) => (
            <pre
              key={line.id}
              className={`whitespace-pre-wrap break-words font-mono ${getLineClass(line.tone)}`}
            >
              {line.text}
            </pre>
          ))
        )}
      </div>

      <div
        className="flex flex-wrap gap-1.5 border-t border-slate-800 bg-[#0C1322] px-3 py-2"
        role="group"
        aria-label="Quick terminal commands"
      >
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="whitespace-nowrap shrink-0 rounded-md border border-slate-700/80 bg-slate-800/80 px-2 py-1 font-mono text-[11px] text-sky-300 transition-colors hover:border-sky-500/60 hover:bg-slate-800 hover:text-sky-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-slate-800 bg-[#070B12] px-4 py-3 font-mono text-xs"
      >
        <span className="text-emerald-400 select-none" aria-hidden="true">
          $
        </span>
        <label htmlFor="ops-terminal-input" className="sr-only">
          Terminal command
        </label>
        <input
          id="ops-terminal-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a command (help, whoami, terraform plan)..."
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
        />
      </form>
    </section>
  );
}
