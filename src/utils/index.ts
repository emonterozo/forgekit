import { constants, existsSync } from 'node:fs';
import { access, copyFile, mkdir, readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';

import { cancel, isCancel, log, select } from '@clack/prompts';
import pc from 'picocolors';

import type { Files, PackageJson, PackageManager } from '../types/index.js';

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

export async function copyTemplateFiles(files: Files[]): Promise<void> {
  log.step('Generating GitHub files...');

  for (const file of files) {
    const destination = resolve(process.cwd(), file.destination);

    try {
      await access(destination);
      log.info(`Skipped ${file.destination} (already exists).`);
      continue;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
        throw error;
      }
    }

    await mkdir(dirname(destination), { recursive: true });

    try {
      await copyFile(file.source, destination, constants.COPYFILE_EXCL);
      log.success(`Generated ${file.destination}.`);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'EEXIST') {
        log.info(`Skipped ${file.destination} (already exists).`);
        continue;
      }

      throw error;
    }
  }
}

export async function isNestJSProject(): Promise<boolean> {
  try {
    const packageJsonContent = await readFile('package.json', 'utf-8');
    const packageJson = JSON.parse(packageJsonContent) as PackageJson;

    return '@nestjs/core' in getAllDependencies(packageJson);
  } catch {
    return false;
  }
}

export async function isNextJSProject(): Promise<boolean> {
  try {
    const packageJsonContent = await readFile('package.json', 'utf-8');
    const packageJson = JSON.parse(packageJsonContent) as PackageJson;

    return 'next' in getAllDependencies(packageJson);
  } catch {
    return false;
  }
}

export async function isExpoProject(): Promise<boolean> {
  try {
    const packageJsonContent = await readFile('package.json', 'utf-8');
    const packageJson = JSON.parse(packageJsonContent) as PackageJson;

    return 'expo' in getAllDependencies(packageJson);
  } catch {
    return false;
  }
}

export async function isFlutterProject(): Promise<boolean> {
  const pubspecPath = join(process.cwd(), 'pubspec.yaml');

  if (!existsSync(pubspecPath)) {
    return false;
  }

  const content = await readFile(pubspecPath, 'utf8');

  return /^\s*flutter:\s*$/m.test(content);
}
