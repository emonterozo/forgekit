import { chmod, mkdir, writeFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

import { log } from '@clack/prompts';
import type { PackageManager } from '../../../../types/index.js';

const execFileAsync = promisify(execFile);

const packageManagerCommands: Record<
  PackageManager,
  {
    executable: string;
    husky: string[];
    lintStaged: string;
    commitlint: string;
    quality: string;
  }
> = {
  npm: {
    executable: 'npx',
    husky: ['--no', '--', 'husky'],
    lintStaged: 'npx --no -- lint-staged',
    commitlint: 'npx --no -- commitlint --edit "$1"',
    quality: 'npm run quality',
  },
  pnpm: {
    executable: 'pnpm',
    husky: ['exec', 'husky'],
    lintStaged: 'pnpm exec lint-staged',
    commitlint: 'pnpm exec commitlint --edit "$1"',
    quality: 'pnpm run quality',
  },
  yarn: {
    executable: 'yarn',
    husky: ['husky'],
    lintStaged: 'yarn lint-staged',
    commitlint: 'yarn commitlint --edit "$1"',
    quality: 'yarn run quality',
  },
  bun: {
    executable: 'bun',
    husky: ['run', 'husky'],
    lintStaged: 'bun run lint-staged',
    commitlint: 'bun run commitlint --edit "$1"',
    quality: 'bun run quality',
  },
};

export async function setupHusky(packageManager: PackageManager): Promise<void> {
  log.step('Configuring Husky...');

  const commands = packageManagerCommands[packageManager];

  await execFileAsync(commands.executable, commands.husky);

  await mkdir('.husky', { recursive: true });

  const hooks = {
    'pre-commit': `${commands.lintStaged}\n`,
    'commit-msg': `${commands.commitlint}\n`,
    'pre-push': `${commands.quality}\n`,
  };

  for (const [hook, content] of Object.entries(hooks)) {
    const hookPath = `.husky/${hook}`;

    await writeFile(hookPath, content);
    await chmod(hookPath, 0o755);
  }

  log.success('Husky configured successfully.');
}
