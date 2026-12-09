import '../styles/main.scss';

const themeToggle = document.querySelector('#theme-toggle');

const updateThemeButton = (isDark) => {
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.textContent = isDark ? '☀️ Hellmodus / Light mode' : '🌙 Dunkelmodus / Dark mode';
};

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    updateThemeButton(isDark);
  });
}
