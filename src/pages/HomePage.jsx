import { Hero, Problems, CommercialSoftware, About, Skills, Services, FeaturedProject, LiveDemo, Contact } from '../features/portfolio/Sections.jsx';
import PortfolioGrid from '../features/portfolio/PortfolioGrid.jsx';
import HireForm from '../features/portfolio/HireForm.jsx';

export default function HomePage(props) {
  return (
    <>
      <Hero {...props} />
      <Problems {...props} />
      <FeaturedProject {...props} />
      <CommercialSoftware {...props} />
      <PortfolioGrid {...props} />
      <Services {...props} />
      <Skills {...props} />
      <About {...props} />
      <LiveDemo {...props} />
      <HireForm {...props} />
      <Contact {...props} />
    </>
  );
}
