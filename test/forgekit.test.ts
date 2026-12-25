import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

import { generateNvmrc } from '../src/projects/javascript/shared/generateNvmrc.js';
import {
  getAllDependencies,
  isExpoProject,
  isFlutterProject,
  isNestJSProject,
  isNextJSProject,
  parsePackageJson,
} from '../src/utils/index.js';

async function withTempWorkspace(run: (workspace: string) => Promise<void>): Promise<void> {
  const originalCwd = process.cwd();
  const workspace = await mkdtemp(join(tmpdir(), 'forgekit-test-'));

  try {
    process.chdir(workspace);
    await run(workspace);
  } finally {
    process.chdir(originalCwd);
    await rm(workspace, { recursive: true, force: true });
  }
}

await test('parsePackageJson accepts package objects and rejects invalid JSON shapes', () => {
  assert.deepEqual(parsePackageJson('{"name":"sample"}'), { name: 'sample' });

  for (const content of ['null', '[]', '"package"', '42']) {
    assert.throws(() => parsePackageJson(content), /Invalid package.json format/);
  }
});

await test('getAllDependencies merges dependency groups', () => {
  assert.deepEqual(
    getAllDependencies({
      dependencies: { react: '^19', shared: '1.0.0' },
      devDependencies: { typescript: '^5', shared: '2.0.0' },
    }),
    {
      react: '^19',
      shared: '2.0.0',
      typescript: '^5',
    },
  );
});

await test('JavaScript framework detection checks all dependency groups', async () => {
  await withTempWorkspace(async (workspace) => {
    await writeFile(
      join(workspace, 'package.json'),
      JSON.stringify({
        dependencies: { '@nestjs/core': '^11' },
        devDependencies: { next: '^16' },
      }),
    );

    assert.equal(await isNestJSProject(), true);
    assert.equal(await isNextJSProject(), true);
    assert.equal(await isExpoProject(), false);
  });
});

await test('framework detection safely handles missing or malformed package.json', async () => {
  await withTempWorkspace(async () => {
    assert.equal(await isNestJSProject(), false);
    assert.equal(await isNextJSProject(), false);
    assert.equal(await isExpoProject(), false);

    await writeFile('package.json', '{invalid');
    assert.equal(await isNestJSProject(), false);
  });
});

await test('Flutter detection requires a flutter dependency section', async () => {
  await withTempWorkspace(async (workspace) => {
    assert.equal(await isFlutterProject(), false);

    await writeFile(
      join(workspace, 'pubspec.yaml'),
      'dependencies:\n  flutter:\n    sdk: flutter\n',
    );
    assert.equal(await isFlutterProject(), true);

    await writeFile(join(workspace, 'pubspec.yaml'), 'dependencies:\n  http: ^1.0.0\n');
    assert.equal(await isFlutterProject(), false);
  });
});

await test('generateNvmrc uses a valid package engine and skips existing files', async () => {
  await withTempWorkspace(async (workspace) => {
    await writeFile(
      join(workspace, 'package.json'),
      JSON.stringify({ engines: { node: '>=20.10.0 <23' } }),
    );

    await generateNvmrc();
    assert.equal(await readFile(join(workspace, '.nvmrc'), 'utf8'), '>=20.10.0 <23.0.0-0\n');

    await writeFile(join(workspace, '.nvmrc'), '22\n');
    await generateNvmrc();
    assert.equal(await readFile(join(workspace, '.nvmrc'), 'utf8'), '22\n');
  });
});

await test('generateNvmrc rejects an invalid engine requirement', async () => {
  await withTempWorkspace(async () => {
    await writeFile('package.json', JSON.stringify({ engines: { node: 'not-a-semver-range' } }));

    await assert.rejects(generateNvmrc(), /Invalid Node.js engine requirement/);
  });
});
