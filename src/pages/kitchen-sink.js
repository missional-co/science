import '../scripts/main.js';

const root = document.documentElement;
const controls = [...document.querySelectorAll('input[name="kitchen-theme"]')];

const applyPageTheme = (theme) => {
  if (theme !== 'light' && theme !== 'dark') return;
  root.dataset.theme = theme;
  for (const control of controls) control.checked = control.value === theme;
};

applyPageTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
for (const control of controls) {
  control.addEventListener('change', () => {
    if (control.checked) applyPageTheme(control.value);
  });
}
