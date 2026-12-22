import { setupCommitLint } from '../shared/commitlint.js';
import { generateNvmrc } from '../shared/generateNvmrc.js';
import { setupHusky } from '../shared/husky.js';
import { setupKnip } from '../shared/knip.js';
import { setupPrettier } from '../shared/prettier.js';
import { installDevDependencies } from './setup/install-dependencies.js';
import { setupNextJsLint } from './setup/lint.js';

export async function setupNextJS() {
  const packageManager = await installDevDependencies();
  await setupNextJsLint();
  await setupPrettier();
  await setupKnip();
  await setupHusky(packageManager);
  await setupCommitLint(packageManager);
  await generateNvmrc();
}
