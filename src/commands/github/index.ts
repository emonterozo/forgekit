import { Command } from 'commander';

import { githubInitCommand } from './init.js';
import { configureCommandHelp } from '../../utils/configureCommandHelp.js';

export const githubCommand = configureCommandHelp(new Command('github'))
  .description('Manage GitHub repository configurations.')
  .addCommand(githubInitCommand);
