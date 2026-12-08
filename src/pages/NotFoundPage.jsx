export default function NotFoundPage({ t, prefix }) {
  return (
    <section className="narrow">
      <h1>{t.notFound}</h1>
      <p>{t.notFoundText}</p>
      <a className="btn" href={`${prefix}/`}>{t.name}</a>
    </section>
  );
}
