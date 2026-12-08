import { useEffect } from 'react';
import { ui } from '../content/site.js';
import { caseStudies } from '../content/projects.js';
import { parsePath, langPrefix, applyDocumentLang } from '../lib/route.js';
import { useReveal } from '../lib/reveal.js';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import HomePage from '../pages/HomePage.jsx';
import ProjectPage from '../pages/ProjectPage.jsx';
import ProductPage from '../pages/ProductPage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';

export default function App() {
  const { lang, slug, found } = parsePath(window.location.pathname);
  const t = ui[lang];
  const prefix = langPrefix(lang);
  const project = slug ? caseStudies.find((p) => p.slug === slug) : null;
  const notFound = !found || (slug && !project);
  const home = !notFound && !slug;

  useEffect(() => {
    applyDocumentLang(lang);
    // Sections render after load, so jump to #section once they exist.
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [lang]);
  useReveal();

  const samePageOtherLang = `${langPrefix(t.otherLang)}${slug && project ? `/projects/${slug}/` : '/'}`;
  return (
    <>
      <span id="page-top" />
      <a className="skip" href="#main">{t.skip}</a>
      <SiteHeader t={t} prefix={prefix} otherLangHref={samePageOtherLang} home={home} />
      <main id="main" tabIndex={-1}>
        {notFound ? <NotFoundPage t={t} prefix={prefix} />
          : project?.kind === 'product' ? <ProductPage p={project} t={t} lang={lang} prefix={prefix} />
          : project ? <ProjectPage p={project} t={t} lang={lang} prefix={prefix} />
          : <HomePage t={t} lang={lang} prefix={prefix} />}
      </main>
      <SiteFooter t={t} prefix={prefix} />
    </>
  );
}
