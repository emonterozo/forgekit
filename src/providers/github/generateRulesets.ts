import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { copyTemplateFiles } from '../../utils/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const templateRoot = resolve(__dirname, 'providers/github/templates');

export async function generateRulesets(): Promise<void> {
  const files = [
    {
      source: resolve(templateRoot, 'CODEOWNERS'),
      destination: '.github/CODEOWNERS',
    },
    {
      source: resolve(templateRoot, 'rulesets-main-branch.json'),
      destination: '.github/rulesets-main-branch.json',
    },
  ];

  await copyTemplateFiles(files);
}
