import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeftRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Water Heater Replacement',
    before: 'https://picsum.photos/seed/before1/600/400',
    after: 'https://picsum.photos/seed/after1/600/400',
  },
  {
    id: 2,
    title: 'Under-Sink Pipe Repair',
    before: 'https://picsum.photos/seed/before2/600/400',
    after: 'https://picsum.photos/seed/after2/600/400',
  },
  {
    id: 3,
    title: 'Bathroom Fixture Upgrade',
    before: 'https://picsum.photos/seed/before3/600/400',
    after: 'https://picsum.photos/seed/after3/600/400',
  }
];

export default function Gallery() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-red-600 font-bold tracking-wide uppercase text-sm mb-2">Our Work</h2>
          <h3 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-4">
            Before & After Gallery
          </h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See the difference 6 years of professional experience makes. Hover or tap to reveal the transformation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer aspect-[4/3]"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              onTouchStart={() => setHoveredId(hoveredId === project.id ? null : project.id)}
            >
              {/* Before Image */}
              <img 
                src={project.before} 
                alt={`${project.title} Before`}
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* After Image (Revealed on Hover) */}
              <div 
                className={`absolute inset-0 w-full h-full transition-all duration-500 ease-in-out origin-left ${
                  hoveredId === project.id ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                }`}
              >
                <img 
                  src={project.after} 
                  alt={`${project.title} After`}
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Labels */}
              <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-bold backdrop-blur-sm transition-opacity">
                {hoveredId === project.id ? 'After' : 'Before'}
              </div>

              {/* Interaction Hint */}
              <div className={`absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity duration-300 ${hoveredId === project.id ? 'opacity-0' : 'opacity-100'}`}>
                <div className="bg-white/90 text-gray-900 p-3 rounded-full shadow-xl backdrop-blur-sm flex items-center gap-2">
                  <ArrowLeftRight className="w-5 h-5 text-blue-600" />
                  <span className="font-bold text-sm">Hover to reveal</span>
                </div>
              </div>

              {/* Title */}
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 pt-12">
                <h4 className="text-white font-bold text-lg">{project.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
