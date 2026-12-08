import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle.jsx';
import Brand from './Brand.jsx';

export default function SiteHeader({ t, prefix, otherLangHref }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={['site-header', 'has-menu', scrolled && 'scrolled', open && 'menu-open'].filter(Boolean).join(' ')}>
      <div className="bar">
        <Brand href={`${prefix}/`} />
        <button type="button" className="icon-btn menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>{t.menu}</button>
        <nav id="site-nav" className={open ? 'open' : ''} aria-label={t.menu}>
          {Object.entries(t.nav).map(([id, label]) => <a key={id} href={`${prefix}/#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <div className="tools">
          <a className="lang" href={otherLangHref} hrefLang={t.otherLang} lang={t.otherLang}>{t.other}</a>
          <ThemeToggle label={t.theme} />
          <a className="btn small" href={`${prefix}/#hire`}>{t.hireCta}</a>
        </div>
      </div>
    </header>
  );
}
