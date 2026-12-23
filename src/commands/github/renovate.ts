import { intro, log, outro } from '@clack/prompts';
import { Command } from 'commander';
import pc from 'picocolors';

import { generateRenovate } from '../../providers/github/generateRenovate.js';
import { configureCommandHelp } from '../../utils/configureCommandHelp.js';
import { showCommandBanner } from '../../utils/showCommandBanner.js';

export const githubRenovateCommand = configureCommandHelp(new Command('renovate'))
  .description('Generate Renovate configuration for automated dependency updates.')
  .action(async () => {
    showCommandBanner();

    intro(pc.magenta('GitHub Renovate Dependency Bot'));

    try {
      log.step('Setting up Renovate configuration...');

      await generateRenovate();

      log.info(
        'Review the Renovate configuration and customize dependency update schedules and rules as needed.',
      );
      outro(pc.green('Renovate configuration initialized successfully!'));
    } catch (error) {
      log.error('Failed to initialize Renovate configuration.');

      log.error(error instanceof Error ? error.message : String(error));

      process.exitCode = 1;
    }
  });
