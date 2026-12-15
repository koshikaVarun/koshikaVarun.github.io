import { useEffect, useRef, useState } from 'react';
import { Activity, RotateCcw } from 'lucide-react';
import {
  generateNominalTelemetry,
  getIncidentTelemetry,
  type TelemetrySnapshot,
  type TelemetryStatus,
} from '../utils/opsEngine';

const RCA_STEPS = [
  '[ALERT] CloudWatch Alarm Triggered: High CPU (91%) & /var/log Disk (86%) during US reporting window',
  '> Inspecting service health: systemctl status app.service && journalctl -u app.service --since "10 min ago"',
  '> Auditing socket & process saturation: netstat -tulnp | head -n 20 && top -b -n1',
  '> Executing automated Bash log-rotation & /var/log cleanup script...',
  '[RESOLVED] Rotated 14 GB stale logs and restarted stalled worker via systemd. Metrics nominal. 0 customer SLA breach.',
];

export function CloudWatchTelemetry() {
  const [telemetry, setTelemetry] = useState<TelemetrySnapshot>(() =>
    getIncidentTelemetry('nominal'),
  );
  const [phase, setPhase] = useState<'idle' | 'alarm' | 'resolved'>('idle');
  const [rcaLines, setRcaLines] = useState<string[]>([]);
  const timersRef = useRef<number[]>([]);

  const clearScheduledTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      if (phase === 'alarm') return;
      setTelemetry(generateNominalTelemetry());
    }, 2600);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [phase]);

  useEffect(() => {
    return () => {
      clearScheduledTimers();
    };
  }, []);

  const triggerIncident = () => {
    if (phase === 'alarm') return;
    clearScheduledTimers();
    setPhase('alarm');
    setTelemetry(getIncidentTelemetry('alarm'));
    setRcaLines([RCA_STEPS[0], RCA_STEPS[1]]);

    const t1 = window.setTimeout(() => {
      setRcaLines((prev) => [...prev, RCA_STEPS[2], RCA_STEPS[3]]);
    }, 900);

    const t2 = window.setTimeout(() => {
      setTelemetry(getIncidentTelemetry('resolved'));
      setRcaLines(RCA_STEPS);
      setPhase('resolved');
    }, 2200);

    timersRef.current = [t1, t2];
  };

  const resetSimulation = () => {
    clearScheduledTimers();
    setPhase('idle');
    setRcaLines([]);
    setTelemetry(getIncidentTelemetry('nominal'));
  };

  const getStatusBadgeStyles = (status: TelemetryStatus) => {
    if (status === 'Critical') {
      return {
        text: 'text-rose-600 dark:text-rose-400',
        bar: 'bg-rose-500',
      };
    }
    if (status === 'Warning') {
      return {
        text: 'text-amber-600 dark:text-amber-400',
        bar: 'bg-amber-500',
      };
    }
    return {
      text: 'text-emerald-600 dark:text-emerald-400',
      bar: 'bg-emerald-500',
    };
  };

  const metrics = [
    {
      label: 'EC2 CPU Utilization',
      display: `${telemetry.cpu}%`,
      percent: telemetry.cpu,
      status: telemetry.cpuStatus,
    },
    {
      label: 'Memory Usage',
      display: `${telemetry.memory}%`,
      percent: telemetry.memory,
      status: telemetry.memoryStatus,
    },
    {
      label: 'Disk I/O (/var/log)',
      display: `${telemetry.diskIo}%`,
      percent: telemetry.diskIo,
      status: telemetry.diskStatus,
    },
    {
      label: 'ALB HTTP 5XX Rate',
      display: `${telemetry.http5xx.toFixed(2)}%`,
      percent: Math.max(4, telemetry.http5xx * 25),
      status: telemetry.httpStatus,
    },
  ];

  return (
    <section
      id="telemetry"
      className="py-16 border-t border-slate-200 dark:border-slate-800/80 print:hidden"
    >
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-sky-600 dark:text-sky-400">
            Live Observability Simulation
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 md:text-3xl">
            CloudWatch Telemetry &amp; Incident Auto-RCA
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={triggerIncident}
            disabled={phase === 'alarm'}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 cursor-pointer"
          >
            <Activity className="h-4 w-4" aria-hidden="true" />
            <span>
              {phase === 'alarm'
                ? 'Running Auto-RCA...'
                : 'Simulate High-Traffic Spike & Auto-RCA'}
            </span>
          </button>

          {rcaLines.length > 0 && (
            <button
              type="button"
              onClick={resetSimulation}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0C121E]">
        <div className="grid divide-y divide-slate-200 dark:divide-slate-800 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {metrics.map((metric) => {
            const style = getStatusBadgeStyles(metric.status);
            return (
              <div key={metric.label} className="p-5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-600 dark:text-slate-400">{metric.label}</span>
                  <span className={`font-mono font-semibold ${style.text}`}>
                    {metric.status}
                  </span>
                </div>
                <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
                  {metric.display}
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${style.bar}`}
                    style={{ width: `${Math.min(100, metric.percent)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="border-t border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Models daily production operations at iSpace Software Solutions: proactive CloudWatch
              alarms paired with Linux CLI triage (
              <code className="font-mono text-xs text-slate-800 dark:text-slate-200">systemd</code>
              ,{' '}
              <code className="font-mono text-xs text-slate-800 dark:text-slate-200">
                journalctl
              </code>
              ,{' '}
              <code className="font-mono text-xs text-slate-800 dark:text-slate-200">netstat</code>
              ,{' '}
              <code className="font-mono text-xs text-slate-800 dark:text-slate-200">top</code>) and
              automated Bash log rotation reducing operational toil by 30%.
            </p>
            {phase === 'resolved' && (
              <span className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                Auto-RCA Complete · 0 SLA Breach
              </span>
            )}
          </div>
        </div>

        {rcaLines.length > 0 && (
          <div
            data-testid="rca-log"
            aria-live="polite"
            className="border-t border-slate-200 bg-[#070B12] px-5 py-4 font-mono text-xs leading-relaxed text-slate-200 dark:border-slate-800"
          >
            {rcaLines.map((line, idx) => (
              <div
                key={idx}
                className={
                  line.startsWith('[ALERT]')
                    ? 'text-rose-400 font-semibold'
                    : line.startsWith('[RESOLVED]')
                      ? 'mt-1 text-emerald-400 font-semibold'
                      : 'text-slate-300'
                }
              >
                {line}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
