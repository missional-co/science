import navigationItems from '../../navigation.json';
import { localizedPair } from './localization.js';

const getCurrentPath = () => `${window.location.pathname.replace(/\/$/, '') || '/'}`;

const createIcon = (documentRef, iconClass) => {
  const icon = documentRef.createElement('i');
  icon.className = `fa-solid ${iconClass}`;
  icon.setAttribute('aria-hidden', 'true');
  return icon;
};

const createNavigationLink = (documentRef, item, currentPath, closeNavigation) => {
  const link = documentRef.createElement('a');
  link.className = 'site-navigation__link';
  link.href = item.href;
  link.textContent = localizedPair(item.label);
  if (item.href === currentPath) link.setAttribute('aria-current', 'page');
  link.addEventListener('click', closeNavigation);
  return link;
};

const containsCurrentPath = (item, currentPath) =>
  item.href === currentPath || item.items?.some((child) => containsCurrentPath(child, currentPath));

const createNavigationItem = (documentRef, item, currentPath, closeNavigation) => {
  const listItem = documentRef.createElement('li');
  if (!item.items?.length) {
    listItem.append(createNavigationLink(documentRef, item, currentPath, closeNavigation));
    return listItem;
  }

  const details = documentRef.createElement('details');
  details.className = 'site-navigation__dropdown';
  const isCurrentSection = containsCurrentPath(item, currentPath);
  details.open = isCurrentSection;
  const summary = documentRef.createElement('summary');
  summary.className = 'site-navigation__summary';
  summary.setAttribute('aria-expanded', String(isCurrentSection));
  summary.textContent = localizedPair(item.label);
  summary.append(createIcon(documentRef, 'fa-chevron-down'));
  details.addEventListener('toggle', () => {
    summary.setAttribute('aria-expanded', String(details.open));
  });
  const submenu = documentRef.createElement('ul');
  submenu.className = 'site-navigation__submenu';
  for (const child of item.items) {
    submenu.append(createNavigationItem(documentRef, child, currentPath, closeNavigation));
  }
  details.append(summary, submenu);
  listItem.append(details);
  return listItem;
};

export const mountNavigation = () => {
  const documentRef = globalThis.document;
  const header = documentRef?.querySelector('.site-header');
  if (!header || header.dataset.navigationMounted === 'true') return;
  header.dataset.navigationMounted = 'true';

  const toggle = documentRef.createElement('button');
  toggle.className = 'site-header__navigation-toggle';
  toggle.type = 'button';
  toggle.setAttribute('aria-label', localizedPair('Menü öffnen / Open menu'));
  toggle.setAttribute('aria-controls', 'site-navigation');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.append(createIcon(documentRef, 'fa-bars'));
  header.append(toggle);

  const overlay = documentRef.createElement('div');
  overlay.className = 'site-navigation';
  overlay.id = 'site-navigation';
  overlay.setAttribute('aria-hidden', 'true');

  const backdrop = documentRef.createElement('button');
  backdrop.className = 'site-navigation__backdrop';
  backdrop.type = 'button';
  backdrop.setAttribute('aria-label', localizedPair('Menü schließen / Close menu'));

  const panel = documentRef.createElement('aside');
  panel.className = 'site-navigation__panel';
  panel.setAttribute('aria-label', localizedPair('Navigation / Navigation'));

  const close = documentRef.createElement('button');
  close.className = 'site-navigation__close';
  close.type = 'button';
  close.setAttribute('aria-label', localizedPair('Menü schließen / Close menu'));
  close.append(createIcon(documentRef, 'fa-xmark'));

  const siteShell = documentRef.querySelector('.site-shell');
  let previousFocusedElement = null;
  let previousShellAriaHidden = null;

  const getFocusableElements = () =>
    [
      ...panel.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), summary, [tabindex]',
      ),
    ].filter(
      (element) =>
        element.getAttribute('tabindex') !== '-1' &&
        !element.closest('details:not([open]) .site-navigation__submenu'),
    );

  const setOpen = (isOpen) => {
    overlay.classList.toggle('site-navigation--open', isOpen);
    overlay.setAttribute('aria-hidden', String(!isOpen));
    toggle.setAttribute('aria-expanded', String(isOpen));
    documentRef.body.classList.toggle('site-shell--navigation-open', isOpen);
    if (siteShell) {
      if (isOpen) {
        previousShellAriaHidden = siteShell.getAttribute('aria-hidden');
        siteShell.setAttribute('aria-hidden', 'true');
        siteShell.setAttribute('inert', '');
        siteShell.inert = true;
      } else {
        siteShell.inert = false;
        siteShell.removeAttribute('inert');
        if (previousShellAriaHidden === null) siteShell.removeAttribute('aria-hidden');
        else siteShell.setAttribute('aria-hidden', previousShellAriaHidden);
      }
    }
    if (isOpen) close.focus();
    else {
      const returnTarget = previousFocusedElement?.isConnected ? previousFocusedElement : toggle;
      previousFocusedElement = null;
      returnTarget.focus();
    }
  };

  const list = documentRef.createElement('ul');
  list.className = 'site-navigation__list';
  const currentPath = getCurrentPath();
  const closeNavigation = () => setOpen(false);
  for (const item of navigationItems) {
    list.append(createNavigationItem(documentRef, item, currentPath, closeNavigation));
  }
  const topLevelAccordions = [...list.children]
    .map((item) => item.querySelector(':scope > .site-navigation__dropdown'))
    .filter(Boolean);
  for (const accordion of topLevelAccordions) {
    accordion.addEventListener('toggle', () => {
      if (!accordion.open) return;
      for (const otherAccordion of topLevelAccordions) {
        if (otherAccordion !== accordion) otherAccordion.open = false;
      }
    });
  }
  const preferences = header.querySelector('.site-preferences');

  toggle.addEventListener('click', () => {
    previousFocusedElement = documentRef.activeElement;
    setOpen(true);
  });
  close.addEventListener('click', () => setOpen(false));
  backdrop.addEventListener('click', () => setOpen(false));
  documentRef.addEventListener('keydown', (event) => {
    if (!overlay.classList.contains('site-navigation--open')) return;
    if (event.key === 'Escape') {
      setOpen(false);
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = getFocusableElements();
    if (!focusable.length) {
      event.preventDefault();
      close.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const activeElement = documentRef.activeElement;
    if (!panel.contains(activeElement)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    } else if (event.shiftKey && activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  if (preferences) {
    const footer = documentRef.createElement('footer');
    footer.className = 'site-navigation__footer';
    footer.append(preferences);
    panel.append(close, list, footer);
  } else panel.append(close, list);
  overlay.append(backdrop, panel);
  documentRef.body.append(overlay);
};

mountNavigation();
