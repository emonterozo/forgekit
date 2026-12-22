import { setupCommitLint } from '../shared/commitlint.js';
import { generateNvmrc } from '../shared/generateNvmrc.js';
import { setupHusky } from '../shared/husky.js';
import { setupKnip } from '../shared/knip.js';
import { setupPrettier } from '../shared/prettier.js';
import { installDevDependencies } from './setup/install-dependencies.js';
import { setupExpoLint } from './setup/lint.js';

export async function setupExpo() {
  const packageManager = await installDevDependencies();
  await setupExpoLint();
  await setupPrettier();
  await setupKnip();
  await setupHusky(packageManager);
  await setupCommitLint(packageManager, false, true);
  await generateNvmrc();
}
