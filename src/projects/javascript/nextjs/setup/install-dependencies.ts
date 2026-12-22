import type { PackageManager } from '../../../../types/index.js';
import { installDevDependencies as installSharedDevDependencies } from '../../shared/install-dependencies.js';
import { devDependencies } from '../dependencies.js';

export async function installDevDependencies(): Promise<PackageManager> {
  return installSharedDevDependencies(devDependencies);
}
