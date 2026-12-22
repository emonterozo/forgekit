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

const prettierIgnore = `
node_modules
.expo
dist
coverage
package-lock.json
yarn.lock
pnpm-lock.yaml
bun.lock
bun.lockb
`.trim();

export async function setupPrettier() {
  log.step('Configuring Prettier...');

  await writeFile('.prettierrc', `${JSON.stringify(prettierConfig, null, 2)}\n`);
  await writeFile('.prettierignore', `${prettierIgnore}\n`);

  log.success('Prettier configured successfully.');
}
