import Financing from '../components/Financing';
import MiniHero from '../components/MiniHero';

export default function FinancingPage() {
  return (
    <main>
      <MiniHero 
        title="Financing Options" 
        subtitle="Don't let plumbing issues break the bank. Explore our flexible payment plans."
        waveColor="fill-blue-900"
      />
      <Financing />
    </main>
  );
}
