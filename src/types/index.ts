export type LintStagedConfig = Record<string, string | string[]>;

export type PackageManager = 'npm' | 'pnpm' | 'yarn' | 'bun';
export type ProjectPackageManager = PackageManager | 'flutter';

export type CommitlintConfig = {
  extends?: string[];
  rules?: Record<string, unknown>;
  plugins?: string[];
  helpUrl?: string;
};

export type PackageJson = {
  name?: string;
  version?: string;
  scripts?: Record<string, string>;
  'lint-staged'?: LintStagedConfig;
  commitlint?: CommitlintConfig;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  engines?: {
    node?: string;
  };
};

export type JsonValue =
  string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

export type Files = {
  source: string;
  destination: string;
};
