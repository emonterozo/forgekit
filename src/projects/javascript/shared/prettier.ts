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
# Dependencies
node_modules/

# Build outputs
dist/
build/
out/
.next/
.nuxt/
.expo/
.expo-shared/
web-build/

# Coverage and testing
coverage/
.nyc_output/
playwright-report/
test-results/

# Logs
logs/
*.log

# Environment variables
.env
.env.*

# Deployment
.vercel/

# TypeScript build artifacts
*.tsbuildinfo

# Generated files
expo-env.d.ts
*.generated.*
*.min.js
*.min.css

# IDEs
.idea/

# Temporary files
tmp/
temp/
*.tmp
`.trim();

export async function setupPrettier() {
  log.step('Configuring Prettier...');

  await writeFile('.prettierrc', `${JSON.stringify(prettierConfig, null, 2)}\n`);
  await writeFile('.prettierignore', `${prettierIgnore}\n`);

  log.success('Prettier configured successfully.');
}
