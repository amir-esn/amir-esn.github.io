import { EMAIL, TELEGRAM } from '../content/site.js';
import { mailto } from '../lib/route.js';
import Gallery from '../components/Gallery.jsx';
import Icon from '../components/Icon.jsx';

const Block = ({ title, className = '', children }) => <section className={`block reveal ${className}`}><h2>{title}</h2>{children}</section>;

export default function ProjectPage({ p, t, lang, prefix }) {
  const isProduct = Boolean(p.home);
  const name = p.name[lang];
  return (
    <article className="detail project">
      <header className="detail-head wrap">
        <a className="back" href={`${prefix}/#${isProduct ? 'products' : 'projects'}`}><Icon name="arrow" size={16} className="flip back-icon" />{isProduct ? t.backProducts : t.backProjects}</a>
        <p className="product-label">{p.status[lang]}</p>
        <h1>{name}</h1>
        <p className="lead">{p.summary[lang]}</p>
        <div className="actions">
          {p.demo && <a className="btn" href={`${p.demo}?lang=${lang}`}><Icon name="play" size={16} />{t.live}</a>}
          <a className={p.demo ? 'btn ghost' : 'btn'} href={mailto(EMAIL, `${t.similar}: ${name}`)}>{t.similar}</a>
          {p.github && <a className="btn ghost" href={p.github}><Icon name="repo" size={16} />{t.github}</a>}
        </div>
      </header>
      <div className="wrap">
        {p.images[0] && (
          <figure className="cover-frame reveal">
            <img src={p.images[0].src} alt={p.images[0].caption[lang]} fetchpriority="high" />
          </figure>
        )}
        {p.facts && <dl className="facts facts-row reveal">{p.facts.map(([n, label]) => <div key={label.en}><dd><bdi>{n}</bdi></dd><dt>{label[lang]}</dt></div>)}</dl>}
        <div className="split">
          <Block title={t.problem}><p>{p.problem[lang]}</p></Block>
          <Block title={t.solution}><p>{p.solution[lang]}</p></Block>
        </div>
        <Block title={t.features}><ul className="ticks columns">{p.features[lang].map((f) => <li key={f}><Icon name="check" size={16} />{f}</li>)}</ul></Block>
        {p.images.length > 1 && (
          <Block title={t.screenshots}>
            {p.imageNote && <p className="muted">{p.imageNote[lang]}</p>}
            <Gallery images={p.images.slice(1)} lang={lang} labels={t.lightbox} />
          </Block>
        )}
        <div className="split">
          <Block title={t.tech}><ul className="chips">{p.tech.map((x) => <li key={x}><bdi>{x}</bdi></li>)}</ul></Block>
          <Block title={t.architecture}><p>{p.architecture[lang]}</p></Block>
        </div>
        <Block title={t.value}><p>{p.value[lang]}</p></Block>
        <div className="cta-card demo-cta reveal">
          <div>
            <h2>{t.contact.title}</h2>
            <p>{t.contact.text}</p>
          </div>
          <div className="actions">
            <a className="btn" href={`${prefix}/#contact`}>{t.contact.start}</a>
            <a className="btn ghost" href={TELEGRAM.url}><Icon name="send" size={17} />{t.contact.telegram}</a>
          </div>
        </div>
      </div>
    </article>
  );
}
