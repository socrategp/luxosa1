import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

export default function Signature() {
  const [ref, isInView] = useInView();

  return (
    <section id="atelier" className="relative py-32 md:py-44 lg:py-56 bg-noir overflow-hidden">
      <div ref={ref} className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          {/* Left — Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
            className="lg:col-span-6 lg:pr-8"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-[1px] bg-oro" />
              <span className="text-[10px] tracking-[0.35em] uppercase text-oro font-light">L'Atelier</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-[0.01em] text-creme leading-[1.15] mb-10">
              Uno spazio dove il tempo
              <br />
              si ferma e la bellezza
              <br />
              <span className="italic text-oro">prende forma</span>
            </h2>

            <div className="w-full h-[1px] bg-gradient-to-r from-oro/20 to-transparent mb-10" />

            <p className="text-sm font-light leading-[2.2] text-creme/40 tracking-wide mb-8 max-w-lg">
              L'atelier LUXOSA non è un salone. È un luogo di trasformazione
              dove ogni elemento — dalla luce all'atmosfera, dai profumi
              alla musica — è curato per creare un'esperienza sensoriale completa.
            </p>

            <div className="grid grid-cols-2 gap-8 mb-12">
              {[
                { label: 'Consulenza privata', detail: 'Ogni percorso inizia con un dialogo personale' },
                { label: 'Ambiente esclusivo', detail: 'Spazi riservati per un\'esperienza intima' },
                { label: 'Prodotti selezionati', detail: 'Solo le migliori formulazioni al mondo' },
                { label: 'Cura continua', detail: 'Un rapporto che va oltre la visita' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                >
                  <h4 className="text-[11px] tracking-[0.2em] uppercase text-oro/70 font-light mb-2">
                    {item.label}
                  </h4>
                  <p className="text-[12px] font-light leading-[1.8] text-creme/30">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[3/4] overflow-hidden group">
              <img
                src="/images/atelier.jpg"
                alt="Atelier LUXOSA"
                className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/40 via-transparent to-transparent" />
              {/* Corner accent */}
              <div className="absolute top-6 right-6 w-16 h-16">
                <div className="absolute top-0 right-0 w-full h-[1px] bg-oro/30" />
                <div className="absolute top-0 right-0 h-full w-[1px] bg-oro/30" />
              </div>
              <div className="absolute bottom-6 left-6 w-16 h-16">
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-oro/30" />
                <div className="absolute bottom-0 left-0 h-full w-[1px] bg-oro/30" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
