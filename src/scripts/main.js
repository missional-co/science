import '../styles/main.scss';
import { initializePreferences } from './theme.js';
import './navigation.js';
export { localizedPair, localizedText } from './localization.js';

initializePreferences();

const footerIcon = (className) => {
  const icon = document.createElement('i');
  icon.className = `fa-solid ${className}`;
  icon.setAttribute('aria-hidden', 'true');
  return icon;
};

const localizedFooterLabel = (german, english) => {
  const fragment = document.createDocumentFragment();
  const de = document.createElement('span');
  de.lang = 'de';
  de.textContent = german;
  const en = document.createElement('span');
  en.lang = 'en';
  en.textContent = english;
  fragment.append(de, en);
  return fragment;
};

const footerLink = ({ href, icon, german, english, external = false }) => {
  const link = document.createElement('a');
  link.href = href;
  if (external) {
    link.target = '_blank';
    link.rel = 'noreferrer';
  }
  link.append(footerIcon(icon), localizedFooterLabel(german, english));
  return link;
};

const initializeFooter = () => {
  const shell = document.querySelector('.site-shell');
  if (!shell || shell.querySelector('.site-footer')?.dataset.mounted === 'true') return;

  const footer = shell.querySelector('.site-footer') ?? document.createElement('footer');
  footer.className = 'site-footer';
  footer.dataset.mounted = 'true';

  const nav = footer.querySelector('nav') ?? document.createElement('nav');
  nav.setAttribute('aria-label', 'Rechtliches / Legal information');
  nav.replaceChildren(
    footerLink({
      href: '/privacy.html',
      icon: 'fa-user-shield',
      german: 'Datenschutz',
      english: 'Privacy',
    }),
    footerLink({
      href: '/cookie.html',
      icon: 'fa-cookie-bite',
      german: 'Cookies',
      english: 'Cookies',
    }),
    footerLink({
      href: '/legal-notice.html',
      icon: 'fa-scale-balanced',
      german: 'Impressum',
      english: 'Legal notice',
    }),
    footerLink({
      href: '/credits.html',
      icon: 'fa-file-lines',
      german: 'Quellen',
      english: 'Credits',
    }),
    footerLink({
      href: 'https://creativecommons.org/licenses/by/4.0/',
      icon: 'fa-scale-balanced',
      german: 'CC BY 4.0',
      english: 'CC BY 4.0',
      external: true,
    }),
    footerLink({
      href: 'https://github.com/missional-co/science',
      icon: 'fa-code-branch',
      german: 'Quellcode',
      english: 'Repository',
      external: true,
    }),
  );

  const meta = document.createElement('div');
  meta.className = 'site-footer__meta';
  const copyright = document.createElement('span');
  copyright.className = 'site-footer__copyright';
  copyright.append(footerIcon('fa-copyright'));
  copyright.append(
    localizedFooterLabel(
      `Missional · Science Lab ${new Date().getFullYear()}`,
      `Missional · Science Lab ${new Date().getFullYear()}`,
    ),
  );
  meta.append(
    copyright,
    footerLink({
      href: '/credits.html',
      icon: 'fa-scale-balanced',
      german: 'Lizenzdetails',
      english: 'Licence details',
    }),
  );

  footer.replaceChildren(nav, meta);
  if (!footer.parentElement) shell.append(footer);
};

initializeFooter();
