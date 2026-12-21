import { writeFile } from 'node:fs/promises';
import { log } from '@clack/prompts';

const eslintConfig = `
// @ts-check
import eslint from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import simpleImportSort from 'eslint-plugin-simple-import-sort';

export default tseslint.config(
  {
    ignores: ['eslint.config.mjs', 'dist/**', 'node_modules/**', 'coverage/**'],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  eslintPluginPrettierRecommended,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      ecmaVersion: 5,
      sourceType: 'module',
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    plugins: {
      'simple-import-sort': simpleImportSort,
    },
    rules: {
       // Imports
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
  
      // TypeScript - Code Quality
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/no-unnecessary-type-assertion': 'error',
  
      // TypeScript - Type Safety
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      '@typescript-eslint/no-unsafe-argument': 'error',
      '@typescript-eslint/no-unsafe-assignment': 'error',
      '@typescript-eslint/no-unsafe-member-access': 'error',
      '@typescript-eslint/no-unsafe-return': 'error',
      '@typescript-eslint/await-thenable': 'error',
  
      // JavaScript - Code Quality
      'no-var': 'error',
      'prefer-const': 'error',
      eqeqeq: ['error', 'always'],
      curly: 'error',
      'no-debugger': 'error',
      'no-duplicate-imports': 'error',
      'no-unreachable': 'error',
      'no-constant-condition': 'error',
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-wrappers': 'error',
      'no-else-return': 'error',
      'no-lonely-if': 'error',
      'no-unneeded-ternary': 'error',
      'no-nested-ternary': 'error',
      'no-implicit-coercion': 'error',
      'no-sequences': 'error',
      'no-useless-return': 'error',
      'object-shorthand': ['error', 'always'],
      'prefer-template': 'error',
      'prefer-arrow-callback': 'error',
      'prefer-object-spread': 'error',
    },
  },
);
`;

const oxlintConfig = {
  $schema: './node_modules/oxlint/configuration_schema.json',
  jsPlugins: ['eslint-plugin-simple-import-sort'],
  options: {
    typeAware: true,
  },
  rules: {
    // Imports
    'simple-import-sort/imports': 'error',
    'simple-import-sort/exports': 'error',

    // TypeScript - Code Quality
    'typescript/no-explicit-any': 'error',
    'eslint/no-unused-vars': [
      'error',
      {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_',
      },
    ],
    'typescript/consistent-type-imports': 'error',
    'typescript/no-non-null-assertion': 'error',
    'typescript/no-unnecessary-type-assertion': 'error',

    // TypeScript - Type Safety
    'typescript/no-floating-promises': 'error',
    'typescript/no-misused-promises': 'error',
    'typescript/no-unsafe-argument': 'error',
    'typescript/no-unsafe-assignment': 'error',
    'typescript/no-unsafe-member-access': 'error',
    'typescript/no-unsafe-return': 'error',
    'typescript/await-thenable': 'error',

    // JavaScript - Code Quality
    'eslint/no-var': 'error',
    'eslint/prefer-const': 'error',
    'eslint/eqeqeq': ['error', 'always'],
    'eslint/curly': 'error',
    'eslint/no-debugger': 'error',
    'eslint/no-duplicate-imports': 'error',
    'eslint/no-unreachable': 'error',
    'eslint/no-constant-condition': 'error',
    'eslint/no-eval': 'error',
    'eslint/no-implied-eval': 'error',
    'eslint/no-new-wrappers': 'error',
    'eslint/no-else-return': 'error',
    'eslint/no-lonely-if': 'error',
    'eslint/no-unneeded-ternary': 'error',
    'eslint/no-nested-ternary': 'error',
    'eslint/no-implicit-coercion': 'error',
    'eslint/no-sequences': 'error',
    'eslint/no-useless-return': 'error',
    'eslint/object-shorthand': ['error', 'always'],
    'eslint/prefer-template': 'error',
    'eslint/prefer-arrow-callback': 'error',
    'eslint/prefer-object-spread': 'error',
  },
  env: {
    node: true,
  },
};

export async function setupESLint(isOxlintConfigured: boolean) {
  if (isOxlintConfigured) {
    log.step('Configuring Oxlint...');

    await writeFile('.oxlintrc.json', `${JSON.stringify(oxlintConfig, null, 2)}\n`);

    log.success('Oxlint configured successfully.');
    return;
  }
  log.step('Configuring ESLint...');

  await writeFile('eslint.config.mjs', eslintConfig.trimStart());

  log.success('ESLint configured successfully.');
}
