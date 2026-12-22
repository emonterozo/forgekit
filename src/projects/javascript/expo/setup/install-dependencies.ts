import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

import { devDependencies, expoDevDependencies } from '../dependencies.js';
import { installDevDependencies as installSharedDevDependencies } from '../../shared/install-dependencies.js';
import type { PackageManager } from '../../../../types/index.js';

const execFileAsync = promisify(execFile);

export { OperationCancelledError } from '../../shared/install-dependencies.js';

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
