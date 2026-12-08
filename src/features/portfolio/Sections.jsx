import { EMAIL, GITHUB, PONISHA, PHOTO_LARGE, TELEGRAM, services, tech } from '../../content/site.js';
import { homeProducts } from '../../content/projects.js';
import { mailto } from '../../lib/route.js';
import Icon from '../../components/Icon.jsx';

export const SectionHead = ({ id, eyebrow, title, intro, children }) => (
  <header className="section-head reveal">
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2 id={`${id}-h`}>{title}</h2>
    {intro && <p className="section-intro">{intro}</p>}
    {children}
  </header>
);

export const Section = ({ id, className = '', children }) => (
  <section id={id} className={`section ${className}`} aria-labelledby={`${id}-h`}>
    <div className="wrap">{children}</div>
  </section>
);

export const Social = ({ compact = false }) => (
  <div className={compact ? 'socials compact' : 'socials'}>
    <a className="social" href={GITHUB}><Icon name="repo" /><span>GitHub</span></a>
    <a className="social" href={TELEGRAM.url}><Icon name="send" /><span>Telegram</span></a>
    <a className="social" href={`mailto:${EMAIL}`}><Icon name="mail" /><span>Email</span></a>
  </div>
);

export function Hero({ t }) {
  const h = t.hero;
  return (
    <section id="top" className="hero" aria-labelledby="hero-h">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="hello">{h.hello}</p>
          <h1 id="hero-h">{h.title}</h1>
          <p className="lead">{h.text}</p>
          <div className="actions">
            <a className="btn" href="#contact">{h.primary}<Icon name="arrow" size={18} className="flip" /></a>
            <a className="btn ghost" href="#products">{h.secondary}</a>
          </div>
          <Social />
        </div>
        <figure className="hero-photo">
          <div className="photo-glow" aria-hidden="true" />
          <div className="photo-frame">
            <img src={PHOTO_LARGE} alt={h.photoAlt} width="460" height="460" fetchpriority="high" />
          </div>
          <ul className="hero-areas" aria-label={t.about.areasTitle}>
            {h.areas.map((a, i) => <li key={a} className={`area area-${i + 1}`}><span className="dot" aria-hidden="true" />{a}</li>)}
          </ul>
        </figure>
      </div>
    </section>
  );
}

function ProductCard({ p, t, lang, prefix }) {
  const c = t.products;
  const href = `${prefix}/projects/${p.slug}/`;
  const isPrivate = p.kind === 'private';
  const big = p.spotlight;
  const img = p.slug === 'arya-trade-management' ? { src: p.cover, w: 1400, h: 1260 } : p.images?.[0] && { src: p.images[0].src, w: 1500, h: 938 };
  return (
    <article className={['product-card', 'reveal', big && 'is-wide', isPrivate && 'is-private'].filter(Boolean).join(' ')}>
      {img ? (
        <a className="product-media" href={href} tabIndex={-1} aria-hidden="true" aria-label={p.name[lang]}>
          <img src={img.src} alt="" width={img.w} height={img.h} loading="lazy" decoding="async" />
          {big && <img className="media-phone" src="/images/ah/91-mobile-dashboard.jpg" alt="" width="480" height="1039" loading="lazy" decoding="async" />}
        </a>
      ) : (
        <div className="product-media media-icon" aria-hidden="true"><Icon name="calendar" size={40} /></div>
      )}
      <div className="product-body">
        <p className="product-kind">{isPrivate ? <><Icon name="lock" size={14} />{p.status[lang]}</> : p.status[lang]}</p>
        <h3>{isPrivate ? p.name[lang] : <a href={href}>{p.name[lang]}</a>}</h3>
        <p className="product-text">{p.card[lang]}</p>
        {p.highlights && (
          <ul className="ticks">{p.highlights[lang].map((x) => <li key={x}><Icon name="check" size={16} />{x}</li>)}</ul>
        )}
        {p.forWho && <p className="for-who audience-line"><span>{c.forWho}:</span> {p.forWho[lang]}</p>}
        {isPrivate && <p className="for-who">{c.privateNote}</p>}
        <div className="card-actions">
          {!isPrivate && <a className="btn small" href={href}>{c.details}</a>}
          {p.demo && <a className="btn ghost small" href={`${p.demo}?lang=${lang}`}><Icon name="play" size={15} />{c.demo}</a>}
          {!p.demo && <a className={isPrivate ? 'btn small' : 'btn ghost small'} href={mailto(EMAIL, `${c.request}: ${p.name[lang]}`)}>{c.request}</a>}
          {p.github && <a className="text-link" href={p.github}>{c.showcase}<Icon name="external" size={14} /></a>}
        </div>
      </div>
    </article>
  );
}

export function Products({ t, lang, prefix }) {
  const c = t.products;
  return (
    <Section id="products" className="products">
      <SectionHead id="products" eyebrow={c.eyebrow} title={c.title} intro={c.intro} />
      <div className="product-grid">
        {homeProducts.map((p) => <ProductCard key={p.slug} p={p} t={t} lang={lang} prefix={prefix} />)}
      </div>
    </Section>
  );
}

export function Services({ t, lang }) {
  const c = t.services;
  return (
    <Section id="services" className="services">
      <SectionHead id="services" eyebrow={c.eyebrow} title={c.title} intro={c.intro} />
      <ul className="service-grid">
        {services.map((s) => (
          <li key={s.id} className="service reveal">
            <span className="service-icon"><Icon name={s.icon} size={22} /></span>
            <h3>{s[lang][0]}</h3>
            <p>{s[lang][1]}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Process({ t }) {
  const c = t.process;
  const n = (i) => (t.otherLang === 'en' ? ['۰۱', '۰۲', '۰۳', '۰۴'][i] : `0${i + 1}`);
  return (
    <Section id="process" className="process">
      <SectionHead id="process" eyebrow={c.eyebrow} title={c.title} intro={c.intro} />
      <ol className="steps">
        {c.steps.map(([title, text], i) => (
          <li key={title} className="step reveal">
            <span className="step-num" aria-hidden="true">{n(i)}</span>
            <div><h3>{title}</h3><p>{text}</p></div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function About({ t }) {
  const c = t.about;
  return (
    <Section id="about" className="about">
      <SectionHead id="about" eyebrow={c.eyebrow} title={c.title} />
      <div className="about-grid">
        <aside className="profile-card reveal">
          <img src={PHOTO_LARGE} alt={t.name} width="460" height="460" loading="lazy" decoding="async" />
          <p className="available"><span className="dot" aria-hidden="true" />{c.available}</p>
          <h3>{t.name}</h3>
          <p className="muted">{t.role}</p>
          <Social compact />
          <a className="btn small" href="#contact">{c.contact}</a>
        </aside>
        <div className="about-main">
          <div className="about-card reveal">{c.text.map((x) => <p key={x}>{x}</p>)}</div>
          <div className="about-card reveal">
            <h3>{c.techTitle}</h3>
            <dl className="tech">
              {tech.map((g) => (
                <div key={g.group}>
                  <dt>{c.techGroups[g.group]}</dt>
                  <dd><ul>{g.items.map((x) => <li key={x}><bdi>{x}</bdi></li>)}</ul></dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="about-split">
            <div className="about-card reveal">
              <h3>{c.areasTitle}</h3>
              <ul className="ticks">{c.areas.map((x) => <li key={x}><Icon name="check" size={16} />{x}</li>)}</ul>
            </div>
            <div className="about-card reveal">
              <h3>{c.educationTitle}</h3>
              <ul className="plain">{c.education.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Faq({ t }) {
  const c = t.faq;
  return (
    <Section id="faq" className="faq">
      <div className="faq-grid">
        <SectionHead id="faq" eyebrow={c.eyebrow} title={c.title} intro={c.intro} />
        <div className="faq-list">
          {c.items.map(([q, a]) => (
            <details key={q} className="qa reveal">
              <summary><span>{q}</span><Icon name="plus" size={18} /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function ContactCta({ t }) {
  const c = t.contact;
  return (
    <div className="cta-card reveal">
      <div>
        <p className="eyebrow">{c.eyebrow}</p>
        <h2 id="contact-h">{c.title}</h2>
        <p>{c.text}</p>
      </div>
      <div className="actions">
        <a className="btn" href="#contact-form" onClick={() => setTimeout(() => document.getElementById('cf-name')?.focus({ preventScroll: true }), 400)}>{c.start}</a>
        <a className="btn ghost" href={TELEGRAM.url}><Icon name="send" size={17} />{c.telegram}</a>
      </div>
    </div>
  );
}

export function ContactWays({ t }) {
  return (
    <div className="contact-ways reveal">
      <h3>{t.contact.ways}</h3>
      <ul>
        <li><Icon name="send" /><span className="muted">Telegram</span><a href={TELEGRAM.url}><bdi>{TELEGRAM.handle}</bdi></a></li>
        <li><Icon name="mail" /><span className="muted">Email</span><a href={`mailto:${EMAIL}`}><bdi>{EMAIL}</bdi></a></li>
        <li><Icon name="repo" /><span className="muted">GitHub</span><a href={GITHUB}><bdi>github.com/amirhoseinesnaasharan</bdi></a></li>
        {PONISHA && <li><Icon name="briefcase" /><span className="muted">Ponisha</span><a href={PONISHA}><bdi>ponisha.ir/profile/amiresn</bdi></a></li>}
      </ul>
    </div>
  );
}
