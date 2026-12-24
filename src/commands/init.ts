import { intro, log, outro } from '@clack/prompts';
import { Command } from 'commander';
import pc from 'picocolors';

import { setupFlutter } from '../projects/dart/flutter/index.js';
import { setupExpo } from '../projects/javascript/expo/index.js';
import { setupNestJS } from '../projects/javascript/nestjs/index.js';
import { setupNextJS } from '../projects/javascript/nextjs/index.js';
import { configureCommandHelp } from '../utils/configureCommandHelp.js';
import {
  isExpoProject,
  isFlutterProject,
  isNestJSProject,
  isNextJSProject,
} from '../utils/index.js';
import { showCommandBanner } from '../utils/showCommandBanner.js';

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
      } else if (await isFlutterProject()) {
        log.success('Flutter project detected.');

        log.step('Setting up development tools...');

        await setupFlutter();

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
