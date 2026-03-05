import Services from '../components/Services';
import MiniHero from '../components/MiniHero';

export default function ServicesPage() {
  return (
    <main>
      <MiniHero 
        title="Our Services" 
        subtitle="Professional plumbing solutions for every need."
      />
      <Services />
    </main>
  );
}
