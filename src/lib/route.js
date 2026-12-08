/** Maps a URL path to { lang, slug, found }. Pages are /, /projects/:slug/ and the same under /fa. */
export function parsePath(pathname) {
  const parts = pathname.replace(/index\.html$/, '').split('/').filter(Boolean);
  const lang = parts[0] === 'fa' ? 'fa' : 'en';
  if (lang === 'fa') parts.shift();
  if (parts.length === 0) return { lang, slug: null, found: true };
  if (parts.length === 2 && parts[0] === 'projects') return { lang, slug: parts[1], found: true };
  return { lang, slug: null, found: false };
}

export const langPrefix = (lang) => (lang === 'fa' ? '/fa' : '');

export const mailto = (to, subject, body = '') =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export function applyDocumentLang(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
}
