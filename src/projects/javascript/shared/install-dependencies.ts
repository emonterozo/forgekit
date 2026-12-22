import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { cancel, isCancel, log, select } from '@clack/prompts';
import pc from 'picocolors';

import type { PackageManager } from '../../../types/index.js';

const execFileAsync = promisify(execFile);

const installCommands: Record<PackageManager, string[]> = {
  npm: ['install', '--save-dev'],
  pnpm: ['add', '--save-dev'],
  yarn: ['add', '--dev'],
  bun: ['add', '--dev'],
};

export class OperationCancelledError extends Error {
  constructor() {
    super('Operation cancelled by user.');
    this.name = 'OperationCancelledError';
  }
}

export async function installDevDependencies(
  dependencies: string[],
  postInstall?: (packageManager: PackageManager) => Promise<void>,
): Promise<PackageManager> {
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

  await execFileAsync(packageManager, [...installCommands[packageManager], ...dependencies]);
  await postInstall?.(packageManager);

  log.success('Development dependencies installed successfully.');
  return packageManager;
}
