import type { Command } from 'commander';
import pc from 'picocolors';

export function configureCommandHelp(command: Command): Command {
  return command.configureHelp({
    styleTitle: (str) => pc.bold(pc.cyan(str)),
    styleCommandText: (str) => pc.green(str),
    styleCommandDescription: (str) => pc.gray(str),
    styleOptionText: (str) => pc.yellow(str),
    styleOptionDescription: (str) => pc.gray(str),
    styleArgumentText: (str) => pc.magenta(str),
    styleArgumentDescription: (str) => pc.gray(str),
    styleSubcommandText: (str) => pc.green(str),
  });
}
