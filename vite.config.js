import { readFileSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { defineConfig } from 'vite';

const localeDirectory = resolve(import.meta.dirname, 'src/locales');
const readLocale = (name) => JSON.parse(readFileSync(resolve(localeDirectory, name), 'utf8'));
const common = readLocale('common.json');

const escaped = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const preferenceControls = () => `
  <form class="site-preferences" aria-label="${escaped(common.en.preferences.label)} / ${escaped(common.de.preferences.label)}">
    <fieldset class="site-preferences__group">
      <legend><i class="fa-solid fa-globe" aria-hidden="true"></i><span lang="en">${escaped(common.en.preferences.language)}</span><span lang="de">${escaped(common.de.preferences.language)}</span></legend>
      <label class="site-preferences__option" title="${escaped(common.en.preferences.english)}">
        <input type="radio" name="language" value="en" />
        <span class="site-preferences__option-label">EN</span>
      </label>
      <label class="site-preferences__option" title="${escaped(common.de.preferences.german)}">
        <input type="radio" name="language" value="de" />
        <span class="site-preferences__option-label">DE</span>
      </label>
    </fieldset>
    <fieldset class="site-preferences__group">
      <legend><i class="fa-solid fa-circle-half-stroke" aria-hidden="true"></i><span lang="en">${escaped(common.en.preferences.theme)}</span><span lang="de">${escaped(common.de.preferences.theme)}</span></legend>
      <label class="site-preferences__option" title="${escaped(common.en.preferences.light)}">
        <input type="radio" name="theme" value="light" />
        <i class="fa-solid fa-sun" aria-hidden="true"></i><span class="site-preferences__option-label"><span lang="en">Light</span><span lang="de">Hell</span></span>
      </label>
      <label class="site-preferences__option" title="${escaped(common.en.preferences.dark)}">
        <input type="radio" name="theme" value="dark" />
        <i class="fa-solid fa-moon" aria-hidden="true"></i><span class="site-preferences__option-label"><span lang="en">Dark</span><span lang="de">Dunkel</span></span>
      </label>
    </fieldset>
  </form>`;

const cookieBanner = () => `
  <aside class="cookie-banner" id="cookie-banner" aria-labelledby="cookie-banner-title" data-open="true">
    <button class="cookie-banner__reopen" id="cookie-banner-reopen" type="button" aria-label="Cookie settings / Cookie-Einstellungen">
      <span aria-hidden="true">🍪</span><span lang="en">Cookie settings</span><span lang="de">Cookie-Einstellungen</span>
    </button>
    <div class="cookie-banner__panel">
      <h2 id="cookie-banner-title"><span lang="en">${escaped(common.en.consent.title)}</span><span lang="de">${escaped(common.de.consent.title)}</span></h2>
      <p><span lang="en">${escaped(common.en.consent.text)}</span><span lang="de">${escaped(common.de.consent.text)}</span></p>
      <p class="cookie-banner__details"><a href="/cookie.html"><span lang="en">${escaped(common.en.consent.details)}</span><span lang="de">${escaped(common.de.consent.details)}</span></a></p>
      <div class="cookie-banner__actions">
        <button id="cookie-banner-accept" type="button"><span lang="en">${escaped(common.en.consent.accept)}</span><span lang="de">${escaped(common.de.consent.accept)}</span></button>
        <button id="cookie-banner-delete" type="button"><span lang="en">${escaped(common.en.consent.delete)}</span><span lang="de">${escaped(common.de.consent.delete)}</span></button>
        <button class="cookie-banner__close" id="cookie-banner-close" type="button"><span lang="en">${escaped(common.en.consent.dismiss)}</span><span lang="de">${escaped(common.de.consent.dismiss)}</span></button>
      </div>
    </div>
  </aside>`;

const beforePaint = `<script>(function(){var read=function(name){var part=document.cookie.split('; ').find(function(cookie){return cookie.indexOf(name+'=')===0});return part?decodeURIComponent(part.slice(name.length+1)):null};var language=read('science-lab-language');var theme=read('science-lab-theme');var root=document.documentElement;if(language==='en'||language==='de'){root.dataset.language=language;root.lang=language}if(theme==='light'||theme==='dark')root.dataset.theme=theme}())</script>`;

const localizedShell = () => ({
  name: 'localized-shell',
  transformIndexHtml(html, context) {
    const pageName = basename(context.filename, '.html');
    const pageLocale = readLocale(`${pageName}.json`);
    return html
      .replace(/<title>.*?<\/title>/, `<title>${escaped(pageLocale.de.title)}</title>`)
      .replace(
        /<meta name="description" content=".*?" \/>/,
        `<meta name="description" content="${escaped(pageLocale.de.description)}" />`,
      )
      .replace('</head>', `${beforePaint}</head>`)
      .replace('</header>', `${preferenceControls()}</header>`)
      .replace('</body>', `${cookieBanner()}</body>`);
  },
});

export default defineConfig({
  plugins: [localizedShell()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        credits: resolve(import.meta.dirname, 'credits.html'),
        cookie: resolve(import.meta.dirname, 'cookie.html'),
        legalNotice: resolve(import.meta.dirname, 'legal-notice.html'),
        privacy: resolve(import.meta.dirname, 'privacy.html'),
        kitchenSink: resolve(import.meta.dirname, 'kitchen-sink.html'),
        stage01: resolve(import.meta.dirname, 'stage-01.html'),
        gravity02: resolve(import.meta.dirname, 'gravity-02.html'),
        stage02: resolve(import.meta.dirname, 'stage-02.html'),
        stage03: resolve(import.meta.dirname, 'stage-03.html'),
        momentum02: resolve(import.meta.dirname, 'momentum-02.html'),
        momentum03: resolve(import.meta.dirname, 'momentum-03.html'),
        stage04: resolve(import.meta.dirname, 'stage-04.html'),
        ohmsLaw02: resolve(import.meta.dirname, 'ohms-law-02.html'),
        ohmsLaw03: resolve(import.meta.dirname, 'ohms-law-03.html'),
        stage05: resolve(import.meta.dirname, 'stage-05.html'),
        electricPower02: resolve(import.meta.dirname, 'electric-power-02.html'),
        electricPower03: resolve(import.meta.dirname, 'electric-power-03.html'),
        density01: resolve(import.meta.dirname, 'density-01.html'),
        density02: resolve(import.meta.dirname, 'density-02.html'),
        density03: resolve(import.meta.dirname, 'density-03.html'),
        friction01: resolve(import.meta.dirname, 'friction-01.html'),
        friction02: resolve(import.meta.dirname, 'friction-02.html'),
        friction03: resolve(import.meta.dirname, 'friction-03.html'),
        friction04: resolve(import.meta.dirname, 'friction-04.html'),
        friction05: resolve(import.meta.dirname, 'friction-05.html'),
      },
    },
  },
});
