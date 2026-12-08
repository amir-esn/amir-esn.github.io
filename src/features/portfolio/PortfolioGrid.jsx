import { GITHUB_REPOS } from '../../content/site.js';
import { technical } from '../../content/projects.js';
import Icon from '../../components/Icon.jsx';
import { Section, SectionHead } from './Sections.jsx';

/** Selected open-source technical projects. The rest live on GitHub ("see all"). No screenshots exist, so cards use an icon. */
export default function PortfolioGrid({ t, lang, prefix }) {
  const c = t.projects;
  return (
    <Section id="projects" className="projects">
      <SectionHead id="projects" eyebrow={c.eyebrow} title={c.title} intro={c.intro}>
        <a className="text-link head-link" href={GITHUB_REPOS}>{c.all}<Icon name="arrow" size={16} className="flip" /></a>
      </SectionHead>
      <ul className="project-grid">
        {technical.map((p) => (
          <li key={p.slug} className="project-card reveal">
            <div className="project-top">
              <span className="project-icon" aria-hidden="true"><Icon name={p.icon} size={22} /></span>
              <span className="project-status">{p.status[lang]}</span>
            </div>
            <h3><a href={`${prefix}/projects/${p.slug}/`}>{p.name[lang]}</a></h3>
            <p>{p.summary[lang]}</p>
            <p className="stack" lang="en" dir="ltr">{p.tech.join(' · ')}</p>
            <div className="project-links">
              <a href={`${prefix}/projects/${p.slug}/`}>{c.details}</a>
              <a href={p.github} aria-label={`${c.code}: ${p.name[lang]} (GitHub)`}><Icon name="repo" size={16} />GitHub</a>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
