import assert from 'node:assert/strict';
import { access, mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

import { githubCommand } from '../src/commands/github/index.js';
import { generateRenovate } from '../src/providers/github/generateRenovate.js';
import { generateRuleset } from '../src/providers/github/generateRuleset.js';
import { generateWorkflows } from '../src/providers/github/generateWorkflows.js';

async function withTempWorkspace(run: (workspace: string) => Promise<void>): Promise<void> {
  const originalCwd = process.cwd();
  const workspace = await mkdtemp(join(tmpdir(), 'forgekit-github-test-'));

  try {
    process.chdir(workspace);
    await run(workspace);
  } finally {
    process.chdir(originalCwd);
    await rm(workspace, { recursive: true, force: true });
  }
}

await test('github command registers init, ruleset, and renovate subcommands', () => {
  assert.equal(githubCommand.name(), 'github');
  assert.deepEqual(
    githubCommand.commands.map((command) => command.name()),
    ['init', 'ruleset', 'renovate'],
  );
});

await test('github init generates the selected JavaScript workflow and PR template', async () => {
  await withTempWorkspace(async (workspace) => {
    await generateWorkflows('npm');

    await access(join(workspace, '.github/workflows/ci.yml'));
    await access(join(workspace, '.github/pull_request_template.md'));

    const ci = await readFile(join(workspace, '.github/workflows/ci.yml'), 'utf8');
    assert.match(ci, /npm/i);
  });
});

await test('github init generates a Flutter workflow', async () => {
  await withTempWorkspace(async (workspace) => {
    await generateWorkflows('flutter');

    const ci = await readFile(join(workspace, '.github/workflows/ci.yml'), 'utf8');
    assert.match(ci, /flutter/i);
  });
});

await test('github ruleset generates CODEOWNERS and ruleset files', async () => {
  await withTempWorkspace(async (workspace) => {
    await generateRuleset();

    await access(join(workspace, '.github/CODEOWNERS'));
    await access(join(workspace, '.github/ruleset.json'));

    const ruleset = await readFile(join(workspace, '.github/ruleset.json'), 'utf8');
    assert.doesNotThrow(() => JSON.parse(ruleset));
  });
});

await test('github renovate generates configuration and setup files', async () => {
  await withTempWorkspace(async (workspace) => {
    await generateRenovate();

    await access(join(workspace, 'renovate.json'));
    await access(join(workspace, '.github/github_renovate_setup.md'));
    await access(join(workspace, '.github/workflows/renovate.yml'));

    const renovate = await readFile(join(workspace, 'renovate.json'), 'utf8');
    assert.doesNotThrow(() => JSON.parse(renovate));
  });
});
