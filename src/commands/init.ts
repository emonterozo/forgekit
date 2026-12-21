import { Command } from 'commander';
import { intro, outro, log } from '@clack/prompts';
import figlet from 'figlet';
import pc from 'picocolors';

import { access, readFile } from 'node:fs/promises';

import { setupNestJS } from '../projects/javascript/nestjs/index.js';
import type { PackageJson } from '../types/index.js';

function showBanner(): void {
  console.log(
    pc.cyan(
      figlet.textSync('FORGEKIT', {
        font: 'ANSI Shadow',
        horizontalLayout: 'default',
      }),
    ),
  );

  console.log(pc.gray('A CLI for bootstrapping and standardizing development projects.\n'));
}

async function isNestJSProject(): Promise<boolean> {
  try {
    await access('nest-cli.json');

    const packageJsonContent = await readFile('package.json', 'utf-8');
    const packageJson = JSON.parse(packageJsonContent) as PackageJson;

    const dependencies = {
      ...packageJson.dependencies,
      ...packageJson.devDependencies,
    };

    return '@nestjs/core' in dependencies;
  } catch {
    return false;
  }
}

export const initCommand = new Command('init')
  .description('Initialize development tools for the current project.')
  .configureHelp({
    styleCommandText: (text) => pc.cyan(pc.bold(text)),
    styleCommandDescription: (text) => pc.gray(text),
    styleOptionText: (text) => pc.yellow(text),
    styleOptionDescription: (text) => pc.gray(text),
  })
  .action(async () => {
    showBanner();

    intro(pc.magenta('Initialize Project'));

    try {
      if (await isNestJSProject()) {
        log.success('NestJS project detected.');

        log.step('Setting up development tools...');

        await setupNestJS();

        outro(pc.green('ForgeKit initialization completed!'));
        return;
      }

      log.error('Unsupported project. ForgeKit currently supports NestJS projects only.');

      process.exitCode = 1;
    } catch (error) {
      log.error('ForgeKit initialization failed.');

      log.error(error instanceof Error ? error.message : String(error));

      process.exitCode = 1;
    }
  });
