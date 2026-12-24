import { readFile, writeFile } from 'node:fs/promises';

import { log } from '@clack/prompts';

export async function setupMakefile() {
  log.step('Configuring Makefile...');

  const content =
    '.PHONY: quality_check format analyze test\n\n' +
    'quality_check: format analyze test\n\n' +
    'format:\n' +
    '\tdart format --output=none --set-exit-if-changed .\n\n' +
    'analyze:\n' +
    '\tflutter analyze\n\n' +
    'test:\n' +
    '\tflutter test\n';

  let existingContent = '';

  try {
    existingContent = await readFile('Makefile', 'utf8');
  } catch {
    // Makefile doesn't exist yet.
  }

  if (!existingContent.includes('quality_check: format analyze test')) {
    await writeFile('Makefile', `${existingContent}${existingContent ? '\n' : ''}${content}`);
  }

  log.success('Makefile configured successfully.');
}
