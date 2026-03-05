import { motion } from 'motion/react';
import { Award, ShieldCheck, MapPin, Phone, Mail, Star } from 'lucide-react';

interface AboutProps {
  isAboutPage?: boolean;
}

export default function About({ isAboutPage = false }: AboutProps) {
  return (
    <section id="about" className="py-24 bg-gray-50 relative overflow-hidden">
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
                  src="https://picsum.photos/seed/plumbing/800/600"
                  alt="Plumbing Services"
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
                {isAboutPage ? (
                  <>
                    <ShieldCheck className="w-12 h-12 text-red-500 mb-2" />
                    <span className="text-sm font-bold text-center uppercase tracking-wider">Licensed &<br/>Insured</span>
                  </>
                ) : (
                  <>
                    <span className="text-4xl font-black text-red-500">6+</span>
                    <span className="text-sm font-bold text-center uppercase tracking-wider mt-1">Years<br/>Experience</span>
                  </>
                )}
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
              <h2 className="text-red-600 font-bold tracking-wide uppercase text-sm mb-2">About Us</h2>
              <h3 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-6">
                Your Trusted Local Plumber
              </h3>
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                {isAboutPage ? (
                  <>
                    <p>
                      Downs Plumbing Services is a locally trusted plumbing company proudly serving Carrollton and Central Mississippi. Built on a commitment to quality workmanship and dependable service, our team approaches every job with professionalism and precision—whether it’s a routine repair or an urgent plumbing emergency. We’ve established ourselves as a reliable local authority by showing up when it matters most, delivering honest solutions, and standing behind our work as we continue to grow and scale to support multiple crews across the region.
                    </p>
                    <p>
                      Our services are designed to meet the real needs of homeowners, from 24/7 emergency pipe and leak repairs to high-volume essentials like drain cleaning and clog removal. We specialize in water heater installation and repair, as well as fixture upgrades including faucets, toilets, and sinks—keeping homes safe, efficient, and up to date. To make larger repairs more manageable, we also offer financing options through platforms like Hearth, helping customers move forward with confidence. At Downs Plumbing Services, our mission is simple: provide high-quality plumbing solutions today while building a stronger, more capable company for tomorrow.
                    </p>
                  </>
                ) : (
                  <p>
                    Downs Plumbing Services proudly serves Carrollton and Central Mississippi with reliable, professional plumbing solutions. From 24/7 emergency pipe and leak repairs to drain cleaning, water heater services, and fixture upgrades, we handle every job with skill and care. At Downs Plumbing, we’re committed to quality service today while growing to support multiple crews for the communities we serve.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
