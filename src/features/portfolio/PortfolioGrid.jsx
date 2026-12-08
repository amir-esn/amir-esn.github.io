import { useState } from 'react';
import { visible } from '../../content/projects.js';
import { EMAIL } from '../../content/site.js';
import { mailto } from '../../lib/route.js';

function CaseStudyCard({ p, t, lang, prefix }) {
  const href = `${prefix}/projects/${p.slug}/`;
  return (
    <li className="card">
      <div className={p.images[0] ? 'thumb' : 'thumb thumb-empty'} aria-hidden="true">
        {p.images[0] ? <img src={p.images[0].src} alt="" loading="lazy" /> : <span>{t.noImage}</span>}
      </div>
      <p className="status">{p.status[lang]}</p>
      <h3><a href={href}>{p.name[lang]}</a></h3>
      <p>{p.summary[lang]}</p>
    </li>
  );
}

function PrivateCard({ p, t, lang }) {
  return (
    <li className="card card-private">
      <div className="thumb thumb-private" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V7a3 3 0 0 0-6 0z" fill="currentColor" /></svg>
        <span>{t.privateLabel}</span>
      </div>
      <p className="status">{p.status[lang]}</p>
      <h3>{p.name[lang]}</h3>
      <p>{p.summary[lang]}</p>
      <a className="card-link" href={mailto(EMAIL, `${t.requestDemo}: ${p.name[lang]}`)}>{t.requestDemo}</a>
    </li>
  );
}

export default function PortfolioGrid({ t, lang, prefix }) {
  const [cat, setCat] = useState('all');
  const list = visible.filter((p) => !p.featured && !p.spotlight && (cat === 'all' || p.categories.includes(cat)));
  return (
    <section id="portfolio" className="section" aria-labelledby="portfolio-h">
      <h2 id="portfolio-h">{t.sections.portfolio}</h2>
      <div className="segmented" role="group" aria-label={t.sections.portfolio}>
        {['all', ...Object.keys(t.categories)].map((k) => (
          <button key={k} type="button" aria-pressed={cat === k} onClick={() => setCat(k)}>{k === 'all' ? t.all : t.categories[k]}</button>
        ))}
      </div>
      {cat === 'fullstack' && <p className="muted">{t.fullstackNote}</p>}
      {list.length
        ? <ul className="cards">{list.map((p) => (p.kind === 'private'
          ? <PrivateCard key={p.slug} p={p} t={t} lang={lang} />
          : <CaseStudyCard key={p.slug} p={p} t={t} lang={lang} prefix={prefix} />))}</ul>
        : <p className="muted">{t.emptyCategory}</p>}
    </section>
  );
}
