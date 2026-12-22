import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

import type { PackageManager } from '../../../../types/index.js';
import { installDevDependencies as installSharedDevDependencies } from '../../shared/install-dependencies.js';
import { devDependencies, expoDevDependencies } from '../dependencies.js';

const execFileAsync = promisify(execFile);

export async function installDevDependencies(): Promise<PackageManager> {
  return installSharedDevDependencies(devDependencies, async (packageManager) => {
    await execFileAsync(packageManager === 'npm' ? 'npx' : packageManager, [
      'expo',
      'install',
      ...expoDevDependencies,
      '--dev',
    ]);
  });
}
