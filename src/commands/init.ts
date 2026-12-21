import { readFile } from 'node:fs/promises';
import { Command } from 'commander';
import { intro, outro, log } from '@clack/prompts';
import figlet from 'figlet';
import pc from 'picocolors';

import { setupNestJS } from '../projects/javascript/nestjs/index.js';
import { setupNextJS } from '../projects/javascript/nextjs/index.js';
import type { PackageJson } from '../types/index.js';
import { getAllDependencies } from '../utils/index.js';
import { setupExpo } from '../projects/javascript/expo/index.js';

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
    const packageJsonContent = await readFile('package.json', 'utf-8');
    const packageJson = JSON.parse(packageJsonContent) as PackageJson;

    return '@nestjs/core' in getAllDependencies(packageJson);
  } catch {
    return false;
  }
}

async function isNextJSProject(): Promise<boolean> {
  try {
    const packageJsonContent = await readFile('package.json', 'utf-8');
    const packageJson = JSON.parse(packageJsonContent) as PackageJson;

    return 'next' in getAllDependencies(packageJson);
  } catch {
    return false;
  }
}

async function isExpoProject(): Promise<boolean> {
  try {
    const packageJsonContent = await readFile('package.json', 'utf-8');
    const packageJson = JSON.parse(packageJsonContent) as PackageJson;

    return 'expo' in getAllDependencies(packageJson);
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
      } else if (await isNextJSProject()) {
        log.success('NextJS project detected.');

        log.step('Setting up development tools...');

        await setupNextJS();

        outro(pc.green('ForgeKit initialization completed!'));
        return;
      } else if (await isExpoProject()) {
        log.success('Expo project detected.');

        log.step('Setting up development tools...');

        await setupExpo();

        outro(pc.green('ForgeKit initialization completed!'));
        return;
      }

      log.error(
        'Unsupported project. ForgeKit currently supports NestJS, NextJS and Expo projects only.',
      );

      process.exitCode = 1;
    } catch (error) {
      log.error('ForgeKit initialization failed.');

      log.error(error instanceof Error ? error.message : String(error));

      process.exitCode = 1;
    }
  });
