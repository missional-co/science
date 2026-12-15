import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compile } from 'sass';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packageJson = JSON.parse(readFileSync(join(rootDir, 'package.json'), 'utf8'));
const lockfile = JSON.parse(readFileSync(join(rootDir, 'package-lock.json'), 'utf8'));
const assetCredits = JSON.parse(readFileSync(join(rootDir, 'credits-assets.json'), 'utf8'));
const packageEntries = lockfile.packages ?? {};

const escapeHtml = (value) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const assetsDir = join(rootDir, 'dist', 'assets');
const cssFiles = existsSync(assetsDir)
  ? readdirSync(assetsDir)
      .filter((file) => file.endsWith('.css'))
      .sort()
  : [];
const stylesheet = cssFiles.length
  ? cssFiles
      .map((file) => `<link rel="stylesheet" href="${escapeHtml(`/assets/${file}`)}">`)
      .join('')
  : `<style>${compile(join(rootDir, 'src/styles/main.scss')).css}</style>`;

const packageNameFromKey = (key) =>
  key.slice(key.lastIndexOf('node_modules/') + 'node_modules/'.length);

const resolvePackageKey = (name, parentKey = '') => {
  let current = parentKey;
  while (current) {
    const candidate = `${current}/node_modules/${name}`;
    if (packageEntries[candidate]) return candidate;
    const parentIndex = current.lastIndexOf('/node_modules/');
    current = parentIndex === -1 ? '' : current.slice(0, parentIndex);
  }
  const rootCandidate = `node_modules/${name}`;
  return packageEntries[rootCandidate] ? rootCandidate : null;
};

const collectPackages = (roots) => {
  const collected = new Map();
  const queue = roots.map((name) => ({ name, parentKey: '' }));
  while (queue.length) {
    const { name, parentKey } = queue.shift();
    const key = resolvePackageKey(name, parentKey);
    if (!key || collected.has(key)) continue;
    const lockEntry = packageEntries[key];
    collected.set(key, { key, name: packageNameFromKey(key), lockEntry });
    for (const dependencyName of Object.keys(lockEntry.dependencies ?? {})) {
      queue.push({ name: dependencyName, parentKey: key });
    }
  }
  return [...collected.values()].sort((left, right) => left.name.localeCompare(right.name));
};

const readMetadata = ({ name, key, lockEntry }) => {
  const packagePath = join(rootDir, key, 'package.json');
  const fallbackPath = join(rootDir, 'node_modules', name, 'package.json');
  const metadataPath = existsSync(packagePath) ? packagePath : fallbackPath;
  const metadata = existsSync(metadataPath) ? JSON.parse(readFileSync(metadataPath, 'utf8')) : {};
  const license =
    typeof metadata.license === 'string' ? metadata.license : (lockEntry.license ?? null);
  const homepage = metadata.homepage ?? metadata.repository?.url ?? null;
  const packageDir = dirname(metadataPath);
  const licenseFile = readdirSync(packageDir, { withFileTypes: true }).find(
    (entry) => entry.isFile() && /^licen[cs]e(?:\.|$)/i.test(entry.name),
  );
  const notice = licenseFile ? readFileSync(join(packageDir, licenseFile.name), 'utf8') : null;
  return { name, version: metadata.version ?? lockEntry.version, license, homepage, notice };
};

const renderPackage = (item) => {
  const displayName = item.name === 'matter-js' ? 'Matter.js' : item.name;
  return `<tr><th scope="row">${escapeHtml(displayName)}</th><td>${escapeHtml(item.version)}</td><td>${escapeHtml(item.license ?? 'Unknown license — human review required')}</td><td>${item.homepage ? `<a href="${escapeHtml(item.homepage)}">Project</a>` : 'Project URL unavailable — human review required'}</td><td>${item.notice ? `<details><summary>License notice</summary><pre>${escapeHtml(item.notice)}</pre></details>` : '—'}</td></tr>`;
};

const renderSection = (title, items) =>
  `<section><h2>${escapeHtml(title)}</h2><div class="credits-table-wrap"><table class="credits-table"><caption class="visually-hidden">${escapeHtml(title)}</caption><thead><tr><th scope="col">Library</th><th scope="col">Version</th><th scope="col">License</th><th scope="col">Project</th><th scope="col">Notice</th></tr></thead><tbody>${items.map(renderPackage).join('')}</tbody></table></div></section>`;
const production = collectPackages(Object.keys(packageJson.dependencies ?? {})).map(
  ({ name, key, lockEntry }) => readMetadata({ name, key, lockEntry }),
);
const productionKeys = new Set(production.map((item) => item.name));
const development = collectPackages(Object.keys(packageJson.devDependencies ?? {}))
  .map(({ name, key, lockEntry }) => readMetadata({ name, key, lockEntry }))
  .filter((item) => !productionKeys.has(item.name));
const missingProductionLicenses = production.filter((item) => !item.license);
if (missingProductionLicenses.length) {
  throw new Error(
    `Missing production license metadata: ${missingProductionLicenses.map((item) => item.name).join(', ')}`,
  );
}

const manualAssets = assetCredits
  .map(
    (asset) =>
      `<li><strong>${escapeHtml(asset.name)}</strong> — ${escapeHtml(asset.role ?? 'Attribution')} — ${escapeHtml(asset.creator ?? 'Creator unavailable — human review required')} — ${escapeHtml(asset.location ?? 'Location unavailable')} — ${escapeHtml(asset.license ?? 'License unavailable — human review required')} — ${escapeHtml(asset.url ?? 'URL unavailable — human review required')}</li>`,
  )
  .join('');
const html = `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Credits | Science Lab</title>${stylesheet}</head><body><div class="site-shell"><header class="site-header"><a class="site-header__brand" href="/">Science Lab</a></header><main class="site-main" id="main-content"><section class="intro" aria-labelledby="page-title"><p class="intro__eyebrow">Sources</p><h1 class="intro__title" id="page-title">Credits / Quellen</h1></section><p>This page is generated from the lockfile and installed package metadata. Missing data is flagged for human review.</p>${renderSection('Production dependencies / Laufzeitabhängigkeiten', production)}${renderSection('Development dependencies / Entwicklungsabhängigkeiten', development)}<section><h2>Manual asset attributions / Manuelle Quellenangaben</h2><ul>${manualAssets || '<li>None registered.</li>'}</ul></section></main><footer class="site-footer"><nav><a href="/">Home</a> <a href="/privacy.html">Datenschutz / Privacy</a></nav></footer></div></body></html>`;
const outputPath = join(rootDir, 'dist', 'credits.html');
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, html);
console.log(
  `Generated ${relative(rootDir, outputPath)} with ${production.length} production and ${development.length} development packages.`,
);
