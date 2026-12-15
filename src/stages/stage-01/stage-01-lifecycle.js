import { localizedPair } from '../../scripts/localization.js';

export const createStageLifecycle = ({
  documentRef = document,
  windowRef = globalThis.window,
  onMount = () => {},
  onDispose = () => {},
} = {}) => {
  let mounted = false;
  let pageShowAttached = false;
  let pagehideHandler;
  let pageshowHandler;

  const dispose = ({ preservePageShow = false } = {}) => {
    if (!mounted) return;
    windowRef.removeEventListener('pagehide', pagehideHandler);
    if (!preservePageShow) {
      windowRef.removeEventListener('pageshow', pageshowHandler);
      pageShowAttached = false;
    }
    onDispose();
    mounted = false;
  };

  const mount = () => {
    if (mounted) return;
    const statusElement = documentRef.querySelector('#stage-status');
    if (!statusElement) return;

    statusElement.textContent = localizedPair('Bereit / Ready');
    if (!pagehideHandler) pagehideHandler = () => dispose({ preservePageShow: true });
    if (!pageshowHandler) {
      pageshowHandler = (event) => {
        if (event.persisted) mount();
      };
    }
    windowRef.addEventListener('pagehide', pagehideHandler);
    if (!pageShowAttached) {
      windowRef.addEventListener('pageshow', pageshowHandler);
      pageShowAttached = true;
    }
    onMount();
    mounted = true;
  };

  return Object.freeze({
    mount,
    dispose,
    isMounted: () => mounted,
  });
};
