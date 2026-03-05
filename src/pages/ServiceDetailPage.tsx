import { useParams } from 'react-router-dom';
import MiniHero from '../components/MiniHero';
import { Clock, CheckCircle2, Waves, Wrench, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

const servicesData = {
  'emergency-repair': {
    title: 'Emergency Pipe & Leak Repair',
    description: 'Focused on 24/7 reliability. Fast, dependable response when you need it most to prevent water damage.',
    icon: Clock,
    color: 'text-red-600',
    bg: 'bg-red-100',
    details: 'When a pipe bursts or a severe leak threatens your home, every minute counts. Our emergency repair team is available 24/7 to quickly diagnose and fix the problem, minimizing water damage and restoring your peace of mind. We use advanced leak detection equipment and durable repair materials to ensure a lasting solution.',
    image: 'https://picsum.photos/seed/emergency/800/600'
  },
  'drain-cleaning': {
    title: 'Drain Cleaning & Clog Removal',
    description: 'A high-volume basic service. Professional clearing of stubborn clogs to keep your plumbing flowing smoothly.',
    icon: CheckCircle2,
    color: 'text-blue-600',
    bg: 'bg-blue-100',
    details: 'Stubborn clogs can disrupt your daily routine and lead to bigger plumbing issues if left untreated. Our professional drain cleaning services utilize specialized tools to safely and effectively clear blockages from sinks, toilets, showers, and main sewer lines, ensuring your plumbing flows smoothly again.',
    image: 'https://picsum.photos/seed/drain/800/600'
  },
  'water-heater': {
    title: 'Water Heater Installation & Repair',
    description: 'A core residential service. Installation, repair, and maintenance of traditional and tankless systems.',
    icon: Waves,
    color: 'text-blue-800',
    bg: 'bg-blue-200',
    details: 'Whether you need a quick repair to restore your hot water or a complete installation of a new, energy-efficient tankless system, our experts have you covered. We service all major brands and models, providing routine maintenance to extend the life of your water heater and ensure consistent performance.',
    image: 'https://picsum.photos/seed/waterheater/800/600'
  },
  'fixture-upgrades': {
    title: 'Fixture Upgrades',
    description: 'Essential home maintenance. Expert installation and repair for faucets, toilets, sinks, and more.',
    icon: Wrench,
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    details: 'Upgrading your plumbing fixtures not only improves the aesthetics of your kitchen and bathrooms but can also increase water efficiency and reduce utility bills. We offer expert installation and repair for a wide range of fixtures, including faucets, toilets, sinks, and showerheads, ensuring a perfect fit and flawless operation.',
    image: 'https://picsum.photos/seed/fixtures/800/600'
  }
};

export default function ServiceDetailPage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = serviceId ? servicesData[serviceId as keyof typeof servicesData] : null;

  if (!service) {
    return (
      <main>
        <MiniHero title="Service Not Found" />
        <div className="py-24 text-center">
          <p className="text-xl text-gray-600">The service you are looking for does not exist.</p>
        </div>
      </main>
    );
  }

  const Icon = service.icon;

  return (
    <main>
      <MiniHero 
        title={service.title} 
        subtitle={service.description}
        waveColor="fill-gray-50"
      />
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        {/* Abstract Piping Background */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <motion.path
              d="M 100,0 L 100,300 L 400,300 L 400,600 L 800,600"
              fill="transparent"
              stroke="#000000"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                {/* Experience Badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="absolute -bottom-8 -right-8 bg-blue-900 text-white p-8 rounded-full shadow-xl border-8 border-gray-50 flex flex-col items-center justify-center w-40 h-40"
                >
                  <ShieldCheck className="w-12 h-12 text-red-500 mb-2" />
                  <span className="text-sm font-bold text-center uppercase tracking-wider">Licensed &<br/>Insured</span>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-red-600 font-bold tracking-wide uppercase text-sm mb-2">Our Services</h2>
                <h3 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-6">
                  {service.title}
                </h3>
                <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                  <p>{service.details}</p>
                </div>
              </div>
              
              <a
                href="/#quote"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-blue-500/30"
              >
                Get a Quote
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
