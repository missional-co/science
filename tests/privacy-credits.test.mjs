import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createConsentManager, optionalServices } from '../src/privacy/consent.js';

const homeHtml = readFileSync('index.html', 'utf8');
const stageHtml = readFileSync('stage-01.html', 'utf8');
const privacyHtml = readFileSync('privacy.html', 'utf8');
const legalHtml = readFileSync('legal-notice.html', 'utf8');
const creditsSource = readFileSync('credits.html', 'utf8');
const themeSource = readFileSync('src/scripts/theme.js', 'utf8');
const cookieDocumentation = readFileSync('cookie.md', 'utf8');

assert.deepEqual(optionalServices, []);
const manager = createConsentManager({ services: optionalServices });
assert.equal(manager.requiresConsent(), false);
assert.equal(manager.mount(), null);
assert.equal(manager.getConsent(), null);
assert.doesNotMatch(homeHtml, /analytics|tracking script|googletagmanager|facebook/i);
assert.doesNotMatch(stageHtml, /analytics|tracking script|googletagmanager|facebook/i);
assert.match(homeHtml, /privacy\.html/);
assert.match(homeHtml, /legal-notice\.html/);
assert.match(privacyHtml, /Deutsch/);
assert.match(privacyHtml, /English/);
assert.match(legalHtml, /OWNER_NAME/);
assert.match(creditsSource, /<title>Credits \| Science Lab<\/title>/);
assert.match(creditsSource, /Missional/);
assert.match(creditsSource, /GitHub/);
assert.match(creditsSource, /Netlify/);
assert.match(themeSource, /science-lab-theme/);
assert.match(themeSource, /Path=\//);
assert.match(themeSource, /SameSite=Lax/);
assert.match(cookieDocumentation, /science-lab-theme/);

execFileSync(process.execPath, ['scripts/generate-credits.mjs'], { stdio: 'inherit' });
const creditsHtml = readFileSync('dist/credits.html', 'utf8');
assert.match(creditsHtml, /Matter\.js/);
assert.match(creditsHtml, /fontawesome|Font Awesome/i);
assert.match(creditsHtml, /MIT/);
assert.match(creditsHtml, /Development dependencies/);
assert.match(creditsHtml, /@commitlint\/cli/);
assert.match(creditsHtml, /manual asset attributions/i);
assert.match(creditsHtml, /Missional/);
assert.match(creditsHtml, /GitHub/);
assert.match(creditsHtml, /Netlify/);
assert.match(creditsHtml, /missional\.eu/);
assert.match(creditsHtml, /United Kingdom/);

console.log('Privacy and credits acceptance checks passed.');
