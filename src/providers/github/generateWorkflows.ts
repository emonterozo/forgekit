import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import type { ProjectPackageManager } from '../../types/index.js';
import { copyTemplateFiles } from '../../utils/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const templateRootCandidates = [
  resolve(__dirname, '../../templates/github'),
  resolve(__dirname, 'templates/github'),
];
const templateRoot =
  templateRootCandidates.find((candidate) => existsSync(candidate)) ?? templateRootCandidates[0];

export async function generateWorkflows(packageManager: ProjectPackageManager): Promise<void> {
  const files = [
    {
      source: resolve(templateRoot, `workflows/code-quality/${packageManager}.yml`),
      destination: '.github/workflows/ci.yml',
    },
    {
      source: resolve(templateRoot, 'pull_request_template.md'),
      destination: '.github/pull_request_template.md',
    },
  ];

  await copyTemplateFiles(files);
}
