import { installDevDependencies } from './setup/install-dependencies.js';
import { setupNestJsLint } from './setup/lint.js';
import { setupPrettier } from '../shared/prettier.js';
import { setupKnip } from '../shared/knip.js';
import { setupHusky } from '../shared/husky.js';
import { setupCommitLint } from '../shared/commitlint.js';
import { generateNvmrc } from '../shared/generateNvmrc.js';

export async function setupNestJS() {
  const { packageManager, isOxlintConfigured } = await installDevDependencies();
  await setupNestJsLint(isOxlintConfigured);
  await setupPrettier();
  await setupKnip();
  await setupHusky(packageManager);
  await setupCommitLint(packageManager, isOxlintConfigured);
  await generateNvmrc();
}
