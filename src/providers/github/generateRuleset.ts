import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { copyTemplateFiles } from '../../utils/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const templateRootCandidates = [
  resolve(__dirname, '../../templates/github'),
  resolve(__dirname, 'templates/github'),
];
const templateRoot =
  templateRootCandidates.find((candidate) => existsSync(candidate)) ?? templateRootCandidates[0];

export async function generateRuleset(): Promise<void> {
  const files = [
    {
      source: resolve(templateRoot, 'CODEOWNERS'),
      destination: '.github/CODEOWNERS',
    },
    {
      source: resolve(templateRoot, 'ruleset.json'),
      destination: '.github/ruleset.json',
    },
  ];

  await copyTemplateFiles(files);
}
