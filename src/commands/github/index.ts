import { Command } from 'commander';

import { configureCommandHelp } from '../../utils/configureCommandHelp.js';
import { githubInitCommand } from './init.js';

export const githubCommand = configureCommandHelp(new Command('github'))
  .description('Manage GitHub repository configurations.')
  .addCommand(githubInitCommand);
