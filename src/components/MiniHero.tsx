import { motion } from 'motion/react';

interface MiniHeroProps {
  title: string;
  subtitle?: string;
  waveColor?: string;
}

export default function MiniHero({ title, subtitle, waveColor = "fill-white" }: MiniHeroProps) {
  return (
    <section className="relative bg-blue-900 pt-32 pb-24 flex items-center justify-center overflow-hidden">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
        <svg className="relative block w-full h-[60px] md:h-[100px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z" className={waveColor}></path>
        </svg>
      </div>
    </section>
  );
}
