import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

import { log } from '@clack/prompts';

import type { PackageManager } from '../../../types/index.js';
import { selectPackageManager } from '../../../utils/index.js';

const execFileAsync = promisify(execFile);

const installCommands: Record<PackageManager, string[]> = {
  npm: ['install', '--save-dev'],
  pnpm: ['add', '--save-dev'],
  yarn: ['add', '--dev'],
  bun: ['add', '--dev'],
};

export async function installDevDependencies(
  dependencies: string[],
  postInstall?: (packageManager: PackageManager) => Promise<void>,
): Promise<PackageManager> {
  const packageManager = await selectPackageManager();

  log.step(`Installing development dependencies using ${packageManager}...`);

  await execFileAsync(packageManager, [...installCommands[packageManager], ...dependencies]);
  await postInstall?.(packageManager);

  log.success('Development dependencies installed successfully.');
  return packageManager;
}
