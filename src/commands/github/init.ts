import { intro, log, outro } from '@clack/prompts';
import { Command } from 'commander';
import pc from 'picocolors';

import { generateWorkflows } from '../../providers/github/generateWorkflows.js';
import { configureCommandHelp } from '../../utils/configureCommandHelp.js';
import { isFlutterProject, selectPackageManager } from '../../utils/index.js';
import { showCommandBanner } from '../../utils/showCommandBanner.js';

export const githubInitCommand = configureCommandHelp(new Command('init'))
  .description('Initialize GitHub configuration for the current project.')
  .action(async () => {
    showCommandBanner();

    intro(pc.magenta('Initialize GitHub'));

    try {
      log.step('Setting up GitHub configuration...');

      if (await isFlutterProject()) {
        await generateWorkflows('flutter');
      } else {
        const packageManager = await selectPackageManager();
        await generateWorkflows(packageManager);
      }

      log.info('Review and update ci.yml and the pull request template if necessary.');

      outro(pc.green('GitHub initialization completed!'));
    } catch (error) {
      log.error('GitHub initialization failed.');

      log.error(error instanceof Error ? error.message : String(error));

      process.exitCode = 1;
    }
  });
