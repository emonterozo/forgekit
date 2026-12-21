import { writeFile } from 'node:fs/promises';
import { log } from '@clack/prompts';

const prettierConfig = {
  singleQuote: true,
  trailingComma: 'all',
  semi: true,
  tabWidth: 2,
  useTabs: false,
  printWidth: 100,
  bracketSpacing: true,
  arrowParens: 'always',
  endOfLine: 'lf',
};

export async function setupPrettier() {
  log.step('Configuring Prettier...');

  await writeFile('.prettierrc', `${JSON.stringify(prettierConfig, null, 2)}\n`);

  log.success('Prettier configured successfully.');
}
