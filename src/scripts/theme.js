const cookieNames = Object.freeze({
  consent: 'science-lab-cookie-consent',
  language: 'science-lab-language',
  theme: 'science-lab-theme',
});

const isLanguage = (value) => value === 'de' || value === 'en';
const isTheme = (value) => value === 'light' || value === 'dark';

const readCookie = (name) => {
  const entry = document.cookie.split('; ').find((cookie) => cookie.startsWith(`${name}=`));
  return entry ? decodeURIComponent(entry.slice(name.length + 1)) : null;
};

const writeCookie = (name, value, maxAge = 31536000) => {
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
};

const deleteCookie = (name) => {
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${secure}`;
};

export const readThemeCookie = () => {
  const value = readCookie(cookieNames.theme);
  return isTheme(value) ? value : null;
};

export const readLanguageCookie = () => {
  const value = readCookie(cookieNames.language);
  return isLanguage(value) ? value : null;
};

export const readConsentCookie = () =>
  readCookie(cookieNames.consent) === 'accepted' ? 'accepted' : null;

export const saveThemeCookie = (theme) => {
  if (isTheme(theme)) writeCookie(cookieNames.theme, theme);
};

export const saveLanguageCookie = (language) => {
  if (isLanguage(language)) writeCookie(cookieNames.language, language);
};

export const applySavedTheme = () => {
  const theme = readThemeCookie();
  if (theme) document.documentElement.dataset.theme = theme;
  return theme;
};

const applyLanguage = (language) => {
  document.documentElement.dataset.language = language;
  document.documentElement.lang = language;
  document.querySelectorAll('[lang]').forEach((element) => {
    if (element === document.documentElement) return;
    element.hidden = element.getAttribute('lang') !== language;
  });
};

const currentTheme = () => readThemeCookie() ?? document.documentElement.dataset.theme ?? 'light';
const currentLanguage = () => readLanguageCookie() ?? document.documentElement.lang ?? 'de';

const selectRadio = (name, value) => {
  const input = document.querySelector(`.site-preferences input[name="${name}"][value="${value}"]`);
  if (input) input.checked = true;
};

export const clearPreferenceCookies = () => {
  Object.values(cookieNames).forEach(deleteCookie);
  document.documentElement.removeAttribute('data-theme');
  applyLanguage('de');
  selectRadio('language', 'de');
  selectRadio('theme', 'light');
};

const initializeCookieBanner = () => {
  const banner = document.querySelector('#cookie-banner');
  if (!banner || banner.dataset.bound === 'true') return;
  banner.dataset.bound = 'true';
  const open = () => {
    banner.dataset.open = 'true';
    banner.querySelector('#cookie-banner-close')?.focus();
  };
  const close = () => {
    banner.dataset.open = 'false';
  };
  banner.dataset.open = readConsentCookie() === 'accepted' ? 'false' : 'true';

  banner.querySelector('#cookie-banner-accept')?.addEventListener('click', () => {
    writeCookie(cookieNames.consent, 'accepted');
    close();
  });
  banner.querySelector('#cookie-banner-close')?.addEventListener('click', close);
  banner.querySelector('#cookie-banner-reopen')?.addEventListener('click', open);
  banner.querySelector('#cookie-banner-delete')?.addEventListener('click', () => {
    clearPreferenceCookies();
    open();
  });
};

export const initializePreferences = () => {
  const language = isLanguage(currentLanguage()) ? currentLanguage() : 'de';
  const theme = isTheme(currentTheme()) ? currentTheme() : 'light';
  applyLanguage(language);
  document.documentElement.dataset.theme = theme;
  selectRadio('language', language);
  selectRadio('theme', theme);
  document.querySelectorAll('.site-preferences input[name="language"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked || !isLanguage(input.value)) return;
      applyLanguage(input.value);
      saveLanguageCookie(input.value);
    });
  });
  document.querySelectorAll('.site-preferences input[name="theme"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked || !isTheme(input.value)) return;
      document.documentElement.dataset.theme = input.value;
      saveThemeCookie(input.value);
    });
  });
  initializeCookieBanner();
};

// Kept for lesson modules created before the navbar controls.
export const initializeThemeToggle = initializePreferences;
