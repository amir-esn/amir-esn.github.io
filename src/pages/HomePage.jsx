import { Hero, Products, Services, Process, About, Faq } from '../features/portfolio/Sections.jsx';
import PortfolioGrid from '../features/portfolio/PortfolioGrid.jsx';
import HireForm from '../features/portfolio/HireForm.jsx';

// Real work first: products right after the hero, then services and technical projects.
export default function HomePage(props) {
  return (
    <>
      <Hero {...props} />
      <Products {...props} />
      <Services {...props} />
      <PortfolioGrid {...props} />
      <Process {...props} />
      <About {...props} />
      <Faq {...props} />
      <HireForm {...props} />
    </>
  );
}
