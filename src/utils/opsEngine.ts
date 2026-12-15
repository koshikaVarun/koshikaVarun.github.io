import {
  FALLBACK_GITHUB_REPOS,
  PROFILE,
  SKILL_DOMAINS,
  type GithubRepoSummary,
  type SkillCategoryId,
  type SkillDomain,
} from '../data/portfolioData';

export interface TerminalCommandResult {
  clear?: boolean;
  output: string;
  tone: 'info' | 'success' | 'error';
}

export type TelemetryStatus = 'Nominal' | 'Warning' | 'Critical';

export interface TelemetrySnapshot {
  cpu: number;
  memory: number;
  diskIo: number;
  http5xx: number;
  cpuStatus: TelemetryStatus;
  memoryStatus: TelemetryStatus;
  diskStatus: TelemetryStatus;
  httpStatus: TelemetryStatus;
}

export const TERMINAL_COMMANDS = [
  'help',
  'whoami',
  'terraform plan',
  'cicd status',
  'journalctl',
  'netstat',
  'systemctl',
  'top',
  'df -h',
  'runbook',
  'skills',
  'certifications',
  'contact',
  'clear',
] as const;

export function executeTerminalCommand(rawInput: string): TerminalCommandResult {
  const cmd = rawInput.trim().toLowerCase().replace(/\s+/g, ' ');

  if (!cmd) {
    return { output: '', tone: 'info' };
  }

  if (cmd === 'clear') {
    return { clear: true, output: '', tone: 'info' };
  }

  if (cmd === 'journalctl' || cmd.startsWith('journalctl ')) {
    return {
      tone: 'info',
      output: [
        '-- Logs begin at Mon 2026-12-14 14:12:00 UTC --',
        'Dec 14 14:41:08 prod-app-01 systemd[1]: Started SaaS API Gunicorn Worker.',
        'Dec 14 14:44:19 prod-app-01 ops-log-rotate[4122]: Disk usage nominal (35%); rotated 0 archives.',
        'Dec 14 14:49:52 prod-app-01 app.service[4189]: ALB healthcheck GET /health -> 200 OK (4.2ms).',
      ].join('\n'),
    };
  }

  if (cmd === 'netstat' || cmd.startsWith('netstat ')) {
    return {
      tone: 'info',
      output: [
        'Active Internet connections (servers & established)',
        'Proto Local Address      Foreign Address   State       PID/Program',
        'tcp   10.0.10.24:8080    0.0.0.0:*         LISTEN      4189/gunicorn',
        'tcp   127.0.0.1:5432     0.0.0.0:*         LISTEN      1920/postgres',
        'tcp   10.0.10.24:22      10.0.1.15:54012   ESTABLISHED 5012/sshd',
      ].join('\n'),
    };
  }

  if (cmd === 'systemctl' || cmd.startsWith('systemctl ')) {
    return {
      tone: 'success',
      output: [
        '● app.service - Production US SaaS API Container',
        '   Loaded: loaded (/etc/systemd/system/app.service; enabled)',
        '   Active: active (running) since Mon 2026-12-14 14:41:08 UTC; 8min ago',
        ' Main PID: 4189 (gunicorn) · Tasks: 5 · Memory: 184.2M · CPU: 1.42s',
      ].join('\n'),
    };
  }

  if (cmd === 'top' || cmd.startsWith('top ')) {
    return {
      tone: 'info',
      output: [
        'top - 14:50:12 up 48d, 1 user, load average: 0.34, 0.29, 0.24',
        '%Cpu(s):  6.2 us, 1.8 sy, 0.0 ni, 91.4 id, 0.6 wa',
        'MiB Mem: 7824.0 total, 3412.5 free, 2190.2 used, 2221.3 cache',
        '  PID USER     PR  NI   VIRT    RES   SHR S %CPU %MEM   TIME+ COMMAND',
        ' 4189 appuser  20   0 312400 188620 18400 S  4.3  2.4 0:18.44 gunicorn',
        ' 1920 postgres 20   0 418900 112400 94200 S  1.7  1.4 1:42.10 postgres',
      ].join('\n'),
    };
  }

  if (cmd === 'df -h' || cmd === 'df') {
    return {
      tone: 'success',
      output: [
        'Filesystem      Size  Used Avail Use% Mounted on',
        '/dev/nvme0n1p1   50G   18G   32G  36% /',
        '/dev/nvme1n1    100G   34G   66G  34% /var/log',
        'tmpfs           3.9G     0  3.9G   0% /dev/shm',
      ].join('\n'),
    };
  }

  switch (cmd) {
    case 'help':
      return {
        tone: 'info',
        output: [
          'Ops & Portfolio : whoami, terraform plan, cicd status, runbook, skills, certifications, contact, clear',
          'Linux SRE Triage: journalctl, netstat, systemctl, top, df -h',
        ].join('\n'),
      };
    case 'whoami':
      return {
        tone: 'success',
        output: [
          `${PROFILE.name} | ${PROFILE.role} (${PROFILE.location})`,
          'Experience: 2+ yrs | iSpace Software Solutions (24x7 US SaaS) & Amazon (Cloud Support Intern)',
          'Core Stack: AWS, Terraform, Docker, Kubernetes, GitHub Actions, Bash, Python, Linux',
        ].join('\n'),
      };
    case 'terraform plan':
      return {
        tone: 'success',
        output: [
          'Terraform v1.x :: Validating modular AWS VPC blueprint...',
          '  + aws_vpc.main (10.0.0.0/16)',
          '  + aws_subnet.public[0..1] + aws_nat_gateway.nat',
          '  + aws_subnet.private[0..1] (compute isolated)',
          '  + aws_lb.app_alb + aws_security_group.alb_sg',
          'Plan: 14 to add, 0 to change, 0 to destroy. [CI Checks: fmt OK, validate OK]',
        ].join('\n'),
      };
    case 'cicd status':
      return {
        tone: 'success',
        output: [
          '[GitHub Actions Pipeline :: main]',
          '  [PASS] Unit & Lint Checks',
          '  [PASS] Multi-stage Dockerfile Build (optimized image footprint)',
          '  [PASS] Push verified artifact -> Docker Hub',
          '  [PASS] SSH zero-downtime rollout to AWS EC2 complete',
        ].join('\n'),
      };
    case 'runbook':
      return {
        tone: 'info',
        output: [
          'Amazon Intern FCR Runbook — Instance Connectivity Pre-Flight Checklist:',
          '  1. Verify EC2 Status Checks (1/2 System vs 2/2 Instance)',
          '  2. Inspect VPC Route Table (0.0.0.0/0 -> IGW/NAT) & NACL stateless rules',
          '  3. Audit Security Group ingress/egress & Elastic IP association',
          '  4. Check OS firewall / systemd sshd via serial console & system logs',
        ].join('\n'),
      };
    case 'skills':
      return {
        tone: 'info',
        output: [
          'Cloud & Networking : EC2, VPC, Subnets, Route Tables, NAT Gateway, ALB, Route 53, S3, IAM, CloudWatch',
          'IaC & CI/CD        : Terraform (Modular), GitHub Actions, Bash, Python, Git',
          'Containers         : Docker (Multi-stage), Docker Hub, Kubernetes',
          'Security & Linux   : Ubuntu/RHEL, systemd, journalctl, Nmap, Least-Privilege IAM, MySQL/PostgreSQL',
        ].join('\n'),
      };
    case 'certifications':
      return {
        tone: 'success',
        output: [
          '- AWS Certified Cloud Practitioner (2025)',
          '- Linux System Administration & Shell Scripting (2025)',
          '- Cybersecurity Virtual Internship — Verzio (Nmap, Recon, Vulnerability Assessment)',
        ].join('\n'),
      };
    case 'contact':
      return {
        tone: 'info',
        output: [
          `Email    : ${PROFILE.email}`,
          `LinkedIn : ${PROFILE.linkedinUrl}`,
          `GitHub   : ${PROFILE.githubUrl}`,
        ].join('\n'),
      };
    default:
      return {
        tone: 'error',
        output: `Command not found: '${cmd}'. Type 'help' to list supported commands.`,
      };
  }
}

export function getArtifactIdForNode(
  nodeId: string,
): 'terraform' | 'dockerfile' | 'github-actions' | 'bash' {
  switch (nodeId) {
    case 'private':
      return 'dockerfile';
    case 'cicd':
      return 'github-actions';
    case 'security':
      return 'bash';
    default:
      return 'terraform';
  }
}

export function filterSkillDomains(
  domains: SkillDomain[] = SKILL_DOMAINS,
  category: SkillCategoryId = 'all',
): SkillDomain[] {
  if (category === 'all') {
    return domains;
  }
  return domains.filter((domain) => domain.id === category);
}

export function classifyMetric(value: number, warnAt: number, criticalAt: number): TelemetryStatus {
  if (value >= criticalAt) return 'Critical';
  if (value >= warnAt) return 'Warning';
  return 'Nominal';
}

export function getIncidentTelemetry(stage: 'nominal' | 'alarm' | 'resolved'): TelemetrySnapshot {
  if (stage === 'alarm') {
    return {
      cpu: 91,
      memory: 78,
      diskIo: 86,
      http5xx: 1.4,
      cpuStatus: 'Critical',
      memoryStatus: 'Warning',
      diskStatus: 'Warning',
      httpStatus: 'Critical',
    };
  }

  if (stage === 'resolved') {
    return {
      cpu: 31,
      memory: 45,
      diskIo: 35,
      http5xx: 0,
      cpuStatus: 'Nominal',
      memoryStatus: 'Nominal',
      diskStatus: 'Nominal',
      httpStatus: 'Nominal',
    };
  }

  return {
    cpu: 28,
    memory: 44,
    diskIo: 36,
    http5xx: 0,
    cpuStatus: 'Nominal',
    memoryStatus: 'Nominal',
    diskStatus: 'Nominal',
    httpStatus: 'Nominal',
  };
}

export function generateNominalTelemetry(randomFn: () => number = Math.random): TelemetrySnapshot {
  const cpu = 22 + Math.floor(randomFn() * 14);
  const memory = 40 + Math.floor(randomFn() * 10);
  const diskIo = 33 + Math.floor(randomFn() * 7);
  const http5xx = 0;

  return {
    cpu,
    memory,
    diskIo,
    http5xx,
    cpuStatus: classifyMetric(cpu, 70, 85),
    memoryStatus: classifyMetric(memory, 75, 90),
    diskStatus: classifyMetric(diskIo, 75, 90),
    httpStatus: classifyMetric(http5xx, 0.25, 1.0),
  };
}

interface RawGithubRepo {
  id?: unknown;
  name?: unknown;
  description?: unknown;
  html_url?: unknown;
  language?: unknown;
  stargazers_count?: unknown;
  updated_at?: unknown;
  fork?: unknown;
}

export function normalizeGithubRepos(raw: unknown): GithubRepoSummary[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  const parsed: GithubRepoSummary[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const repo = item as RawGithubRepo;
    if (typeof repo.name !== 'string' || typeof repo.html_url !== 'string') continue;

    parsed.push({
      id: typeof repo.id === 'number' ? repo.id : parsed.length + 1,
      name: repo.name,
      description:
        typeof repo.description === 'string' && repo.description.trim().length > 0
          ? repo.description.trim()
          : 'Cloud & DevOps engineering repository on GitHub.',
      htmlUrl: repo.html_url,
      language:
        typeof repo.language === 'string' && repo.language.trim().length > 0
          ? repo.language
          : 'IaC / Shell',
      stars: typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0,
      updatedAt:
        typeof repo.updated_at === 'string' && repo.updated_at.length >= 10
          ? repo.updated_at.slice(0, 10)
          : '2026-01-01',
    });
  }

  return parsed;
}

export function getFallbackGithubRepos(): GithubRepoSummary[] {
  return FALLBACK_GITHUB_REPOS;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted iframe/clipboard permission contexts
    }
  }

  if (typeof document === 'undefined') {
    return false;
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
