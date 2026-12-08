import { useEffect, useRef, useState } from 'react';
import Brand from './Brand.jsx';
import Icon from './Icon.jsx';

/**
 * Floating header. On the home page the link of the section in view is marked as current.
 * Below 960 px the links move into a panel opened by the menu button; it closes on a link, on Esc and on outside click.
 */
export default function SiteHeader({ t, prefix, otherLangHref, home }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('top');
  const [scrolled, setScrolled] = useState(false);
  const header = useRef(null);
  const ids = Object.keys(t.nav);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!home || !('IntersectionObserver' in window)) return undefined;
    const seen = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
      const best = ids.filter((id) => seen.get(id) > 0).at(-1);
      if (best) setActive(best);
    }, { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.01] });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [home]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    const onClick = (e) => { if (!header.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); };
  }, [open]);

  // Keep the reader on the same section when switching language.
  const switchLang = (e) => { if (home && window.location.hash) e.currentTarget.href = otherLangHref + window.location.hash; };

  return (
    <header ref={header} className={['site-top', scrolled && 'scrolled', open && 'menu-open'].filter(Boolean).join(' ')}>
      <div className="top-bar">
        <Brand href={`${prefix}/`} />
        <nav id="site-nav" className="top-nav" aria-label={t.menu}>
          {ids.map((id) => (
            <a key={id} href={id === 'top' ? `${prefix}/` : `${prefix}/#${id}`} aria-current={home && active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{t.nav[id]}</a>
          ))}
          <a className="btn small nav-cta" href={`${prefix}/#contact`} onClick={() => setOpen(false)}>{t.cta}</a>
        </nav>
        <div className="tools">
          <a className="lang" href={otherLangHref} hrefLang={t.otherLang} lang={t.otherLang} aria-label={t.switchLang} onClick={switchLang}>{t.otherLang === 'fa' ? 'FA' : 'EN'}</a>
          <a className="btn small top-cta" href={`${prefix}/#contact`}>{t.cta}</a>
          <button type="button" className="icon-btn menu-btn" aria-expanded={open} aria-controls="site-nav" aria-label={open ? t.closeMenu : t.menu} onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}
