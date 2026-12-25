# ForgeKit

**A modular development environment bootstrapper for JavaScript, TypeScript, and Flutter projects.**

ForgeKit automates the setup of essential development tools across supported frameworks, helping developers establish consistent code quality standards without repeating the same configuration work in every project.

Instead of manually configuring linting, formatting, unused-code detection, Git hooks, and commit message validation, ForgeKit provides a streamlined initialization workflow that detects your project and prepares the necessary tooling.

Currently supports **Expo, Next.js, NestJS, and Flutter**, with multiple package managers for JavaScript and TypeScript projects.

---

## Features

- **Automatic Framework Detection** — Identifies supported Expo, Next.js, NestJS, and Flutter projects.
- **Multi-Package Manager Support** — Works with npm, pnpm, Yarn, and Bun for JavaScript and TypeScript projects.
- **Linting and Code Quality** — Sets up ESLint and Oxlint for JavaScript and TypeScript projects, and Flutter's built-in analyzer for Dart projects.
- **Code Formatting** — Integrates Prettier for JavaScript and TypeScript projects, and Dart formatting for Flutter projects.
- **Unused Code Detection** — Configures Knip to identify unused files, dependencies, and exports in supported JavaScript and TypeScript projects.
- **Git Hooks Automation** — Configures Husky and lint-staged to run checks during Git workflows.
- **Commit Message Validation** — Integrates Commitlint to enforce Conventional Commits.
- **Modular Architecture** — Organizes framework-specific configurations alongside reusable shared modules.

## Supported Frameworks

| Framework | Baseline Version |
| --------- | ---------------: |
| Expo      |           58.1.4 |
| Next.js   |           16.5.3 |
| NestJS    |           12.7.4 |
| Flutter   |           3.50.3 |

> **Note:** These are the framework versions used as the current compatibility baseline. Other versions may work, but have not necessarily been verified.

## Requirements

Before using ForgeKit, ensure your environment has:

- Node.js 20 or newer (for JavaScript and TypeScript projects)
- npm, pnpm, Yarn, or Bun (for JavaScript and TypeScript projects)
- Flutter SDK (for Flutter projects)
- An existing supported project
- Git initialized in your project (required for Git hook integration)

---

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd forgekit
```

### 2. Install dependencies

```bash
npm install
```

### 3. Build the CLI

```bash
npm run build
```

### 4. Link the CLI globally

For local development and testing, make the CLI available globally:

```bash
npm link
```

### 5. Verify the installation

```bash
forgekit --help
```

---

## Usage

Navigate to the root directory of an existing supported project and run the appropriate ForgeKit command.

### Project Initialization

Initialize development tooling for your project:

```bash
forgekit init
```

ForgeKit will guide you through the initialization process:

1. Detects the project's framework.
2. Prompts you to select a supported package manager when applicable.
3. Installs the required development dependencies.
4. Generates the appropriate configuration files.
5. Sets up the development tooling and Git hooks.

### GitHub Automation

ForgeKit also provides commands to automate common GitHub repository configurations.

#### Initialize GitHub Configuration

```bash
forgekit github init
```

Generates essential GitHub repository configuration files:

- **Code Quality Workflow** — GitHub Actions workflow for automated code quality checks.
- **Pull Request Template** — Standardizes pull request descriptions and submissions.

#### Generate GitHub Ruleset and CODEOWNERS

```bash
forgekit github ruleset
```

Generates GitHub repository governance configurations:

- **Repository Ruleset** — Generates a ruleset configuration that can be imported into GitHub repository settings.
- **CODEOWNERS** — Generates a CODEOWNERS file to define code ownership and automatically request reviews from designated owners.

#### Initialize Renovate

```bash
forgekit github renovate
```

Generates Renovate configuration for automated dependency management:

- **Dependency Updates** — Automatically checks project dependencies for available updates.
- **Automated Dependency Monitoring** — Helps keep project dependencies up to date through Renovate.

---

## Development Tooling

ForgeKit currently provides the following tooling for supported JavaScript, TypeScript, and Flutter projects:

| Tool                                                                                           | Purpose                                           |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| [ESLint](https://eslint.org/)                                                                  | JavaScript and TypeScript linting                 |
| [Oxlint](https://oxc.rs/docs/guide/usage/linter.html)                                          | Fast JavaScript and TypeScript linting            |
| [Prettier](https://prettier.io/)                                                               | Code formatting                                   |
| [Knip](https://knip.dev/)                                                                      | Unused files, dependencies, and exports detection |
| [Husky](https://typicode.github.io/husky/)                                                     | Git hooks management                              |
| [lint-staged](https://github.com/lint-staged/lint-staged)                                      | Run checks against staged files                   |
| [Commitlint](https://commitlint.js.org/)                                                       | Commit message validation                         |
| [eslint-plugin-simple-import-sort](https://github.com/lydell/eslint-plugin-simple-import-sort) | Consistent import sorting                         |
| [Dart Analyzer](https://dart.dev/tools/dart-analyze)                                           | Static analysis for Dart code                     |
| [Dart Formatter](https://dart.dev/tools/dart-format)                                           | Dart code formatting                              |

### Git Hooks

ForgeKit configures Git hooks to automate quality checks throughout the development workflow.

| Hook         | Responsibility                                                            |
| ------------ | ------------------------------------------------------------------------- |
| `pre-commit` | Runs formatting and linting checks on staged files.                       |
| `commit-msg` | Validates commit messages against the Conventional Commits specification. |
| `pre-push`   | Runs the project's quality checks before pushing changes.                 |

### Conventional Commits

Commit messages follow the Conventional Commits specification.

Example:

```bash
feat(auth): add user login
```

Common commit types include:

| Type       | Description                                  |
| ---------- | -------------------------------------------- |
| `feat`     | Introduces a new feature                     |
| `fix`      | Fixes a bug                                  |
| `docs`     | Documentation changes                        |
| `refactor` | Code restructuring without changing behavior |
| `test`     | Adds or updates tests                        |
| `chore`    | Maintenance and tooling changes              |

---

## Development

### Getting Started

Clone the repository and install its dependencies:

```bash
git clone <repository-url>
cd forgekit
npm install
```

Run the CLI in development mode:

```bash
npm run dev -- --help
```

### Available Scripts

| Command                    | Description                                       |
| -------------------------- | ------------------------------------------------- |
| `npm run dev -- <command>` | Executes the CLI directly from source.            |
| `npm run build`            | Compiles the CLI into the `dist/` directory.      |
| `npm run test`             | Runs the root unit test suite.                    |
| `npm run typecheck`        | Runs the TypeScript type checker.                 |
| `npm run lint`             | Checks source files using ESLint.                 |
| `npm run format`           | Formats the project using Prettier.               |
| `npm run quality`          | Runs the project's linting and formatting checks. |

---

## Project Structure

ForgeKit follows a modular architecture that separates CLI commands, framework-specific workflows, shared configurations, and utilities.

```text
src/
├── index.ts
├── commands/
│   └── init.ts
├── projects/
│   ├── javascript/
│   │   ├── expo/
│   │   ├── nextjs/
│   │   ├── nestjs/
│   │   └── shared/
│   └── dart/
│       ├── flutter/
├── types/
│   └── index.ts
└── utils/
    └── index.ts
```

| Directory                     | Responsibility                                                         |
| ----------------------------- | ---------------------------------------------------------------------- |
| `commands/`                   | CLI command definitions and execution workflows.                       |
| `projects/javascript/`        | JavaScript and TypeScript framework-specific initialization workflows. |
| `projects/javascript/shared/` | Reusable JavaScript and TypeScript configurations and setup logic.     |
| `projects/dart/flutter/`      | Flutter-specific initialization workflows and configurations.          |
| `types/`                      | Shared TypeScript type definitions.                                    |
| `utils/`                      | Common helper functions and utilities.                                 |

---

## Extensibility

ForgeKit is designed around modular framework-specific workflows.

Each supported framework has its own setup implementation, while common functionality is maintained in shared modules.

This approach makes it easier to introduce additional frameworks, development tools, and configuration options without duplicating existing setup logic.

---

## Roadmap

Potential areas for future development:

- [ ] Support additional JavaScript, TypeScript, and Flutter frameworks.
- [ ] Add configurable tooling presets.
- [ ] Support custom linting and formatting preferences.
- [ ] Add interactive setup options.
- [ ] Expand support for additional development tools.

---

## Contributing

Contributions, suggestions, and bug reports are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Run the available quality checks.
5. Submit a pull request with a clear description of your changes.

Please keep framework-specific functionality modular and reuse shared setup logic whenever possible.

---

## License

ForgeKit is licensed under the [MIT License](LICENSE).

---

<p align="center">
  Built to make project setup simpler and development workflows more consistent.
</p>
