import assert from 'node:assert/strict';
import test from 'node:test';

const listeners = new Map();
const button = (id) => ({
  addEventListener(type, listener) {
    listeners.set(`${id}:${type}`, listener);
  },
  focus() {},
});

test('Delete all cookies clears stored preferences and restores defaults', async () => {
  const writes = [];
  const buttons = {
    '#cookie-banner-accept': button('accept'),
    '#cookie-banner-close': button('close'),
    '#cookie-banner-reopen': button('reopen'),
    '#cookie-banner-delete': button('delete'),
  };
  const banner = {
    dataset: {},
    querySelector(selector) {
      return buttons[selector] ?? null;
    },
  };
  const root = {
    dataset: { theme: 'dark' },
    lang: 'en',
    removeAttribute(name) {
      delete this.dataset[name.replace('data-', '')];
    },
  };
  const document = {
    documentElement: root,
    querySelector(selector) {
      return selector === '#cookie-banner' ? banner : null;
    },
    querySelectorAll() {
      return [];
    },
  };
  Object.defineProperty(document, 'cookie', {
    get: () => '',
    set: (value) => writes.push(value),
  });

  const previousDocument = globalThis.document;
  const previousWindow = globalThis.window;
  globalThis.document = document;
  globalThis.window = { location: { protocol: 'https:' } };

  try {
    const { initializePreferences } = await import('../src/scripts/theme.js');
    initializePreferences();
    listeners.get('delete:click')();

    assert.equal(writes.length, 3);
    assert.ok(writes.every((value) => value.includes('Max-Age=0')));
    assert.equal(root.dataset.theme, undefined);
    assert.equal(root.dataset.language, 'de');
    assert.equal(root.lang, 'de');
    assert.equal(banner.dataset.open, 'true');
  } finally {
    globalThis.document = previousDocument;
    globalThis.window = previousWindow;
  }
});
