import About from '../components/About';
import MiniHero from '../components/MiniHero';

export default function AboutPage() {
  return (
    <main>
      <MiniHero 
        title="About Us" 
        subtitle="Learn more about Downs Plumbing Services and our commitment to quality."
        waveColor="fill-gray-50"
      />
      <About isAboutPage={true} />
    </main>
  );
}
