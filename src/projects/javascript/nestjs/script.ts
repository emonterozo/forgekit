export const scripts = {
  lint: 'eslint .',
  'lint:fix': 'eslint . --fix',

  format: 'prettier --write .',
  'format:check': 'prettier --check .',

  knip: 'knip',
  'knip:production': 'knip --production',

  quality:
    'npm run lint && npm run format:check && npm run test && npm run test:e2e && npm run knip',

  prepare: 'husky',
};
