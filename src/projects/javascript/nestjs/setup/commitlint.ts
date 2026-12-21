import { readFile, writeFile } from 'node:fs/promises';
import { log } from '@clack/prompts';

import type { PackageJson, PackageManager } from '../../../../types/index.js';
import { parsePackageJson } from '../../../../utils/index.js';

const commitlintConfig = {
  extends: ['@commitlint/config-conventional'],
};

const runCommands: Record<PackageManager, string> = {
  npm: 'npm run',
  pnpm: 'pnpm run',
  yarn: 'yarn run',
  bun: 'bun run',
};

export async function setupCommitlint(
  packageManager: PackageManager,
  isOxlintConfigured: boolean,
): Promise<void> {
  log.step('Configuring Commitlint...');

  const filePath = 'package.json';

  const content = await readFile(filePath, 'utf8');
  const packageJson: PackageJson = parsePackageJson(content);

  const run = runCommands[packageManager];
  const lintFixCommand = isOxlintConfigured ? 'oxlint --fix' : 'eslint --fix';

  const lintStagedConfig = {
    '*.{js,jsx,ts,tsx}': [lintFixCommand, 'prettier --write'],
    '*.{mjs,cjs,json,md,yml,yaml,css,scss,html}': ['prettier --write'],
  };

  packageJson.scripts = {
    ...packageJson.scripts,
    quality: `${run} lint && ${run} format && ${run} test && ${run} knip`,
  };

  packageJson['lint-staged'] = {
    ...packageJson['lint-staged'],
    ...lintStagedConfig,
  };

  packageJson.commitlint = commitlintConfig;

  await writeFile(filePath, `${JSON.stringify(packageJson, null, 2)}\n`);

  log.success('Commitlint configured successfully.');
}
