#!/usr/bin/env node

import { Command } from 'commander';
import pc from 'picocolors';

import packageJson from '../package.json' with { type: 'json' };
import { initCommand } from './commands/init.js';
import { githubCommand } from './commands/github/index.js';
import { configureCommandHelp } from './utils/configureCommandHelp.js';

const program = configureCommandHelp(new Command());

program
  .name(pc.cyan(packageJson.name))
  .description(pc.gray(packageJson.description))
  .version(packageJson.version)
  .showHelpAfterError()
  .showSuggestionAfterError();

program.addCommand(initCommand);
program.addCommand(githubCommand);

program.parse();
