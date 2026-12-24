import { installDevDependencies } from './setup/installDependencies.js';
import { setupFormatter } from './setup/setupFormatter.js';
import { setupHusky } from './setup/setupHusky.js';
import { setupLintRules } from './setup/setupLintRules.js';
import { setupLintStaged } from './setup/setupLintStaged.js';
import { setupMakefile } from './setup/setupMakefile.js';

export async function setupFlutter() {
  await installDevDependencies();
  await setupHusky();
  await setupMakefile();
  await setupLintStaged();
  await setupFormatter();
  await setupLintRules();
}
