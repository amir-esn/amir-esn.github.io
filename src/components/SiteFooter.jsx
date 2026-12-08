import { EMAIL, GITHUB, TELEGRAM } from '../content/site.js';

export default function SiteFooter({ t }) {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} {t.name}</span>
      <a href={`mailto:${EMAIL}`}><bdi>{EMAIL}</bdi></a>
      <a href={TELEGRAM.url}>Telegram</a>
      <a href={GITHUB}>GitHub</a>
    </footer>
  );
}
