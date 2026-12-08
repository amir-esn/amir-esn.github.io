import { EMAIL } from '../content/site.js';
import { mailto } from '../lib/route.js';
import Gallery from '../components/Gallery.jsx';

const Block = ({ title, children }) => <section className="block"><h2>{title}</h2>{children}</section>;

export default function ProjectPage({ p, t, lang, prefix }) {
  return (
    <article className="project">
      <header className="project-head">
        <a className="back" href={`${prefix}/#portfolio`}>{t.back}</a>
        <p className="status">{p.status[lang]}</p>
        <h1>{p.name[lang]}</h1>
        <p className="lead">{p.summary[lang]}</p>
        <div className="actions">
          <a className="btn" href={mailto(EMAIL, `${t.similar}: ${p.name[lang]}`)}>{t.similar}</a>
          {p.demo && <a className="btn ghost" href={`${p.demo}?lang=${lang}`}>{t.live}</a>}
          {p.demoOnRequest && <a className="btn ghost" href={mailto(EMAIL, `${t.liveOnRequest}: ${p.name[lang]}`)}>{t.liveOnRequest}</a>}
          {p.github && <a className="btn ghost" href={p.github}>{t.github}</a>}
        </div>
      </header>
      {p.images[0] && <figure className="frame project-cover"><img src={p.images[0].src} alt={p.images[0].caption[lang]} /></figure>}
      <div className="project-body">
        <div className="two-col">
          <Block title={t.problem}><p>{p.problem[lang]}</p></Block>
          <Block title={t.solution}><p>{p.solution[lang]}</p></Block>
        </div>
        <Block title={t.features}><ul className="checks columns">{p.features[lang].map((f) => <li key={f}>{f}</li>)}</ul></Block>
        <div className="two-col">
          <Block title={t.tech}><ul className="tags">{p.tech.map((x) => <li key={x}><bdi>{x}</bdi></li>)}</ul></Block>
          <Block title={t.architecture}><p>{p.architecture[lang]}</p></Block>
        </div>
        <Block title={t.value}><p>{p.value[lang]}</p></Block>
        {p.images.length > 1 && (
          <Block title={t.screenshots}>
            {p.imageNote && <p className="muted">{p.imageNote[lang]}</p>}
            <Gallery images={p.images.slice(1)} lang={lang} labels={t.lightbox} />
          </Block>
        )}
      </div>
    </article>
  );
}
