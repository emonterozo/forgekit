import { cancel, isCancel, select } from '@clack/prompts';
import pc from 'picocolors';

import type { PackageJson, PackageManager } from '../types/index.js';

export function parsePackageJson(content: string): PackageJson {
  const parsed: unknown = JSON.parse(content);

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error('Invalid package.json format.');
  }

  return parsed;
}

export function getAllDependencies(packageJson: PackageJson): Record<string, string> {
  return {
    ...packageJson.dependencies,
    ...packageJson.devDependencies,
  };
}

export class OperationCancelledError extends Error {
  constructor() {
    super('Operation cancelled by user.');
    this.name = 'OperationCancelledError';
  }
}

export async function selectPackageManager(): Promise<PackageManager> {
  const packageManager = await select({
    message: 'Which package manager would you like to use?',
    options: [
      { value: 'npm', label: pc.cyan('npm') },
      { value: 'pnpm', label: pc.cyan('pnpm') },
      { value: 'yarn', label: pc.cyan('yarn') },
      { value: 'bun', label: pc.cyan('bun') },
    ],
  });

  if (isCancel(packageManager)) {
    cancel('ForgeKit initialization cancelled.');
    throw new OperationCancelledError();
  }

  return packageManager;
}
