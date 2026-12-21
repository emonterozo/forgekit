import type { PackageJson } from '../types/index.js';

export function parsePackageJson(content: string): PackageJson {
  const parsed: unknown = JSON.parse(content);

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error('Invalid package.json format.');
  }

  return parsed;
}
