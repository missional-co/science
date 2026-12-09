const themeCookieName = 'science-lab-theme';

const isTheme = (value) => value === 'light' || value === 'dark';

export const readThemeCookie = () => {
  const entry = document.cookie
    .split('; ')
    .find((cookie) => cookie.startsWith(`${themeCookieName}=`));
  const value = entry ? decodeURIComponent(entry.slice(themeCookieName.length + 1)) : '';
  return isTheme(value) ? value : null;
};

export const saveThemeCookie = (theme) => {
  if (!isTheme(theme)) return;
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${themeCookieName}=${encodeURIComponent(theme)}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
};

export const applySavedTheme = () => {
  const theme = readThemeCookie();
  if (theme) document.documentElement.dataset.theme = theme;
  return theme;
};

export const initializeThemeToggle = (themeToggle = document.querySelector('#theme-toggle')) => {
  const savedTheme = applySavedTheme();
  if (!themeToggle) return;
  const updateThemeButton = (isDark) => {
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute(
      'aria-label',
      isDark ? 'Hellmodus / Light mode' : 'Dunkelmodus / Dark mode',
    );
    themeToggle.textContent = isDark ? '☀️' : '🌙';
  };
  updateThemeButton(savedTheme === 'dark');
  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.dataset.theme !== 'dark';
    const theme = isDark ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    saveThemeCookie(theme);
    updateThemeButton(isDark);
  });
};
