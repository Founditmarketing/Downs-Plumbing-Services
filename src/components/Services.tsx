import { motion } from 'motion/react';
import { Droplet, Wrench, Shield, Clock, CheckCircle2, Waves } from 'lucide-react';

const services = [
  {
    title: 'Emergency Pipe & Leak Repair',
    description: 'Focused on 24/7 reliability. Fast, dependable response when you need it most to prevent water damage.',
    icon: Clock,
    color: 'text-red-600',
    bg: 'bg-red-100',
  },
  {
    title: 'Drain Cleaning & Clog Removal',
    description: 'A high-volume basic service. Professional clearing of stubborn clogs to keep your plumbing flowing smoothly.',
    icon: CheckCircle2,
    color: 'text-blue-600',
    bg: 'bg-blue-100',
  },
  {
    title: 'Water Heater Installation & Repair',
    description: 'A core residential service. Installation, repair, and maintenance of traditional and tankless systems.',
    icon: Waves,
    color: 'text-blue-800',
    bg: 'bg-blue-200',
  },
  {
    title: 'Fixture Upgrades',
    description: 'Essential home maintenance. Expert installation and repair for faucets, toilets, sinks, and more.',
    icon: Wrench,
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[500px] h-[500px] bg-red-50 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-2">Our Services</h2>
            <h3 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-4">
              Professional Plumbing Solutions
            </h3>
            <p className="text-xl text-gray-600">
              From minor leaks to major installations, our 6 years of experience ensures the job is done right the first time.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl hover:border-blue-100 transition-all group"
            >
              <div className={`w-14 h-14 rounded-xl ${service.bg} ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h4>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 bg-blue-900 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden"
        >
          {/* Inner wave effect */}
          <div className="absolute inset-0 opacity-10 flex w-[200%]">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 1200 120">
              <motion.path
                d="M 0,50 Q 150,0 300,50 T 600,50 T 900,50 T 1200,50 V 200 H 0 Z"
                fill="currentColor"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
              <motion.path
                d="M 1200,50 Q 1350,0 1500,50 T 1800,50 T 2100,50 T 2400,50 V 200 H 1200 Z"
                fill="currentColor"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
            </svg>
          </div>
          
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-4">Need a service not listed here?</h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg">
              We handle all types of residential and commercial plumbing issues. Give us a call to discuss your specific needs.
            </p>
            <a
              href="tel:662-466-0287"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-red-500/50"
            >
              Contact Us Today
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
