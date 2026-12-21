import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { log, select, isCancel, cancel } from '@clack/prompts';
import pc from 'picocolors';

import { devDependencies, expoDevDependencies } from '../dependencies.js';
import type { PackageManager } from '../../../../types/index.js';

const execFileAsync = promisify(execFile);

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

export async function installDevDependencies(): Promise<PackageManager> {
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

  await execFileAsync(packageManager, [...installCommands[packageManager], ...devDependencies]);
  await execFileAsync(packageManager === 'npm' ? 'npx' : packageManager, [
    'expo',
    installCommands.npm[0],
    ...expoDevDependencies,
    '--dev',
  ]);

  log.success('Development dependencies installed successfully.');
  return packageManager;
}
