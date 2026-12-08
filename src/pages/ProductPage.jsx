import { EMAIL, TELEGRAM } from '../content/site.js';
import { mailto } from '../lib/route.js';
import Gallery from '../components/Gallery.jsx';

// Section order. A section is shown only when the product entry has the data for it.
const ORDER = ['overview', 'problems', 'solution', 'features', 'modules', 'benefits', 'audience', 'screenshots', 'tech', 'deployment', 'customization', 'licensing', 'demo'];
const has = (p, id) => ({ screenshots: p.images.length > 1, tech: Boolean(p.tech), demo: true }[id] ?? Boolean(p[id]));

function Ctas({ t, name }) {
  const c = t.productCta;
  return (
    <div className="actions product-ctas">
      <a className="btn" href={mailto(EMAIL, `${c.demo}: ${name}`)}>{c.demo}</a>
      <a className="btn ghost" href={mailto(EMAIL, `${c.quote}: ${name}`)}>{c.quote}</a>
      <a className="btn ghost" href={mailto(EMAIL, `${c.licensing}: ${name}`)}>{c.licensing}</a>
      <a className="btn ghost" href={mailto(EMAIL, `${c.customization}: ${name}`)}>{c.customization}</a>
    </div>
  );
}

const Part = ({ id, title, children }) => (
  <section id={id} className="product-part" aria-labelledby={`${id}-h`}><h2 id={`${id}-h`}>{title}</h2>{children}</section>
);
const Pairs = ({ items }) => <ul className="pairs">{items.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul>;
const Paragraphs = ({ items }) => items.map((x) => <p key={x}>{x}</p>);

export default function ProductPage({ p, t, lang, prefix }) {
  const s = t.productSections;
  const name = p.name[lang];
  const sections = ORDER.filter((id) => has(p, id));
  const show = (id) => sections.includes(id);
  return (
    <article className="product">
      <header className="product-head">
        <a className="back" href={`${prefix}/#software`}>{t.back}</a>
        <p className="product-label">{t.productLabel}</p>
        <h1>{name}</h1>
        <p className="lead">{p.summary[lang]}</p>
        <p className="muted">{p.status[lang]}</p>
        <Ctas t={t} name={name} />
        <nav className="product-toc" aria-label={name}>{sections.map((id) => <a key={id} href={`#${id}`}>{s[id]}</a>)}</nav>
      </header>
      <figure className="frame project-cover"><img src={p.images[0].src} alt={p.images[0].caption[lang]} /></figure>

      <Part id="overview" title={s.overview}>
        <div className={p.facts ? 'product-overview' : 'product-overview single'}>
          <div><Paragraphs items={p.overview[lang]} /></div>
          {p.facts && <dl className="facts facts-3">{p.facts.map(([n, label]) => <div key={label.en}><dt>{label[lang]}</dt><dd>{n}</dd></div>)}</dl>}
        </div>
      </Part>
      {show('problems') && <Part id="problems" title={s.problems}><Pairs items={p.problems[lang]} /></Part>}
      {show('solution') && <Part id="solution" title={s.solution}><Paragraphs items={p.solution[lang]} /></Part>}
      <Part id="features" title={s.features}>
        {p.chain && (
          <>
            <h3 className="sub">{s.chain}</h3>
            <ol className="chain">{p.chain[lang].map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}</ol>
            <p className="muted small">{p.chainNote[lang]}</p>
          </>
        )}
        <ul className="checks columns">{p.features[lang].map((f) => <li key={f}>{f}</li>)}</ul>
      </Part>
      {show('modules') && (
        <Part id="modules" title={s.modules}>
          <div className="modules">
            {p.modules.map(([title, items]) => (
              <div key={title.en} className="module"><h3>{title[lang]}</h3><ul>{items[lang].map((x) => <li key={x}>{x}</li>)}</ul></div>
            ))}
          </div>
        </Part>
      )}
      <Part id="benefits" title={s.benefits}><Pairs items={p.benefits[lang]} /></Part>
      {show('audience') && <Part id="audience" title={s.audience}><ul className="tags audience">{p.audience[lang].map((x) => <li key={x}>{x}</li>)}</ul></Part>}
      {show('screenshots') && (
        <Part id="screenshots" title={s.screenshots}>
          <p className="muted">{p.imageNote[lang]}</p>
          <Gallery images={p.images.slice(1)} lang={lang} labels={t.lightbox} />
        </Part>
      )}
      <Part id="tech" title={s.tech}>
        <ul className="tags">{p.tech.map((x) => <li key={x}><bdi>{x}</bdi></li>)}</ul>
        <p>{p.techNote[lang]}</p>
      </Part>
      <div className={show('deployment') ? 'two-col' : ''}>
        {show('deployment') && <Part id="deployment" title={s.deployment}><ul className="checks">{p.deployment[lang].map((x) => <li key={x}>{x}</li>)}</ul></Part>}
        <Part id="customization" title={s.customization}><Paragraphs items={p.customization[lang]} /></Part>
      </div>
      <Part id="licensing" title={s.licensing}><Paragraphs items={p.licensing[lang]} /><p className="muted small">{t.productNote}</p></Part>
      <Part id="demo" title={s.demo}>
        <div className="panel demo-request">
          <p>{p.demoText[lang]}</p>
          <Ctas t={t} name={name} />
          <p className="direct small">{t.orTelegram} <a href={TELEGRAM.url}><bdi>{TELEGRAM.handle}</bdi></a></p>
        </div>
      </Part>
    </article>
  );
}
