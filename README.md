# ForgeKit

**A CLI that sets up linting, formatting, Git hooks and GitHub workflows, so you can skip the repetitive setup and start building.**

Status: Completed · Category: Custom software

![ForgeKit in a terminal, detecting a Next.js project and asking which package manager to use](docs/images/cover.webp)

## Why ForgeKit

Every new project starts with the same work: configuring linting, formatting, Git hooks and commit rules. Repeating it by hand takes time away from building, and small differences between projects add up.

ForgeKit turns that setup into a few commands. It detects the framework, installs the right tools and generates their configuration, so each project starts with consistent standards.

## Features

- **Framework detection:** Recognizes Next.js, Expo, NestJS and Flutter projects and applies the matching setup.
- **Package manager choice:** Works with npm, pnpm, Yarn and Bun in JavaScript and TypeScript projects.
- **Linting and formatting:** Sets up ESLint and Prettier, or the Dart analyzer and formatter for Flutter. NestJS projects that already use Oxlint keep it.
- **Unused code detection:** Adds Knip to find unused files, dependencies and exports in JavaScript and TypeScript projects.
- **Git hooks:** Runs checks before each commit and push, and validates commit messages.
- **GitHub setup:** Generates a code quality workflow, a pull request template, a ruleset and a CODEOWNERS file.
- **Dependency updates:** Generates a Renovate configuration and the workflow that runs it.

### Supported frameworks

| Framework | Baseline version |
| --------- | ---------------: |
| Expo      |           58.1.4 |
| Next.js   |           16.5.3 |
| NestJS    |           12.7.4 |
| Flutter   |           3.50.3 |

Other versions may work, but have not necessarily been verified.

## Screenshots

![ForgeKit in a terminal, setting up ESLint, Prettier, Knip, Husky and CommitLint](docs/images/init.webp)

![ForgeKit in a terminal, setting up GitHub workflow and pull request files](docs/images/github.webp)

## Tech stack

| Technology                                                 | Used for                      |
| ---------------------------------------------------------- | ----------------------------- |
| [TypeScript](https://www.typescriptlang.org/)              | The whole codebase            |
| [Node.js](https://nodejs.org/)                             | Runtime                       |
| [Commander](https://github.com/tj/commander.js)            | Commands and help             |
| [Clack](https://github.com/bombshell-dev/clack)            | Prompts and progress messages |
| [Figlet](https://github.com/patorjk/figlet.js)             | The ForgeKit banner           |
| [Picocolors](https://github.com/alexeyraspopov/picocolors) | Terminal colors               |
| [tsdown](https://tsdown.dev/)                              | Building the CLI              |

## Getting started

### Requirements

- Node.js 22.22.1 or newer. ForgeKit is developed with the version in [`.nvmrc`](.nvmrc).
- Git
- Flutter SDK, only for Flutter projects

### Installation

ForgeKit is installed from source. The `forgekit` package on npm is a different project.

```bash
git clone https://github.com/emonterozo/forgekit.git
cd forgekit
npm install
npm run build
npm link
```

### Run it

```bash
forgekit --help
```

## Usage

Run ForgeKit from the root of an existing project that uses Git.

| Command                    | What it does                                                               |
| -------------------------- | -------------------------------------------------------------------------- |
| `forgekit init`            | Detects the framework, then installs and configures the development tools. |
| `forgekit github init`     | Generates a code quality workflow and a pull request template.             |
| `forgekit github ruleset`  | Generates a repository ruleset and a CODEOWNERS file.                      |
| `forgekit github renovate` | Generates a Renovate configuration, its workflow and a setup guide.        |

**Before you run `forgekit init`, commit your changes.** It replaces existing ESLint, Prettier, Knip and Git hook configuration. The `github` commands skip files that already exist.

After the `github` commands:

- **Ruleset:** Put your GitHub username in `.github/CODEOWNERS`, then import `.github/ruleset.json` in your repository settings.
- **Renovate:** Follow `.github/github_renovate_setup.md` to add the `RENOVATE_TOKEN` secret. The schedule uses Philippine time, so adjust it if you need to.

### Tools it sets up

| Tool                                                                                           | Purpose                                | Projects                |
| ---------------------------------------------------------------------------------------------- | -------------------------------------- | ----------------------- |
| [ESLint](https://eslint.org/)                                                                  | Linting                                | Next.js, Expo, NestJS   |
| [Oxlint](https://oxc.rs/docs/guide/usage/linter.html)                                          | Fast linting                           | NestJS, if already used |
| [Prettier](https://prettier.io/)                                                               | Formatting                             | Next.js, Expo, NestJS   |
| [eslint-plugin-simple-import-sort](https://github.com/lydell/eslint-plugin-simple-import-sort) | Import sorting                         | Next.js, Expo, NestJS   |
| [Knip](https://knip.dev/)                                                                      | Unused files, dependencies and exports | Next.js, Expo, NestJS   |
| [Husky](https://typicode.github.io/husky/)                                                     | Git hooks                              | All                     |
| [lint-staged](https://github.com/lint-staged/lint-staged)                                      | Checks on staged files                 | All                     |
| [Commitlint](https://commitlint.js.org/)                                                       | Commit message validation              | All                     |
| [Dart analyzer](https://dart.dev/tools/dart-analyze)                                           | Static analysis                        | Flutter                 |
| [Dart formatter](https://dart.dev/tools/dart-format)                                           | Formatting                             | Flutter                 |

Flutter projects use the Dart versions of Husky, lint-staged and Commitlint.

### Git hooks it adds

| Hook         | What it does                                                                                                                        |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | Lints and formats staged files.                                                                                                     |
| `commit-msg` | Checks that the message follows [Conventional Commits](https://www.conventionalcommits.org/), such as `feat(auth): add user login`. |
| `pre-push`   | Runs the project's quality checks.                                                                                                  |

## Project structure

```text
src/
├── commands/          CLI commands
│   └── github/        GitHub commands
├── projects/
│   ├── javascript/    Next.js, Expo and NestJS setup, plus shared steps
│   └── dart/          Flutter setup
├── providers/         GitHub file generation
├── templates/         Files copied into your project
├── types/             Shared types
└── utils/             Detection, prompts and other helpers
test/                  Unit tests
```

Each framework has its own setup, and common steps live in `projects/javascript/shared/`. This makes it easier to add frameworks and tools without repeating setup logic.

## Development

| Command                          | What it does                                  |
| -------------------------------- | --------------------------------------------- |
| `npx tsx src/index.ts <command>` | Runs the CLI from source.                     |
| `npm run build`                  | Builds the CLI into `dist/`.                  |
| `npm test`                       | Runs the unit tests.                          |
| `npm run lint`                   | Checks the code with ESLint.                  |
| `npm run format`                 | Formats the code with Prettier.               |
| `npm run quality`                | Runs linting, the formatting check and tests. |

## Roadmap

- [ ] Support more JavaScript, TypeScript and Dart frameworks.
- [ ] Add configurable tooling presets.
- [ ] Support custom linting and formatting preferences.
- [ ] Add interactive setup options.
- [ ] Support more development tools.

## Contributing

Suggestions and bug reports are welcome. To contribute code, fork the repository, create a branch, run `npm run quality` and open a pull request. Keep framework-specific code separate, and reuse the shared setup steps where you can. Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/).

## License

ForgeKit is licensed under the [MIT License](LICENSE).

---

Built by [Eric Monterozo](https://github.com/emonterozo) under **Owlev Builds**. Building Ideas Into Software.
