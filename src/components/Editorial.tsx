import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

export default function Editorial() {
  const [ref, isInView] = useInView();

  return (
    <section className="relative py-32 md:py-44 bg-noir-light overflow-hidden">
      <div ref={ref} className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Editorial grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
          {/* Large image — left */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2 }}
            className="lg:col-span-7 relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden group">
              <img
                src="/images/story-2.jpg"
                alt="LUXOSA Editorial"
                className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/50 via-transparent to-transparent" />
              {/* Overlay text */}
              <div className="absolute bottom-8 md:bottom-12 left-8 md:left-12 right-8 md:right-12">
                <span className="text-[10px] tracking-[0.3em] uppercase text-oro/60 font-light block mb-4">Editoriale</span>
                <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl font-light text-creme leading-[1.2]">
                  "La vera eleganza
                  <br />
                  non si indossa.
                  <br />
                  <span className="italic text-oro/80">Si abita."</span>
                </h3>
              </div>
            </div>
          </motion.div>

          {/* Right column — stacked */}
          <div className="lg:col-span-5 flex flex-col gap-6 md:gap-8">
            {/* Top image */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="relative aspect-[4/3] overflow-hidden group"
            >
              <img
                src="/images/story-1.jpg"
                alt="LUXOSA Detail"
                className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/40 via-transparent to-transparent" />
            </motion.div>

            {/* Text block */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.4 }}
              className="bg-noir-medium p-10 md:p-14 flex-1 flex flex-col justify-center"
            >
              <div className="w-8 h-[1px] bg-oro mb-8" />
              <p className="font-serif text-xl md:text-2xl font-light leading-[1.6] text-creme/70 mb-6">
                Ogni dettaglio nel nostro atelier racconta una storia di cura,
                di attenzione, di rispetto per la bellezza individuale.
              </p>
              <p className="text-[13px] font-light leading-[2] text-creme/35">
                Dai materiali che scegliamo, agli aromi che ci circondano,
                fino alla luce che avvolge ogni spazio — tutto è pensato
                per creare un momento di pura bellezza.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
