# ForgeKit

ForgeKit is a modular bootstrap tool for consistently setting up development tools across projects and frameworks. It eliminates repetitive configuration work and helps teams standardize linting, formatting, unused-code checks, Git hooks, and commit validation.

The project is designed to support many development ecosystems, including Expo/React Native, Next.js, Flutter, and other frameworks. NestJS is the first implementation, with support for additional frameworks planned in future versions.

## Features

- Detects NestJS projects automatically
- Installs development dependencies with npm, pnpm, Yarn, or Bun
- Configures strict ESLint rules for TypeScript
- Adds a shared Prettier configuration
- Adds Knip configuration for unused files, exports, and dependencies
- Configures Husky hooks for pre-commit, commit messages, and pre-push checks
- Configures lint-staged and Conventional Commit validation

## Requirements

- Node.js 20 or newer
- npm, pnpm, Yarn, or Bun
- A NestJS project containing both:
  - `nest-cli.json`
  - `@nestjs/core` in `dependencies` or `devDependencies`

## Installation

Clone the project and install its dependencies:

```bash
git clone <repository-url>
cd forgekit
npm install
```

Build the CLI:

```bash
npm run build
```

You can make the local build available as `forgekit`:

```bash
npm link
```

Confirm the installation:

```bash
forgekit --help
```

## Usage

Run the initialization command from the root of an existing NestJS project:

```bash
cd path/to/my-nestjs-project
forgekit init
```

ForgeKit will detect the NestJS project, ask you to choose a package manager, install the development dependencies, and create the tool configurations.

To run the CLI directly from the ForgeKit source tree during development:

```bash
npm run dev -- init
```

## What ForgeKit Configures

For a NestJS project, initialization can add or update the following:

| Area         | Configuration                                               |
| ------------ | ----------------------------------------------------------- |
| ESLint       | `eslint.config.mjs`                                         |
| Prettier     | `.prettierrc`                                               |
| Knip         | `knip.json`                                                 |
| Husky        | `.husky/pre-commit`, `.husky/commit-msg`, `.husky/pre-push` |
| package.json | `quality`, `lint-staged`, and `commitlint` settings         |

The generated setup adds these development dependencies:

- ESLint and TypeScript ESLint
- Prettier and Prettier integrations
- Knip
- Husky and lint-staged
- Commitlint and the conventional commit configuration
- Simple import sorting
- Node and Jest globals

## Git Hooks

After initialization, Git hooks run the following checks:

- **pre-commit:** formats and lints staged JavaScript and TypeScript files
- **commit-msg:** validates commit messages against the Conventional Commits format
- **pre-push:** runs the project quality command

Example commit message:

```text
feat(auth): add user login
```

## Development

Install dependencies and run the project from source:

```bash
npm install
npm run dev -- --help
```

Available scripts:

| Command                    | Description                       |
| -------------------------- | --------------------------------- |
| `npm run dev -- <command>` | Run the CLI from source           |
| `npm run build`            | Build the CLI into `dist/`        |
| `npm run typecheck`        | Run the TypeScript type checker   |
| `npm run lint`             | Check source files with ESLint    |
| `npm run format`           | Format the project with Prettier  |
| `npm run quality`          | Run linting and formatting checks |

## Project Structure

```text
src/
├── index.ts                         # CLI entry point
├── commands/
│   └── init.ts                      # Project initialization command
├── projects/
│   └── javascript/
│       └── nestjs/
│           ├── index.ts             # NestJS setup workflow
│           ├── dependencies.ts      # Development dependencies
│           └── setup/               # Individual setup modules
├── types/
│   └── index.ts                     # Shared TypeScript types
└── utils/
    └── index.ts                     # Utility functions
```

## Supported Frameworks

ForgeKit currently supports:

- **NestJS**

Planned support includes, but is not limited to:

- Expo / React Native
- Next.js
- Flutter
- Other frameworks and development environments

Running `forgekit init` outside a detected supported project exits with an unsupported-project error.
