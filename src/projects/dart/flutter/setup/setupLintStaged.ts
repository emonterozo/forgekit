import { readFile, writeFile } from 'node:fs/promises';

import { log } from '@clack/prompts';

export async function setupLintStaged() {
  log.step('Configuring lint_staged...');

  const path = 'pubspec.yaml';
  const config = `lint_staged:
  '{lib,test}/**/*.dart': dart fix --apply && dart format
`;

  const content = await readFile(path, 'utf8');

  if (!/^lint_staged:/m.test(content)) {
    await writeFile(path, `${content.trimEnd()}\n\n${config}`);
  }

  log.success('lint_staged configured successfully.');
}
