const getLanguage = () =>
  globalThis.document?.documentElement?.dataset?.language === 'en' ||
  globalThis.document?.documentElement?.lang === 'en'
    ? 'en'
    : 'de';

export const localizedText = (german, english) => (getLanguage() === 'en' ? english : german);

// Existing content uses “German / English” pairs. Resolve those pairs at the point where
// dynamic stage text is written, using the existing language preference.
export const localizedPair = (value) => {
  if (typeof value !== 'string') return value;
  const separator = value.indexOf(' / ');
  return separator === -1
    ? value
    : localizedText(value.slice(0, separator), value.slice(separator + 3));
};
