import { readFileSync } from 'node:fs';

const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));
const approved = new Set([
  'matter-js',
  'fuse.js',
  'vite',
  'sass',
  'eslint',
  'stylelint',
  'prettier',
  '@commitlint/cli',
  '@commitlint/config-conventional',
  'husky',
  'lint-staged',
  '@fortawesome/fontawesome-free',
]);
const dependencies = Object.keys(packageJson.dependencies ?? {});
const devDependencies = Object.keys(packageJson.devDependencies ?? {});
const unknown = [...dependencies, ...devDependencies].filter((name) => !approved.has(name));

if (unknown.length > 0) {
  throw new Error(`Unapproved dependencies: ${unknown.join(', ')}`);
}

console.log('Dependency approval check passed.');
