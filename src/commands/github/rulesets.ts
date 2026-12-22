import { intro, log, outro } from '@clack/prompts';
import { Command } from 'commander';
import pc from 'picocolors';

import { generateRulesets } from '../../providers/github/generateRulesets.js';
import { configureCommandHelp } from '../../utils/configureCommandHelp.js';
import { showCommandBanner } from '../../utils/showCommandBanner.js';

export const githubRulesetsCommand = configureCommandHelp(new Command('rulesets'))
  .description('Generate GitHub CODEOWNERS and rulesets baseline files for your project.')
  .action(async () => {
    showCommandBanner();

    intro(pc.magenta('GitHub Configuration'));

    try {
      log.step('Generating GitHub baseline configurations...');

      await generateRulesets();

      log.info(
        'Update CODEOWNERS with a valid GitHub username and import the rulesets into your repository settings.',
      );
      outro(pc.green('GitHub configuration initialized successfully!'));
    } catch (error) {
      log.error('Failed to initialize GitHub configuration.');

      log.error(error instanceof Error ? error.message : String(error));

      process.exitCode = 1;
    }
  });
