import { EMAIL, TELEGRAM } from '../content/site.js';
import { mailto } from '../lib/route.js';
import Gallery from '../components/Gallery.jsx';
import Icon from '../components/Icon.jsx';

const Part = ({ id, title, className = '', children }) => (
  <section id={id} className={`product-part reveal ${className}`} aria-labelledby={`${id}-h`}><h2 id={`${id}-h`}>{title}</h2>{children}</section>
);
const Cards = ({ items }) => <ul className="info-cards">{items.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul>;
const Paragraphs = ({ items }) => items.map((x) => <p key={x}>{x}</p>);

export default function ProductPage({ p, t, lang, prefix }) {
  const s = t.productSections;
  const c = t.productCta;
  const name = p.name[lang];
  const ask = (label) => mailto(EMAIL, `${label}: ${name}`);
  return (
    <article className="detail product">
      <header className="detail-head wrap">
        <a className="back" href={`${prefix}/#products`}><Icon name="arrow" size={16} className="flip back-icon" />{t.backProducts}</a>
        <p className="product-label">{t.productLabel}</p>
        <h1>{name}</h1>
        <p className="lead">{p.summary[lang]}</p>
        <div className="actions product-ctas">
          <a className="btn" href={ask(c.demo)}>{c.demo}</a>
          <a className="btn ghost" href={ask(c.quote)}>{c.quote}</a>
        </div>
        <p className="detail-status">{p.status[lang]}</p>
      </header>

      <div className="wrap">
        <figure className="cover-frame reveal">
          <img src={p.images[0].src} alt={p.images[0].caption[lang]} width="1500" height="938" fetchpriority="high" />
        </figure>

        <Part id="overview" title={s.overview} className={p.facts ? 'with-facts' : ''}>
          <div className="overview-text"><Paragraphs items={p.overview[lang]} /></div>
          {p.facts && <dl className="facts">{p.facts.map(([n, label]) => <div key={label.en}><dd><bdi>{n}</bdi></dd><dt>{label[lang]}</dt></div>)}</dl>}
        </Part>
        {p.problems && <Part id="problems" title={s.problems}><Cards items={p.problems[lang]} /></Part>}
        {p.solution && <Part id="solution" title={s.solution}><Paragraphs items={p.solution[lang]} /></Part>}
        <Part id="features" title={s.features}>
          {p.chain && (
            <div className="chain-block">
              <h3 className="sub">{s.chain}</h3>
              <ol className="chain">{p.chain[lang].map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}</ol>
              <p className="muted small">{p.chainNote[lang]}</p>
            </div>
          )}
          <ul className="ticks columns">{p.features[lang].map((f) => <li key={f}><Icon name="check" size={16} />{f}</li>)}</ul>
        </Part>
        {p.images.length > 1 && (
          <Part id="screenshots" title={s.screenshots}>
            <p className="muted">{p.imageNote[lang]}</p>
            <Gallery images={p.images.slice(1)} lang={lang} labels={t.lightbox} />
          </Part>
        )}
        {p.modules && (
          <Part id="modules" title={s.modules}>
            <div className="modules">
              {p.modules.map(([title, items]) => (
                <div key={title.en} className="module"><h3>{title[lang]}</h3><ul>{items[lang].map((x) => <li key={x}>{x}</li>)}</ul></div>
              ))}
            </div>
          </Part>
        )}
        <Part id="benefits" title={s.benefits}><Cards items={p.benefits[lang]} /></Part>
        {p.audience && <Part id="audience" title={s.audience}><ul className="chips">{p.audience[lang].map((x) => <li key={x}>{x}</li>)}</ul></Part>}
        <div className="split">
          <Part id="tech" title={s.tech}>
            <ul className="chips">{p.tech.map((x) => <li key={x}><bdi>{x}</bdi></li>)}</ul>
            <p>{p.techNote[lang]}</p>
          </Part>
          {p.deployment && <Part id="deployment" title={s.deployment}><ul className="ticks">{p.deployment[lang].map((x) => <li key={x}><Icon name="check" size={16} />{x}</li>)}</ul></Part>}
        </div>
        <div className="split">
          <Part id="customization" title={s.customization}><Paragraphs items={p.customization[lang]} /></Part>
          <Part id="licensing" title={s.licensing}><Paragraphs items={p.licensing[lang]} /><p className="muted small">{t.productNote}</p></Part>
        </div>
        <section id="demo" className="cta-card demo-cta reveal" aria-labelledby="demo-h">
          <div>
            <h2 id="demo-h">{s.demo}</h2>
            <p>{p.demoText[lang]}</p>
          </div>
          <div className="actions">
            <a className="btn" href={ask(c.demo)}>{c.demo}</a>
            <a className="btn ghost" href={ask(c.quote)}>{c.quote}</a>
            <a className="btn ghost" href={ask(c.licensing)}>{c.licensing}</a>
            <a className="btn ghost" href={ask(c.customization)}>{c.customization}</a>
          </div>
          <p className="direct">{t.orTelegram} <a href={TELEGRAM.url}><bdi>{TELEGRAM.handle}</bdi></a></p>
        </section>
      </div>
    </article>
  );
}
