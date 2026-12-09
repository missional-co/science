import navigationItems from '../../navigation.json';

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
  link.textContent = item.label;
  if (item.href === currentPath) link.setAttribute('aria-current', 'page');
  link.addEventListener('click', closeNavigation);
  return link;
};

export const mountNavigation = () => {
  const documentRef = globalThis.document;
  const header = documentRef?.querySelector('.site-header');
  if (!header || header.dataset.navigationMounted === 'true') return;
  header.dataset.navigationMounted = 'true';

  const toggle = documentRef.createElement('button');
  toggle.className = 'site-header__navigation-toggle';
  toggle.type = 'button';
  toggle.setAttribute('aria-label', 'Menü öffnen / Open menu');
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
  backdrop.setAttribute('aria-label', 'Menü schließen / Close menu');

  const panel = documentRef.createElement('aside');
  panel.className = 'site-navigation__panel';
  panel.setAttribute('aria-label', 'Navigation / Navigation');

  const close = documentRef.createElement('button');
  close.className = 'site-navigation__close';
  close.type = 'button';
  close.setAttribute('aria-label', 'Menü schließen / Close menu');
  close.append(createIcon(documentRef, 'fa-xmark'));

  const list = documentRef.createElement('ul');
  list.className = 'site-navigation__list';
  const currentPath = getCurrentPath();
  const closeNavigation = () => setOpen(false);
  for (const item of navigationItems) {
    const listItem = documentRef.createElement('li');
    if (item.items?.length) {
      const details = documentRef.createElement('details');
      details.className = 'site-navigation__dropdown';
      const summary = documentRef.createElement('summary');
      summary.className = 'site-navigation__summary';
      summary.textContent = item.label;
      summary.append(createIcon(documentRef, 'fa-chevron-down'));
      const submenu = documentRef.createElement('ul');
      submenu.className = 'site-navigation__submenu';
      for (const child of item.items) {
        const childItem = documentRef.createElement('li');
        childItem.append(createNavigationLink(documentRef, child, currentPath, closeNavigation));
        submenu.append(childItem);
      }
      details.append(summary, submenu);
      listItem.append(details);
    } else {
      listItem.append(createNavigationLink(documentRef, item, currentPath, closeNavigation));
    }
    list.append(listItem);
  }

  const setOpen = (isOpen) => {
    overlay.classList.toggle('site-navigation--open', isOpen);
    overlay.setAttribute('aria-hidden', String(!isOpen));
    toggle.setAttribute('aria-expanded', String(isOpen));
    documentRef.body.classList.toggle('site-shell--navigation-open', isOpen);
    if (isOpen) close.focus();
    else toggle.focus();
  };

  toggle.addEventListener('click', () => setOpen(true));
  close.addEventListener('click', () => setOpen(false));
  backdrop.addEventListener('click', () => setOpen(false));
  documentRef.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && overlay.classList.contains('site-navigation--open'))
      setOpen(false);
  });

  panel.append(close, list);
  overlay.append(backdrop, panel);
  documentRef.body.append(overlay);
};

mountNavigation();
