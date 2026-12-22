import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import type { PackageManager } from '../../types/index.js';
import { copyTemplateFiles } from '../../utils/index.js';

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

  await copyTemplateFiles(files);
}
