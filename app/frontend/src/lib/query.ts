/** Read a value from the page address (?name=value). */
export const getQueryParam = (name: string): string => {
  if (typeof window === 'undefined') return '';
  const search = window.location.search || (window.location.hash.includes('?') ? window.location.hash.slice(window.location.hash.indexOf('?')) : '');
  return new URLSearchParams(search).get(name) ?? '';
};
