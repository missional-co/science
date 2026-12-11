import './main.js';
import { readConsentCookie, readLanguageCookie, readThemeCookie } from './theme.js';

const labels = {
  theme: {
    dark: { de: 'Dunkel', en: 'Dark' },
    light: { de: 'Hell', en: 'Light' },
    unset: { de: 'Nicht gespeichert', en: 'Not saved' },
  },
  language: {
    de: { de: 'Deutsch', en: 'German' },
    en: { de: 'Englisch', en: 'English' },
    unset: { de: 'Nicht gespeichert', en: 'Not saved' },
  },
  consent: {
    accepted: { de: 'Gespeichert', en: 'Saved' },
    unset: { de: 'Nicht gespeichert', en: 'Not saved' },
  },
};

const values = {
  theme: readThemeCookie(),
  language: readLanguageCookie(),
  consent: readConsentCookie(),
};

for (const status of document.querySelectorAll('[data-cookie-status]')) {
  const type = status.dataset.cookieStatus;
  const text = labels[type]?.[values[type] ?? 'unset'];
  if (!text) continue;

  const german = document.createElement('span');
  german.lang = 'de';
  german.textContent = text.de;
  const english = document.createElement('span');
  english.lang = 'en';
  english.textContent = text.en;
  status.replaceChildren(german, english);
}
