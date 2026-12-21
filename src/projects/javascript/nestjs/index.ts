import { installDevDependencies } from './setup/install-dependencies.js';
import { setupESLint } from './setup/eslint.js';
import { setupPrettier } from './setup/prettier.js';
import { setupKnip } from './setup/knip.js';
import { setupHusky } from './setup/husky.js';
import { setupCommitlint } from './setup/commitlint.js';

export async function setupNestJS() {
  const { packageManager, isOxlintConfigured } = await installDevDependencies();
  await setupESLint(isOxlintConfigured);
  await setupPrettier();
  await setupKnip();
  await setupHusky(packageManager);
  await setupCommitlint(packageManager, isOxlintConfigured);
}
