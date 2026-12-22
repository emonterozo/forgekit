import { constants } from 'node:fs';
import { access, copyFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { log } from '@clack/prompts';

import type { PackageManager } from '../../types/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const templateRoot = resolve(__dirname, 'providers/github/templates');

export async function generateWorkflows(packageManager: PackageManager): Promise<void> {
  const files = [
    {
      source: resolve(templateRoot, `workflows/code-quality/${packageManager}.yml`),
      destination: '.github/workflows/code-quality-checks.yml',
    },
    {
      source: resolve(templateRoot, 'pull_request_template.md'),
      destination: '.github/pull_request_template.md',
    },
  ];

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
