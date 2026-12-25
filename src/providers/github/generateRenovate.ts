import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { copyTemplateFiles } from '../../utils/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const templateRootCandidates = [
  resolve(__dirname, '../../templates'),
  resolve(__dirname, 'templates'),
];
const templateRoot =
  templateRootCandidates.find((candidate) => existsSync(candidate)) ?? templateRootCandidates[0];

export async function generateRenovate(): Promise<void> {
  const files = [
    {
      source: resolve(templateRoot, 'renovate/renovate.json'),
      destination: 'renovate.json',
    },
    {
      source: resolve(templateRoot, 'github/github_renovate_setup.md'),
      destination: '.github/github_renovate_setup.md',
    },
    {
      source: resolve(templateRoot, 'github/workflows/renovate.yml'),
      destination: '.github/workflows/renovate.yml',
    },
  ];

  await copyTemplateFiles(files);
}
