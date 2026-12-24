import { execFile } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';

import { log } from '@clack/prompts';

const execFileAsync = promisify(execFile);

export async function setupHusky() {
  log.step('Configuring Husky...');

  const hooks = {
    'pre-commit': 'dart run lint_staged',
    'pre-push': 'make quality_check',
    'commit-msg': 'dart run commitlint_cli --edit "$1"',
  };

  await execFileAsync('dart', ['run', 'husky', 'install']);

  for (const [hook, command] of Object.entries(hooks)) {
    const path = `.husky/${hook}`;

    let content = '';

    try {
      content = await readFile(path, 'utf8');
    } catch {
      // Hook file doesn't exist yet.
    }

    if (!content.includes(command)) {
      await execFileAsync('dart', ['run', 'husky', 'add', path, command]);
    }
  }

  await writeFile(
    'commitlint.yaml',
    'include: package:commitlint_cli/commitlint.yaml' + '\n\ndefaultIgnores: true',
  );

  log.success('Husky configured successfully.');
}
