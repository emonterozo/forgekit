import { readFile, writeFile } from 'node:fs/promises';

import { log } from '@clack/prompts';

import type { PackageJson, PackageManager } from '../../../types/index.js';
import { parsePackageJson } from '../../../utils/index.js';

const commitLintConfig = {
  extends: ['@commitlint/config-conventional'],
};

const runCommands: Record<PackageManager, string> = {
  npm: 'npm run',
  pnpm: 'pnpm run',
  yarn: 'yarn run',
  bun: 'bun run',
};

export async function setupCommitLint(
  packageManager: PackageManager,
  isOxlintConfigured?: boolean,
  isExpoProject?: boolean,
): Promise<void> {
  log.step('Configuring CommitLint...');

  const filePath = 'package.json';

  const content = await readFile(filePath, 'utf8');
  const packageJson: PackageJson = parsePackageJson(content);

  const run = runCommands[packageManager];
  let lintFixCommand = 'eslint --fix';

  if (isExpoProject) {
    lintFixCommand = 'expo lint --fix';
  } else if (isOxlintConfigured) {
    lintFixCommand = 'oxlint --fix';
  }

  const lintStagedConfig = {
    '*.{js,jsx,ts,tsx}': [lintFixCommand, 'prettier --write'],
    '*.{mjs,cjs,json,md,yml,yaml,css,scss,html}': ['prettier --write'],
  };

  packageJson.scripts = {
    ...packageJson.scripts,
    format: packageJson.scripts?.format ?? 'prettier --write .',
    'format:check': 'prettier --check .',
    test: packageJson.scripts?.test ?? 'echo "No tests configured"',
    knip: 'knip',
    prepare: 'husky',
    'lint:fix': `${lintFixCommand} .`,
    quality: `${run} lint && ${run} format:check && ${run} test && ${run} knip`,
  };

  packageJson['lint-staged'] = {
    ...packageJson['lint-staged'],
    ...lintStagedConfig,
  };

  packageJson.commitlint = commitLintConfig;

  await writeFile(filePath, `${JSON.stringify(packageJson, null, 2)}\n`);

  log.success('CommitLint configured successfully.');
}
