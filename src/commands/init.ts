import { readFile } from 'node:fs/promises';

import { intro, log, outro, autocomplete } from '@clack/prompts';
import { Command } from 'commander';
import pc from 'picocolors';

import { setupExpo } from '../projects/javascript/expo/index.js';
import { setupNestJS } from '../projects/javascript/nestjs/index.js';
import { setupNextJS } from '../projects/javascript/nextjs/index.js';
import type { PackageJson } from '../types/index.js';
import { configureCommandHelp } from '../utils/configureCommandHelp.js';
import { getAllDependencies } from '../utils/index.js';
import { showCommandBanner } from '../utils/showCommandBanner.js';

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

export const initCommand = configureCommandHelp(new Command('init'))
  .description('Initialize development tools for the current project.')
  .action(async () => {
    showCommandBanner();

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
