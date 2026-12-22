import { devDependencies } from '../dependencies.js';
import { installDevDependencies as installSharedDevDependencies } from '../../shared/install-dependencies.js';
import type { PackageManager } from '../../../../types/index.js';

export { OperationCancelledError } from '../../shared/install-dependencies.js';

export async function installDevDependencies(): Promise<PackageManager> {
  return installSharedDevDependencies(devDependencies);
}
