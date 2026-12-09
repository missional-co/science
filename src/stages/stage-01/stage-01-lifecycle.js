export const createStageLifecycle = ({
  documentRef = document,
  windowRef = globalThis.window,
} = {}) => {
  let mounted = false;
  let pagehideHandler;
  let pageshowHandler;

  const dispose = () => {
    if (!mounted) return;
    windowRef.removeEventListener('pagehide', pagehideHandler);
    windowRef.removeEventListener('pageshow', pageshowHandler);
    mounted = false;
  };

  const mount = () => {
    if (mounted) return;
    const statusElement = documentRef.querySelector('#stage-status');
    if (!statusElement) return;

    statusElement.textContent = 'Bereit / Ready';
    pagehideHandler = () => dispose();
    pageshowHandler = (event) => {
      if (event.persisted) mount();
    };
    windowRef.addEventListener('pagehide', pagehideHandler);
    windowRef.addEventListener('pageshow', pageshowHandler);
    mounted = true;
  };

  return Object.freeze({
    mount,
    dispose,
    isMounted: () => mounted,
  });
};
