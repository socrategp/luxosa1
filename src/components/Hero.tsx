import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <div className={`absolute inset-0 transition-transform duration-[20000ms] ease-out ${loaded ? 'scale-110' : 'scale-100'}`}>
          <img
            src="/images/hero.jpg"
            alt="LUXOSA"
            className="w-full h-full object-cover object-center"
          />
        </div>
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-noir/70 via-noir/30 to-noir" />
        <div className="absolute inset-0 bg-gradient-to-r from-noir/50 via-transparent to-noir/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-24 md:pb-32 px-6 md:px-12 lg:px-20 max-w-[1600px] mx-auto">
        {/* Monogram */}
        <motion.img
          src="https://cdn.builder.io/api/v1/image/assets%2F1a3129085020492a815984fdc29ecc30%2F84afc78ebc4143a2bca3772eb17b7b45"
          alt="LUXOSA"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-32 md:w-48 lg:w-64 h-auto object-contain mb-12 origin-left"
        />

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-16 h-[1px] bg-oro mb-10 origin-left"
        />

        {/* Main headline */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light tracking-[0.02em] leading-[0.9] text-creme -mt-[2px]"
          >
            La bellezza
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-8">
          <motion.h1
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light tracking-[0.02em] leading-[0.9] text-creme"
          >
            è <span className="italic text-oro">identità</span>
          </motion.h1>
        </div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="text-sm md:text-base font-sans font-extralight tracking-[0.15em] text-creme/50 max-w-lg leading-relaxed"
        >
          Un atelier di trasformazione dove ogni donna riscopre
          la propria essenza. Non un salone — una maison.
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="absolute bottom-8 right-6 md:right-12 lg:right-20 flex flex-col items-center gap-3"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-creme/30 font-light [writing-mode:vertical-lr]">Scopri</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-[1px] h-12 bg-gradient-to-b from-oro/60 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
