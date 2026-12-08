import { EMAIL, GITHUB, PONISHA, PHOTO, TELEGRAM, skills, services } from '../../content/site.js';
import { visible, products } from '../../content/projects.js';
import { mailto } from '../../lib/route.js';

export const Section = ({ id, title, intro, children, className = '' }) => (
  <section id={id} className={`section ${className}`} aria-labelledby={`${id}-h`}>
    <h2 id={`${id}-h`}>{title}</h2>
    {intro && <p className="section-intro">{intro}</p>}
    {children}
  </section>
);

export function Hero({ t, lang }) {
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="eyebrow">{t.headline}</p>
        <h1>{t.valueProp.map((part, i) => <span key={part} className="h1-line">{i > 0 && ' '}{part}</span>)}</h1>
        <p className="lead">{t.intro}</p>
        <div className="actions">
          <a className="btn" href="#hire">{t.hireCta}</a>
          <a className="btn ghost" href="#portfolio">{t.portfolioCta}</a>
        </div>
        <p className="hero-links">
          <a href={`/demo/?lang=${lang}`}>{t.demoCta}</a>
          <span aria-hidden="true">·</span>
          <a href={mailto(EMAIL, t.consultSubject)}>{t.consultCta}</a>
        </p>
        <p className="availability"><span className="dot" aria-hidden="true" />{t.availability}</p>
      </div>
      {/* One large product screenshot with two smaller real screenshots as cards. Images are cropped, never edited. */}
      <figure className="hero-visual">
        <div className="stage">
          <div className="window">
            <div className="window-bar" lang="en" dir="ltr">A&amp;H Enterprise Platform</div>
            <img src="/images/ah/01-dashboard.jpg" alt="A&H Enterprise Platform: daily dashboard" width="1500" height="938" />
          </div>
          <div className="float float-kpi">
            <img src="/images/arya/hero-kpi.png" alt="Arya Trade Management: KPI cards" width="968" height="332" />
            <span className="float-label">{t.proofLabels.kpi}</span>
          </div>
          <div className="float float-phone">
            <img src="/images/ah/91-mobile-dashboard.jpg" alt="A&H Enterprise Platform on mobile" width="480" height="1039" />
          </div>
        </div>
        <figcaption>{t.proofCaption}</figcaption>
      </figure>
    </section>
  );
}

export function Problems({ t }) {
  return (
    <Section id="problems" title={t.sections.problems} className="problems">
      <ol className="problem-list">
        {t.problems.map(([problem, answer]) => <li key={problem}><h3>{problem}</h3><p>{answer}</p></li>)}
      </ol>
    </Section>
  );
}

export function FeaturedProject({ t, lang, prefix }) {
  const p = visible.find((x) => x.featured);
  if (!p) return null;
  return (
    <Section id="featured" title={t.sections.featured}>
      <article className="feature">
        <div className="feature-media frame">
          <img src={p.cover} alt={p.name[lang]} width="1400" height="1260" loading="lazy" />
        </div>
        <div className="feature-body">
          <p className="status">{p.status[lang]}</p>
          <h3>{p.name[lang]}</h3>
          <p>{p.summary[lang]}</p>
          <dl className="facts">{p.facts.map(([n, label]) => <div key={n + label.en}><dt>{label[lang]}</dt><dd>{n}</dd></div>)}</dl>
          <ul className="checks">{p.features[lang].slice(0, 4).map((f) => <li key={f}>{f}</li>)}</ul>
          <div className="actions">
            <a className="btn" href={`${prefix}/projects/${p.slug}/`}>{t.details}</a>
            <a className="btn ghost" href={`${p.demo}?lang=${lang}`}>{t.live}</a>
          </div>
        </div>
      </article>
    </Section>
  );
}

export function CommercialSoftware({ t, lang, prefix }) {
  const others = products.filter((p) => !p.spotlight);
  return (
    <Section id="software" title={t.sections.software}>
      {products.filter((p) => p.spotlight).map((p) => (
        <article key={p.slug} className="software">
          <div className="software-body">
            <p className="product-label">{t.productLabel}</p>
            <h3>{p.name[lang]}</h3>
            <p>{p.summary[lang]}</p>
            <ul className="checks">{p.benefits[lang].slice(0, 4).map(([title]) => <li key={title}>{title}</li>)}</ul>
            <div className="actions">
              <a className="btn" href={`${prefix}/projects/${p.slug}/`}>{t.viewProduct}</a>
              <a className="btn ghost" href={mailto(EMAIL, `${t.productCta.demo}: ${p.name[lang]}`)}>{t.productCta.demo}</a>
            </div>
          </div>
          <div className="software-media">
            <div className="frame"><img src={p.images[1].src} alt={p.images[1].caption[lang]} loading="lazy" /></div>
            <div className="frame software-phone"><img src={p.images.at(-2).src} alt={p.images.at(-2).caption[lang]} loading="lazy" /></div>
          </div>
        </article>
      ))}
      {others.length > 0 && (
        <ul className="software-more">
          {others.map((p) => (
            <li key={p.slug} className="software-card">
              <div className="frame"><img src={p.images[0].src} alt={p.images[0].caption[lang]} loading="lazy" /></div>
              <div>
                <p className="product-label">{t.productLabel}</p>
                <h3><a href={`${prefix}/projects/${p.slug}/`}>{p.name[lang]}</a></h3>
                <p>{p.summary[lang]}</p>
                <div className="actions">
                  <a className="btn small" href={`${prefix}/projects/${p.slug}/`}>{t.viewProduct}</a>
                  <a className="btn ghost small" href={mailto(EMAIL, `${t.productCta.demo}: ${p.name[lang]}`)}>{t.productCta.demo}</a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

export function Services({ t, lang }) {
  return (
    <Section id="services" title={t.sections.services}>
      <div className="service-groups">
        {Object.entries(t.serviceGroups).map(([group, title]) => (
          <div key={group} className="service-group">
            <h3>{title}</h3>
            <ul>
              {services.filter((s) => s.group === group).map((s) => <li key={s.id}><h4>{s[lang][0]}</h4><p>{s[lang][1]}</p></li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Skills({ t }) {
  return (
    <Section id="skills" title={t.sections.skills}>
      <dl className="skills">
        {Object.entries(skills).map(([k, list]) => (
          <div key={k}><dt>{t.categories[k]}</dt><dd><ul className="tags">{list.map((s) => <li key={s}><bdi>{s}</bdi></li>)}</ul></dd></div>
        ))}
      </dl>
    </Section>
  );
}

export function About({ t }) {
  return (
    <Section id="about" title={t.sections.about}>
      <div className="about">
        <img src={PHOTO} alt={t.name} width="320" height="320" loading="lazy" />
        <div>
          {t.about.map((x) => <p key={x}>{x}</p>)}
          <p className="muted small">{t.education}</p>
        </div>
      </div>
    </Section>
  );
}

export function LiveDemo({ t, lang }) {
  return (
    <Section id="demos" title={t.sections.demos}>
      <div className="panel demo-panel">
        <div>
          <p className="status">Interactive Demo</p>
          <h3>{t.demoTitle}</h3>
          <p>{t.demoText}</p>
          <a className="btn" href={`/demo/?lang=${lang}`}>{t.demoCta}</a>
        </div>
        <img src="/images/arya/03-sales-charts.png" alt="" loading="lazy" />
      </div>
    </Section>
  );
}

export function Contact({ t }) {
  return (
    <Section id="contact" title={t.sections.contact}>
      <ul className="contact">
        <li><span className="muted">Email</span><a href={`mailto:${EMAIL}`}><bdi>{EMAIL}</bdi></a></li>
        <li><span className="muted">GitHub</span><a href={GITHUB}><bdi>github.com/amirhoseinesnaasharan</bdi></a></li>
        <li><span className="muted">Telegram</span><a href={TELEGRAM.url}><bdi>{TELEGRAM.handle}</bdi></a></li>
        {PONISHA && <li><span className="muted">Ponisha</span><a href={PONISHA}><bdi>ponisha.ir/profile/amiresn</bdi></a></li>}
      </ul>
    </Section>
  );
}
