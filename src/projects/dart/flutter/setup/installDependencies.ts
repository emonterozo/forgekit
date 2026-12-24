import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

import { log } from '@clack/prompts';

import { devDependencies } from '../dependencies.js';

const execFileAsync = promisify(execFile);

export async function installDevDependencies() {
  log.step(`Installing development dependencies...`);

  await execFileAsync('flutter', ['pub', 'add', '--dev', ...devDependencies]);

  log.success('Development dependencies installed successfully.');
}
