export type SkillCategoryId = 'all' | 'cloud' | 'iac' | 'containers' | 'security';

export interface ArchitectureNode {
  id: string;
  layer: string;
  title: string;
  subnet: string;
  summary: string;
  tradeoff: string;
  controls: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  location: string;
  role: string;
  company: string;
  executiveSummary: string;
  bullets: string[];
}

export interface FeaturedProject {
  id: string;
  year: string;
  title: string;
  stack: string[];
  problem: string;
  highlights: string[];
  outcome: string;
}

export interface SkillDomain {
  id: Exclude<SkillCategoryId, 'all'>;
  title: string;
  description: string;
  items: { name: string; focus: string }[];
}

export interface GithubRepoSummary {
  id: number;
  name: string;
  description: string;
  htmlUrl: string;
  language: string;
  stars: number;
  updatedAt: string;
}

export const PROFILE = {
  name: 'Arun Koshika',
  role: 'Cloud & DevOps Infrastructure Engineer',
  location: 'Hyderabad, India',
  email: 'koshikavarun11345@gmail.com',
  githubHandle: 'koshikaVarun',
  githubUrl: 'https://github.com/koshikaVarun',
  linkedinUrl: 'https://linkedin.com/in/arun-koshika',
  linkedinHandle: 'linkedin.com/in/arun-koshika',
  certificationLead: 'AWS Certified Cloud Practitioner',
  availability: 'Open to Cloud, DevOps & SRE Roles',
  headline: 'Automating resilient AWS infrastructure for production scale.',
  opsLead:
    '2+ years operating 24×7 production AWS environments for US enterprise SaaS platforms. I provision multi-tier VPCs with modular Terraform, build zero-downtime Docker + GitHub Actions pipelines, enforce least-privilege IAM, and automate Linux incident recovery.',
  recruiterLead:
    'Certified AWS Cloud & DevOps Engineer with 2+ years of hands-on production operations at iSpace Software Solutions and Amazon. Proven track record reducing repetitive operational toil by 30%, maintaining 99.98% uptime, and shipping zero-downtime cloud deployments.',
} as const;

export const KPI_METRICS = [
  {
    value: '30%',
    label: 'Operational Toil Reduced',
    context: 'Automated Bash log rotation & server maintenance',
  },
  {
    value: '99.98%',
    label: 'Production SLA Uptime',
    context: '24×7 US enterprise SaaS infrastructure ops',
  },
  {
    value: 'Zero-Downtime',
    label: 'Containerized Rollouts',
    context: 'Multi-stage Docker + GitHub Actions CI/CD',
  },
] as const;

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'route53',
    layer: 'Edge & Ingress',
    title: 'Route 53 & Application Load Balancer',
    subnet: 'Public Subnets (Multi-AZ)',
    summary:
      'Incoming HTTPS traffic resolves through Amazon Route 53 DNS and terminates TLS at an Application Load Balancer distributed across public subnets.',
    tradeoff:
      'Keeps backend compute unreachable from the public internet while enabling target-group health checks and graceful zero-downtime target draining.',
    controls: ['TLS Termination', 'Multi-AZ Health Checks', 'Path-Based Listener Rules'],
  },
  {
    id: 'private',
    layer: 'Compute & Runtime',
    title: 'Private Subnet EC2 & Multi-Stage Docker',
    subnet: 'Private Subnets (10.0.10.0/24)',
    summary:
      'Application workloads run inside containerized EC2 instances placed in isolated private subnets, routing outbound OS and package updates through a NAT Gateway.',
    tradeoff:
      'Multi-stage Dockerfiles minimize image footprint and remove build tools from runtime; private subnet placement blocks direct lateral internet exposure.',
    controls: ['Multi-Stage Dockerfiles', 'NAT Gateway Egress', 'No Public IP Assignment'],
  },
  {
    id: 'cicd',
    layer: 'Automation & IaC',
    title: 'Modular Terraform & GitHub Actions',
    subnet: 'CI/CD Control Plane',
    summary:
      'Pull requests trigger automated terraform fmt, syntax validation, and plan checks. Merges to main build verified Docker images, push to Docker Hub, and deploy over SSH.',
    tradeoff:
      'Replaces manual AWS console changes with peer-reviewed Infrastructure as Code, eliminating configuration drift and human rollout mistakes.',
    controls: ['terraform fmt & validate', 'PR Plan Previews', 'Automated SSH Rollout'],
  },
  {
    id: 'security',
    layer: 'Governance & Observability',
    title: 'IAM Least Privilege, Bastion & CloudWatch',
    subnet: 'Cross-Cutting Security Plane',
    summary:
      'IAM roles undergo least-privilege audits, Security Groups and NACLs enforce strict port-level ingress, and CloudWatch alarms watch CPU, Memory, Disk I/O, and HTTP 5XX.',
    tradeoff:
      'Proactive telemetry catches resource saturation during US peak reporting windows before customer SLAs are impacted.',
    controls: ['Least-Privilege IAM', 'Hardened Bastion Access', 'CloudWatch Alarms'],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'terraform-vpc',
    year: '2026',
    title: 'Multi-Tier Cloud Infrastructure Automation',
    stack: ['Terraform', 'AWS VPC', 'GitHub Actions', 'Linux'],
    problem:
      'Eliminate manual console provisioning and inconsistent network boundaries across environments.',
    highlights: [
      'Architected modular Terraform definitions for AWS VPC, public/private subnets, NAT Gateway, Security Groups, and Application Load Balancer.',
      'Configured automated GitHub Actions CI checks for terraform fmt, syntax validation, and pull-request plan reviews.',
      'Enforced least-privilege network isolation by keeping compute hosts in private subnets behind strict ALB listener rules.',
    ],
    outcome: 'Repeatable, drift-free multi-tier AWS networking provisioned in minutes.',
  },
  {
    id: 'docker-cicd',
    year: '2026',
    title: 'Automated Containerized CI/CD Deployment Pipeline',
    stack: ['Docker', 'GitHub Actions', 'AWS EC2', 'Linux'],
    problem:
      'Eliminate manual SSH deployments and inconsistent runtime dependencies during application releases.',
    highlights: [
      'Containerized web services using multi-stage Dockerfiles to shrink artifact size and isolate runtime dependencies.',
      'Engineered GitHub Actions CI/CD workflows to automate testing, Docker builds, and Docker Hub publishing on main merges.',
      'Automated remote EC2 rollouts via hardened SSH deployment scripts with container health verification.',
    ],
    outcome: 'Zero-downtime releases with predictable, rollback-ready container artifacts.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ispace',
    period: 'Jan 2025 – Present',
    location: 'Hyderabad, India',
    role: 'Associate Operations – Cloud & Infrastructure Operations',
    company: 'iSpace Software Solutions',
    executiveSummary:
      'Sustained 24×7 uptime for US enterprise SaaS workloads while cutting manual maintenance toil by 30% through Bash automation and proactive CloudWatch alerting.',
    bullets: [
      'Manage 24×7 infrastructure availability, SLA compliance, and production incident response for US enterprise SaaS platforms.',
      'Configure proactive CloudWatch dashboards and alarms (CPU, Memory, Disk I/O, HTTP 5XX) to prevent peak-cycle outages.',
      'Run Linux CLI root-cause diagnostics (systemd, journalctl, netstat, top) prior to escalation to accelerate resolution.',
      'Built Bash automation scripts for server maintenance, log rotation, and disk cleanup, reducing repetitive operational toil by 30%.',
      'Enforce IAM governance, least-privilege role audits, Security Group updates, and secure bastion-host access controls.',
    ],
  },
  {
    id: 'amazon',
    period: 'May 2024 – Sep 2024',
    location: 'Remote, India',
    role: 'Virtual Cloud Support Associate (Intern)',
    company: 'Amazon',
    executiveSummary:
      'Triaged live AWS infrastructure cases within SLA targets and authored an instance connectivity checklist that improved First Contact Resolution.',
    bullets: [
      'Performed frontline technical triage for cloud infrastructure incidents, validating Security Groups and EC2 status checks (1/2 vs. 2/2) within SLA.',
      'Resolved compute reachability and storage permissions across VPC route tables, subnets, Elastic IPs, and S3 bucket policies.',
      'Assembled structured diagnostic bundles (system logs, network traces, console outputs) for Tier-2 and Senior Cloud Engineers.',
      'Authored an internal "Instance Connectivity Pre-Flight Checklist" runbook, improving First Contact Resolution (FCR).',
    ],
  },
];

export const CREDENTIALS = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    year: '2025',
  },
  {
    title: 'Linux System Administration & Shell Scripting',
    issuer: 'Practical Labs',
    year: '2025',
  },
  {
    title: 'Cybersecurity Virtual Internship',
    issuer: 'Verzio — Network Reconnaissance, Nmap & Vulnerability Assessment',
    year: '2024',
  },
] as const;

export const EDUCATION = {
  degree: 'B.Tech in Computer Science & Engineering',
  institution: "St. Mary's Engineering College (JNTUH)",
  location: 'Hyderabad, India',
  year: 'Graduated 2023',
} as const;

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'cloud',
    title: 'AWS Cloud & Networking',
    description: 'Production VPC design, edge routing, compute operations, and telemetry.',
    items: [
      { name: 'EC2 & ALB', focus: 'Auto-healthy target groups & status check triage' },
      { name: 'VPC, Subnets & NAT', focus: 'Multi-tier isolation, route tables & Elastic IPs' },
      { name: 'Route 53 & DNS', focus: 'Domain routing and TCP/IP diagnostics' },
      { name: 'S3, IAM & CloudWatch', focus: 'Storage policies, role governance & alarms' },
    ],
  },
  {
    id: 'iac',
    title: 'IaC, CI/CD & Scripting',
    description: 'Repeatable infrastructure provisioning and automated release workflows.',
    items: [
      { name: 'Terraform (Modular)', focus: 'Reusable VPC, ALB, and Security Group modules' },
      { name: 'GitHub Actions', focus: 'PR plan validation & automated build/deploy pipelines' },
      { name: 'Bash Scripting', focus: 'Log rotation, disk cleanup & ops toil automation' },
      { name: 'Python & Git', focus: 'Utility automation & disciplined PR workflows' },
    ],
  },
  {
    id: 'containers',
    title: 'Containers & Orchestration',
    description: 'Minimal runtime packaging and reliable service rollouts.',
    items: [
      { name: 'Docker', focus: 'Multi-stage Dockerfiles & lean runtime images' },
      { name: 'Docker Hub', focus: 'Automated registry tagging and artifact publishing' },
      { name: 'Kubernetes', focus: 'Container orchestration fundamentals & workloads' },
      { name: 'Zero-Downtime Rollouts', focus: 'Automated SSH deploy & health-checked swaps' },
    ],
  },
  {
    id: 'security',
    title: 'Security, Linux & Databases',
    description: 'System-level diagnostics, hardening, and incident root-cause analysis.',
    items: [
      { name: 'Ubuntu & RHEL', focus: 'systemd, journalctl, netstat & top diagnostics' },
      { name: 'Least-Privilege IAM', focus: 'Role audits, Security Groups & NACL hardening' },
      { name: 'Security & Recon', focus: 'Nmap, vulnerability assessment & bastion hygiene' },
      { name: 'MySQL & PostgreSQL', focus: 'Operational support & production troubleshooting' },
    ],
  },
];

export const FALLBACK_GITHUB_REPOS: GithubRepoSummary[] = [
  {
    id: 1,
    name: 'aws-multitier-terraform-vpc',
    description:
      'Modular Terraform blueprint provisioning multi-AZ AWS VPC, private subnets, NAT Gateway, ALB, and CI plan checks.',
    htmlUrl: 'https://github.com/koshikaVarun',
    language: 'HCL',
    stars: 0,
    updatedAt: '2026-03-18',
  },
  {
    id: 2,
    name: 'docker-cicd-ec2-pipeline',
    description:
      'Multi-stage Dockerfile and GitHub Actions workflow automating tests, Docker Hub pushes, and zero-downtime EC2 rollouts.',
    htmlUrl: 'https://github.com/koshikaVarun',
    language: 'Shell',
    stars: 0,
    updatedAt: '2026-02-24',
  },
  {
    id: 3,
    name: 'linux-ops-log-rotator',
    description:
      'Production Bash maintenance toolkit for log rotation, /var/log cleanup, and systemd health verification.',
    htmlUrl: 'https://github.com/koshikaVarun',
    language: 'Shell',
    stars: 0,
    updatedAt: '2026-01-19',
  },
];

export interface CodeArtifact {
  id: 'terraform' | 'dockerfile' | 'github-actions' | 'bash';
  label: string;
  filename: string;
  language: string;
  linkedNodeId: 'route53' | 'private' | 'cicd' | 'security';
  summary: string;
  code: string;
}

export const CODE_ARTIFACTS: CodeArtifact[] = [
  {
    id: 'terraform',
    label: 'Terraform VPC & ALB',
    filename: 'infra/vpc-alb.tf',
    language: 'HCL',
    linkedNodeId: 'route53',
    summary:
      'Modular VPC definition isolating EC2 workloads in private subnets behind an internet-facing ALB with NAT Gateway egress.',
    code: `module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "~> 5.8"

  name = "saas-prod-vpc"
  cidr = "10.0.0.0/16"

  azs             = ["us-east-1a", "us-east-1b"]
  public_subnets  = ["10.0.1.0/24", "10.0.2.0/24"]
  private_subnets = ["10.0.10.0/24", "10.0.11.0/24"]

  enable_nat_gateway = true
  single_nat_gateway = false
}

resource "aws_lb" "app_ingress" {
  name               = "saas-prod-alb"
  load_balancer_type = "application"
  security_groups    = [aws_security_group.alb_tls.id]
  subnets            = module.vpc.public_subnets
}

resource "aws_lb_target_group_attachment" "private_app" {
  target_group_arn = aws_lb_target_group.app.arn
  target_id        = aws_instance.private_compute.id
  port             = 8080
}`,
  },
  {
    id: 'dockerfile',
    label: 'Multi-Stage Dockerfile',
    filename: 'app/Dockerfile',
    language: 'Docker',
    linkedNodeId: 'private',
    summary:
      'Two-stage container build stripping build dependencies and running as a non-root user with an explicit HTTP healthcheck.',
    code: `# Stage 1: Build artifact in isolated builder
FROM python:3.12-slim AS builder
WORKDIR /build
COPY requirements.txt .
RUN pip wheel --no-cache-dir --wheel-dir /wheels -r requirements.txt

# Stage 2: Minimal non-root production runtime
FROM python:3.12-slim AS runtime
WORKDIR /srv/app
RUN useradd --create-home --shell /usr/sbin/nologin appuser

COPY --from=builder /wheels /wheels
RUN pip install --no-cache-dir /wheels/* && rm -rf /wheels
COPY --chown=appuser:appuser . .

USER appuser
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8080/health')"
CMD ["gunicorn", "--bind", "0.0.0.0:8080", "--workers", "4", "wsgi:app"]`,
  },
  {
    id: 'github-actions',
    label: 'GitHub Actions CI/CD',
    filename: '.github/workflows/deploy.yml',
    language: 'YAML',
    linkedNodeId: 'cicd',
    summary:
      'Automated pipeline validating Terraform formatting, building multi-stage Docker images, and executing zero-downtime EC2 rollouts.',
    code: `name: Build & Deploy SaaS Service

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  validate-iac:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: hashicorp/setup-terraform@v3
      - run: terraform fmt -check -recursive
      - run: terraform -chdir=infra init -backend=false && terraform -chdir=infra validate

  build-and-deploy:
    needs: validate-iac
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: docker/login-action@v3
        with:
          username: \${{ secrets.DOCKERHUB_USER }}
          password: \${{ secrets.DOCKERHUB_TOKEN }}
      - uses: docker/build-push-action@v6
        with:
          push: true
          tags: koshikavarun/saas-api:\${{ github.sha }}
      - name: Zero-Downtime EC2 Rollout
        uses: appleboy/ssh-action@v1.0.3
        with:
          host: \${{ secrets.EC2_PRIVATE_HOST }}
          username: opsdeploy
          key: \${{ secrets.SSH_DEPLOY_KEY }}
          script: /opt/ops/rollout.sh \${{ github.sha }}`,
  },
  {
    id: 'bash',
    label: 'Bash Ops Automation',
    filename: 'scripts/log-rotate.sh',
    language: 'Bash',
    linkedNodeId: 'security',
    summary:
      'Production maintenance script automating stale /var/log rotation, systemd journal vacuuming, and disk-threshold alerting (30% toil reduction).',
    code: `#!/usr/bin/env bash
set -euo pipefail

LOG_DIR="/var/log/saas-api"
THRESHOLD_PCT=80
RETENTION_DAYS=7

DISK_USAGE=$(df -P "$LOG_DIR" | awk 'NR==2 {gsub(/%/, "", $5); print $5}')

if [ "$DISK_USAGE" -ge "$THRESHOLD_PCT" ]; then
  logger -t ops-log-rotate "Disk at \${DISK_USAGE}%; archiving logs older than \${RETENTION_DAYS}d"
  find "$LOG_DIR" -type f -name "*.log" -mtime +"$RETENTION_DAYS" -exec gzip -9 {} +
  find "$LOG_DIR" -type f -name "*.gz" -mtime +30 -delete
  journalctl --vacuum-time=7d >/dev/null 2>&1
  systemctl is-active --quiet app.service || systemctl restart app.service
fi`,
  },
];

