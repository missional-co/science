export const optionalServices = Object.freeze([]);

const storageKey = 'science-lab-consent-v1';

const getAvailableStorage = () => {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
};

const createButton = (documentRef, label, onClick) => {
  const button = documentRef.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', onClick);
  return button;
};

export const createConsentManager = ({
  services = optionalServices,
  documentRef = globalThis.document,
  storage = getAvailableStorage(),
} = {}) => {
  let dialog;
  let consent = null;

  const requiresConsent = () => services.length > 0;

  const getConsent = () => {
    if (consent) return { ...consent };
    if (!storage) return null;
    try {
      const saved = JSON.parse(storage.getItem(storageKey));
      if (!saved || typeof saved !== 'object') return null;
      consent = Object.fromEntries(
        services.map((service) => [service.id, saved[service.id] === true]),
      );
      return { ...consent };
    } catch {
      return null;
    }
  };

  const applyConsent = (nextConsent) => {
    for (const service of services) {
      if (nextConsent[service.id]) service.load?.();
      else service.stop?.();
    }
  };

  const saveConsent = (nextConsent) => {
    consent = Object.fromEntries(
      services.map((service) => [service.id, nextConsent[service.id] === true]),
    );
    try {
      storage?.setItem(storageKey, JSON.stringify(consent));
    } catch {
      // Consent still applies for this page when storage is unavailable.
    }
    applyConsent(consent);
    dialog?.remove();
    dialog = undefined;
  };

  const renderPreferences = () => {
    if (!dialog) return;
    dialog.textContent = '';
    const heading = documentRef.createElement('h2');
    heading.textContent = 'Einstellungen / Preferences';
    dialog.append(heading);
    const form = documentRef.createElement('form');
    for (const service of services) {
      const label = documentRef.createElement('label');
      const input = documentRef.createElement('input');
      input.type = 'checkbox';
      input.name = service.id;
      input.checked = consent?.[service.id] === true;
      label.append(input, ` ${service.label}: ${service.description} (${service.provider})`);
      form.append(label);
    }
    form.append(
      createButton(documentRef, 'Speichern / Save', (event) => {
        event.preventDefault();
        const nextConsent = Object.fromEntries(
          [...form.elements]
            .filter((element) => element.name)
            .map((element) => [element.name, element.checked]),
        );
        saveConsent(nextConsent);
      }),
    );
    dialog.append(form);
  };

  const mount = () => {
    if (!requiresConsent() || !documentRef) return null;
    consent = getConsent();
    if (consent) {
      applyConsent(consent);
      return null;
    }
    dialog = documentRef.createElement('aside');
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-labelledby', 'consent-title');
    const heading = documentRef.createElement('h2');
    heading.id = 'consent-title';
    heading.textContent = 'Datenschutzoptionen / Privacy options';
    const copy = documentRef.createElement('p');
    copy.textContent = 'Optionale Dienste bleiben aus, bis du ausdrücklich zustimmst.';
    dialog.append(
      heading,
      copy,
      createButton(documentRef, 'Alle akzeptieren / Accept all', () =>
        saveConsent(Object.fromEntries(services.map((service) => [service.id, true]))),
      ),
      createButton(documentRef, 'Ablehnen / Reject all', () =>
        saveConsent(Object.fromEntries(services.map((service) => [service.id, false]))),
      ),
      createButton(documentRef, 'Einstellungen / Preferences', renderPreferences),
    );
    documentRef.body.append(dialog);
    return dialog;
  };

  return Object.freeze({
    getConsent,
    mount,
    requiresConsent,
    withdraw: () => saveConsent(Object.fromEntries(services.map((service) => [service.id, false]))),
  });
};
