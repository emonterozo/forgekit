#!/usr/bin/env node

import { Command } from 'commander';
import pc from 'picocolors';

import packageJson from '../package.json' with { type: 'json' };
import { initCommand } from './commands/init.js';

const program = new Command();

program
  .name(pc.cyan(packageJson.name))
  .description(pc.gray(packageJson.description))
  .version(packageJson.version)
  .showHelpAfterError()
  .showSuggestionAfterError()
  .configureHelp({
    styleTitle: (str) => pc.bold(pc.cyan(str)),
    styleCommandText: (str) => pc.green(str),
    styleCommandDescription: (str) => pc.gray(str),
    styleOptionText: (str) => pc.yellow(str),
    styleOptionDescription: (str) => pc.gray(str),
    styleArgumentText: (str) => pc.magenta(str),
    styleArgumentDescription: (str) => pc.gray(str),
    styleSubcommandText: (str) => pc.green(str),
  });

program.addCommand(initCommand);

program.parse();
