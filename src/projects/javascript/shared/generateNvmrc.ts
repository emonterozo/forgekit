import { execFile } from 'node:child_process';
import { access, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { promisify } from 'node:util';

import { log } from '@clack/prompts';
import { clean, validRange } from 'semver';

import type { PackageJson } from '../../../types/index.js';

const execFileAsync = promisify(execFile);

async function getCurrentNodeVersion(): Promise<string> {
  const { stdout } = await execFileAsync('node', ['-v']);

  const version = clean(stdout.trim());

  if (!version) {
    throw new Error('Unable to determine the current Node.js version.');
  }

  return version;
}

export async function generateNvmrc(): Promise<void> {
  log.step('Checking .nvmrc existence...');
  const nvmrcPath = join(process.cwd(), '.nvmrc');
  const packageJsonPath = join(process.cwd(), 'package.json');

  try {
    await access(nvmrcPath);

    log.info('.nvmrc already exists. Skipping generation.');
    return;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
      throw error;
    }
  }

  let packageJson: PackageJson = {};

  try {
    const content = await readFile(packageJsonPath, 'utf-8');
    packageJson = JSON.parse(content) as PackageJson;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
      throw error;
    }
  }

  const nodeEngine = packageJson.engines?.node;

  const nodeVersion = nodeEngine ? validRange(nodeEngine) : await getCurrentNodeVersion();

  if (!nodeVersion) {
    throw new Error(`Invalid Node.js engine requirement: ${nodeEngine}`);
  }

  await writeFile(nvmrcPath, `${nodeVersion}\n`, 'utf-8');

  log.success(`Generated .nvmrc with Node.js ${nodeVersion}.`);
}
