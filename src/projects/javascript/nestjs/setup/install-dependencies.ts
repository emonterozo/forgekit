import { readFile } from 'node:fs/promises';

import { devDependencies, eslintDependencies } from '../dependencies.js';
import type { PackageJson, PackageManager } from '../../../../types/index.js';
import { getAllDependencies } from '../../../../utils/index.js';
import { installDevDependencies as installSharedDevDependencies } from '../../shared/install-dependencies.js';

interface InstallResult {
  packageManager: PackageManager;
  isOxlintConfigured: boolean;
}

export { OperationCancelledError } from '../../shared/install-dependencies.js';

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
  const isOxlintConfigured = await isOxlintConfigure();
  const packageManager = await installSharedDevDependencies(
    isOxlintConfigured ? devDependencies : [...devDependencies, ...eslintDependencies],
  );
  return { packageManager, isOxlintConfigured };
}
