import { writeFile } from 'node:fs/promises';

import { log } from '@clack/prompts';

import type { JsonValue } from '../../../types/index.js';

export async function setupLint(eslintConfig: string, oxlintConfig?: JsonValue) {
  if (oxlintConfig) {
    log.step('Configuring Oxlint...');

    await writeFile('.oxlintrc.json', `${JSON.stringify(oxlintConfig, null, 2)}\n`);

    log.success('Oxlint configured successfully.');
    return;
  }
  log.step('Configuring ESLint...');

  await writeFile('eslint.config.mjs', eslintConfig.trimStart());

  log.success('ESLint configured successfully.');
}
