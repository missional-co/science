import '../styles/main.scss';

const themeToggle = document.querySelector('#theme-toggle');

const updateThemeButton = (isDark) => {
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute(
    'aria-label',
    isDark ? 'Hellmodus / Light mode' : 'Dunkelmodus / Dark mode',
  );
  themeToggle.textContent = isDark ? '☀️' : '🌙';
};

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    updateThemeButton(isDark);
  });
}
