import { readFile, writeFile } from 'node:fs/promises';

import { log } from '@clack/prompts';

export async function setupFormatter() {
  log.step('Configuring formatter...');

  const path = 'analysis_options.yaml';
  const config = `formatter:\n  page_width: 100\n\n`;

  const content = await readFile(path, 'utf8');

  if (!/^formatter:/m.test(content)) {
    const updated = content.replace(/^(linter:)/m, `${config}$1`);
    await writeFile(path, updated);
  }

  log.success('formatter configured successfully.');
}
