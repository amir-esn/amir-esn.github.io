import Icon from '../components/Icon.jsx';

export default function NotFoundPage({ t, prefix }) {
  return (
    <section className="not-found">
      <p className="nf-code" aria-hidden="true">404</p>
      <h1>{t.notFound}</h1>
      <p className="muted">{t.notFoundText}</p>
      <a className="btn" href={`${prefix}/`}>{t.home}<Icon name="arrow" size={18} className="flip" /></a>
    </section>
  );
}
