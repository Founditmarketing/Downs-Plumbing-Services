import Hero from '../components/Hero';
import Services from '../components/Services';
import About from '../components/About';
import Financing from '../components/Financing';
import QuoteMachine from '../components/QuoteMachine';
import Gallery from '../components/Gallery';
import Reviews from '../components/Reviews';

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Gallery />
      <Financing />
      <About />
      <Reviews />
      <QuoteMachine />
    </main>
  );
}
