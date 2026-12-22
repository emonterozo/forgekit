import { writeFile } from 'node:fs/promises';

import { log } from '@clack/prompts';

const knipConfig = {
  $schema: 'https://unpkg.com/knip@latest/schema.json',
  includeEntryExports: true,
  entry: [],
};

export async function setupKnip() {
  log.step('Configuring Knip...');

  await writeFile('knip.json', `${JSON.stringify(knipConfig, null, 2)}\n`);

  log.success('Knip configured successfully.');
}
