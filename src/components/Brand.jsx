import { PHOTO } from '../content/site.js';

export const BRAND = { name: 'Amirhosein Esnaasharan', role: 'Software Developer' };

/** Profile photo and English name. Kept in English on Persian pages so the brand stays the same everywhere. */
export default function Brand({ href, children }) {
  return (
    <a className="brand" href={href} aria-label={`${BRAND.name}, home`}>
      <img className="brand-avatar" src={PHOTO} alt="" width="36" height="36" />
      <span className="brand-text" lang="en" dir="ltr">
        <span className="brand-name">{BRAND.name}</span>
        <span className="brand-role">{children ?? BRAND.role}</span>
      </span>
    </a>
  );
}
