import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { ArrowUpRight } from 'lucide-react';

export default function Contact() {
  const [ref, isInView] = useInView();

  return (
    <section id="contact" className="relative py-32 md:py-44 lg:py-56 bg-noir-medium overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(201,169,110,0.3) 0%, transparent 50%)',
          }}
        />
      </div>

      <div ref={ref} className="relative max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="text-center max-w-3xl mx-auto">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-10"
          >
            <div className="w-12 h-[1px] bg-oro/30" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-oro font-light">Inizia il tuo percorso</span>
            <div className="w-12 h-[1px] bg-oro/30" />
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.15 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-[0.01em] text-creme leading-[1.1] mb-8"
          >
            Sei pronta a
            <br />
            <span className="italic text-oro">riscoprirti</span>?
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-sm font-light leading-[2] text-creme/40 tracking-wide mb-14 max-w-lg mx-auto"
          >
            Il primo passo è una conversazione. Raccontaci chi sei
            e insieme creeremo un'esperienza su misura per te.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            <a
              href="#"
              className="group inline-flex items-center gap-4 bg-transparent border border-oro/40 text-oro px-12 py-5 hover:bg-oro hover:text-noir transition-all duration-700"
            >
              <span className="text-[12px] tracking-[0.3em] uppercase font-light">
                Prenota la tua consulenza
              </span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
            </a>
          </motion.div>

          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-20 pt-12 border-t border-creme/5 grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-oro/50 font-light block mb-3">Atelier</span>
              <p className="text-[13px] font-light text-creme/40">Via della Spiga, 26<br />20121 Milano, Italia</p>
            </div>
            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-oro/50 font-light block mb-3">Contatto</span>
              <p className="text-[13px] font-light text-creme/40">info@luxosa.it<br />+39 02 7601 8900</p>
            </div>
            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-oro/50 font-light block mb-3">Orari</span>
              <p className="text-[13px] font-light text-creme/40">Mar — Sab: 10:00 — 20:00<br />Solo su appuntamento</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
