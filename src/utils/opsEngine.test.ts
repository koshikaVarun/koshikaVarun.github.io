import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyMetric,
  executeTerminalCommand,
  filterSkillDomains,
  generateNominalTelemetry,
  getArtifactIdForNode,
  getIncidentTelemetry,
  normalizeGithubRepos,
} from './opsEngine';
import { CODE_ARTIFACTS, SKILL_DOMAINS } from '../data/portfolioData';

test('executeTerminalCommand handles built-in commands case-insensitively', () => {
  const whoami = executeTerminalCommand('  WHOAMI ');
  assert.equal(whoami.tone, 'success');
  assert.match(whoami.output, /Arun Koshika/);
  assert.match(whoami.output, /iSpace Software Solutions/);

  const tfPlan = executeTerminalCommand('terraform   plan');
  assert.equal(tfPlan.tone, 'success');
  assert.match(tfPlan.output, /aws_vpc\.main/);
  assert.match(tfPlan.output, /Plan: 14 to add/);

  const clear = executeTerminalCommand('clear');
  assert.equal(clear.clear, true);
});

test('executeTerminalCommand supports Linux SRE triage commands', () => {
  const journal = executeTerminalCommand('journalctl -u app.service');
  assert.equal(journal.tone, 'info');
  assert.match(journal.output, /Gunicorn Worker/);

  const netstat = executeTerminalCommand('netstat -tulnp');
  assert.equal(netstat.tone, 'info');
  assert.match(netstat.output, /10\.0\.10\.24:8080/);

  const systemd = executeTerminalCommand('systemctl');
  assert.equal(systemd.tone, 'success');
  assert.match(systemd.output, /active \(running\)/);

  const topOut = executeTerminalCommand('top');
  assert.equal(topOut.tone, 'info');
  assert.match(topOut.output, /load average/);

  const disk = executeTerminalCommand('df -h');
  assert.equal(disk.tone, 'success');
  assert.match(disk.output, /\/var\/log/);
});

test('executeTerminalCommand reports unknown commands cleanly', () => {
  const unknown = executeTerminalCommand('kubectl delete prod');
  assert.equal(unknown.tone, 'error');
  assert.match(unknown.output, /Command not found/);
});

test('getArtifactIdForNode maps each architecture node to a valid code artifact', () => {
  assert.equal(getArtifactIdForNode('route53'), 'terraform');
  assert.equal(getArtifactIdForNode('private'), 'dockerfile');
  assert.equal(getArtifactIdForNode('cicd'), 'github-actions');
  assert.equal(getArtifactIdForNode('security'), 'bash');
  assert.equal(CODE_ARTIFACTS.length, 4);
});

test('filterSkillDomains returns all or specific categories', () => {
  const all = filterSkillDomains(SKILL_DOMAINS, 'all');
  assert.equal(all.length, 4);

  const iac = filterSkillDomains(SKILL_DOMAINS, 'iac');
  assert.equal(iac.length, 1);
  assert.equal(iac[0].id, 'iac');
});

test('telemetry classification and incident transitions behave deterministically', () => {
  assert.equal(classifyMetric(25, 70, 85), 'Nominal');
  assert.equal(classifyMetric(78, 70, 85), 'Warning');
  assert.equal(classifyMetric(91, 70, 85), 'Critical');

  const alarm = getIncidentTelemetry('alarm');
  assert.equal(alarm.cpu, 91);
  assert.equal(alarm.cpuStatus, 'Critical');
  assert.equal(alarm.httpStatus, 'Critical');

  const resolved = getIncidentTelemetry('resolved');
  assert.equal(resolved.cpuStatus, 'Nominal');
  assert.equal(resolved.http5xx, 0);

  const tick = generateNominalTelemetry(() => 0.5);
  assert.equal(tick.cpuStatus, 'Nominal');
  assert.ok(tick.cpu >= 22 && tick.cpu <= 36);
});

test('normalizeGithubRepos filters invalid entries and applies safe defaults', () => {
  const normalized = normalizeGithubRepos([
    {
      id: 42,
      name: 'terraform-aws-vpc',
      description: null,
      html_url: 'https://github.com/koshikaVarun/terraform-aws-vpc',
      language: null,
      stargazers_count: 3,
      updated_at: '2026-04-02T12:30:00Z',
    },
    { invalid: true },
  ]);

  assert.equal(normalized.length, 1);
  assert.equal(normalized[0].name, 'terraform-aws-vpc');
  assert.equal(normalized[0].language, 'IaC / Shell');
  assert.equal(normalized[0].updatedAt, '2026-04-02');
  assert.equal(normalized[0].stars, 3);
});
