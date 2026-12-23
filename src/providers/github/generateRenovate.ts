import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { copyTemplateFiles } from '../../utils/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const templateRoot = resolve(__dirname, 'templates');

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
