import { motion } from 'motion/react';
import { ArrowRight, Droplet, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section id="home" className="relative bg-blue-900 min-h-screen flex items-center overflow-hidden pt-20">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-40">
          <source src="https://videos.pexels.com/video-files/3129957/3129957-uhd_2560_1440_25fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-900/70 mix-blend-multiply" />
      </div>

      {/* Background Piping Effect */}
      <div className="absolute inset-0 opacity-30 pointer-events-none z-0">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <motion.path
            d="M 0,100 L 200,100 L 200,300 L 500,300 L 500,150 L 800,150 L 800,400 L 1200,400"
            fill="transparent"
            stroke="#ffffff"
            strokeWidth="8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 4, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.path
            d="M 1200,200 L 900,200 L 900,500 L 600,500 L 600,250 L 300,250 L 300,500 L 0,500"
            fill="transparent"
            stroke="#ef4444"
            strokeWidth="8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 5, ease: "easeInOut", repeat: Infinity, repeatType: "reverse", delay: 1 }}
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pb-24 lg:pb-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-800/50 border border-blue-700 mb-6 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
              <span className="text-sm font-medium text-blue-100">Available 24/7 for Emergencies</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
              Downs <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-400">Plumbing</span><br />
              Services
            </h1>
            
            <p className="text-xl text-blue-100 mb-8 max-w-lg leading-relaxed">
              Serving Carrolton, MS with 6 years of dedicated experience. We bring the flow back to your home with precision and care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:662-466-0287"
                className="inline-flex justify-center items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:shadow-[0_0_30px_rgba(239,68,68,0.6)] hover:-translate-y-1"
              >
                Call Now
                <ArrowRight className="w-5 h-5" />
              </a>
              <Link
                to="/services"
                className="inline-flex justify-center items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold text-lg backdrop-blur-sm transition-all border border-white/20 hover:border-white/40"
              >
                Our Services
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            {/* Abstract Modern Plumbing Graphic with Polygons */}
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Rotating Polygons */}
              <motion.svg 
                viewBox="0 0 200 200" 
                className="absolute inset-0 w-full h-full text-blue-400/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              >
                <polygon points="100,10 190,50 190,150 100,190 10,150 10,50" fill="currentColor" />
              </motion.svg>
              
              <motion.svg 
                viewBox="0 0 200 200" 
                className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] text-red-400/20"
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                <polygon points="100,20 170,60 170,140 100,180 30,140 30,60" fill="currentColor" />
              </motion.svg>

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-8 rounded-full border-2 border-dashed border-white/30"
              />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-64 h-64 bg-gradient-to-br from-blue-500 to-blue-800 rounded-full shadow-2xl flex items-center justify-center overflow-hidden border-8 border-white/10">
                  {/* Water fill effect inside circle */}
                  <motion.div
                    className="absolute bottom-0 w-[200%] h-[200%] bg-blue-400/40 rounded-[40%]"
                    animate={{ 
                      y: ["10%", "-10%", "10%"],
                      rotate: [0, 360]
                    }}
                    transition={{ 
                      y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                      rotate: { duration: 8, repeat: Infinity, ease: "linear" }
                    }}
                  />
                  <motion.div
                    className="absolute bottom-0 w-[200%] h-[200%] bg-blue-300/40 rounded-[45%]"
                    animate={{ 
                      y: ["0%", "-20%", "0%"],
                      rotate: [360, 0]
                    }}
                    transition={{ 
                      y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                      rotate: { duration: 10, repeat: Infinity, ease: "linear" }
                    }}
                  />
                  <Droplet className="w-24 h-24 text-white relative z-10 drop-shadow-lg" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
        <svg className="relative block w-full h-[100px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z" className="fill-white"></path>
        </svg>
      </div>
    </section>
  );
}
