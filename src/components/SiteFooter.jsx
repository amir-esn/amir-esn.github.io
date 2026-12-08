import { EMAIL, GITHUB, TELEGRAM, PONISHA } from '../content/site.js';
import Brand from './Brand.jsx';
import Icon from './Icon.jsx';

export default function SiteFooter({ t, prefix }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Brand href={`${prefix}/`} />
          <p className="muted">{t.footer.tagline}</p>
        </div>
        <nav className="footer-nav" aria-label={t.menu}>
          {Object.entries(t.nav).map(([id, label]) => <a key={id} href={id === 'top' ? `${prefix}/` : `${prefix}/#${id}`}>{label}</a>)}
        </nav>
        <div className="footer-social">
          <a className="social" href={GITHUB} aria-label="GitHub"><Icon name="repo" /><span>GitHub</span></a>
          <a className="social" href={TELEGRAM.url} aria-label="Telegram"><Icon name="send" /><span>Telegram</span></a>
          <a className="social" href={`mailto:${EMAIL}`} aria-label="Email"><Icon name="mail" /><span>Email</span></a>
          {PONISHA && <a className="social" href={PONISHA} aria-label="Ponisha"><Icon name="briefcase" /><span>Ponisha</span></a>}
        </div>
      </div>
      <p className="wordmark" aria-hidden="true" lang="en" dir="ltr">ESNAASHARAN</p>
      <div className="footer-base">
        <span>© {new Date().getFullYear()} {t.name}. {t.footer.rights}</span>
        <a href="#page-top">{t.footer.top}</a>
      </div>
    </footer>
  );
}
