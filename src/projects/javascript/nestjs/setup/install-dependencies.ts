import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { readFile } from 'node:fs/promises';
import { log, select, isCancel, cancel } from '@clack/prompts';
import pc from 'picocolors';

import { devDependencies, eslintDependencies } from '../dependencies.js';
import type { PackageJson, PackageManager } from '../../../../types/index.js';
import { getAllDependencies } from '../../../../utils/index.js';

const execFileAsync = promisify(execFile);

interface InstallResult {
  packageManager: PackageManager;
  isOxlintConfigured: boolean;
}

export class OperationCancelledError extends Error {
  constructor() {
    super('Operation cancelled by user.');
    this.name = 'OperationCancelledError';
  }
}

const installCommands: Record<PackageManager, string[]> = {
  npm: ['install', '--save-dev'],
  pnpm: ['add', '--save-dev'],
  yarn: ['add', '--dev'],
  bun: ['add', '--dev'],
};

async function isOxlintConfigure(): Promise<boolean> {
  try {
    const packageJsonContent = await readFile('package.json', 'utf-8');
    const packageJson = JSON.parse(packageJsonContent) as PackageJson;

    return 'oxlint' in getAllDependencies(packageJson);
  } catch {
    return false;
  }
}

export async function installDevDependencies(): Promise<InstallResult> {
  const packageManager = await select({
    message: 'Which package manager would you like to use?',
    options: [
      {
        value: 'npm',
        label: pc.cyan('npm'),
      },
      {
        value: 'pnpm',
        label: pc.cyan('pnpm'),
      },
      {
        value: 'yarn',
        label: pc.cyan('yarn'),
      },
      {
        value: 'bun',
        label: pc.cyan('bun'),
      },
    ],
  });

  if (isCancel(packageManager)) {
    cancel('ForgeKit initialization cancelled.');
    throw new OperationCancelledError();
  }

  log.step(`Installing development dependencies using ${packageManager}...`);

  const isOxlintConfigured = await isOxlintConfigure();
  await execFileAsync(packageManager, [
    ...installCommands[packageManager],
    ...(isOxlintConfigured ? devDependencies : [...devDependencies, ...eslintDependencies]),
  ]);

  log.success('Development dependencies installed successfully.');
  return { packageManager, isOxlintConfigured };
}
