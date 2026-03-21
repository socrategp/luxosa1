import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { useState } from 'react';

const experiences = [
  {
    number: '01',
    title: 'Rituale di Luce',
    subtitle: 'Colorazione artistica',
    description: 'Un dialogo tra luce e identità. Ogni sfumatura è pensata per rivelare la tua luminosità naturale, mai per mascherarla.',
    image: '/images/experience-1.jpg',
  },
  {
    number: '02',
    title: 'Scultura del Sé',
    subtitle: 'Taglio e forma',
    description: 'Il taglio come atto di definizione. Una scultura che rispetta i tuoi lineamenti e amplifica la tua presenza.',
    image: '/images/experience-2.jpg',
  },
  {
    number: '03',
    title: 'Rinascita',
    subtitle: 'Trattamento rigenerante',
    description: 'Un percorso di cura profonda che restituisce vitalità e splendore. Un rituale, non un trattamento.',
    image: '/images/method.jpg',
  },
];

export default function Experiences() {
  const [ref, isInView] = useInView();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="experiences" className="relative bg-noir-light">
      <div ref={ref} className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Full-width banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="-mx-6 md:-mx-12 lg:-mx-20 mb-16 md:mb-20 border-b border-oro/20 px-6 md:px-12 lg:px-20 py-12 md:py-16 flex items-center justify-center"
        >
          <p className="font-serif text-3xl md:text-4xl lg:text-5xl tracking-[0.15em] text-oro font-light text-center max-w-4xl">
            Ama, splendi, osa.
          </p>
        </motion.div>
      </div>

      <div className="py-32 md:py-44">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="mb-20 md:mb-28"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-[1px] bg-oro" />
              <span className="text-[10px] tracking-[0.35em] uppercase text-oro font-light">Esperienze</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-[0.01em] text-creme">
              Non servizi, ma <span className="italic text-oro">esperienze</span>
            </h2>
            <p className="mt-6 text-sm font-light text-creme/40 tracking-wide max-w-lg">
              Ogni percorso è un'esperienza sensoriale completa, progettata per trasformare.
            </p>
          </motion.div>

          {/* Experience cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4">
            {/* Left — Image */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.3 }}
              className="lg:col-span-5 relative aspect-[3/4] overflow-hidden"
            >
              {experiences.map((exp, i) => (
                <div
                  key={i}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    activeIndex === i ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-noir/60 via-transparent to-noir/20" />
                </div>
              ))}
              {/* Image overlay number */}
              <div className="absolute bottom-8 left-8">
                <span className="font-serif text-7xl md:text-8xl text-oro/20 font-light">
                  {experiences[activeIndex].number}
                </span>
              </div>
            </motion.div>

            {/* Right — List */}
            <div className="lg:col-span-7 lg:pl-16 flex flex-col justify-center">
              {experiences.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.4 + i * 0.15 }}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => setActiveIndex(i)}
                  className={`group cursor-pointer border-b border-creme/5 py-10 md:py-12 transition-all duration-700 ${
                    activeIndex === i ? 'border-oro/20' : ''
                  }`}
                >
                  <div className="flex items-start gap-6 md:gap-10">
                    <span className={`text-[11px] tracking-[0.2em] font-light transition-colors duration-500 mt-2 ${
                      activeIndex === i ? 'text-oro' : 'text-creme/20'
                    }`}>
                      {exp.number}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-baseline gap-4 mb-3">
                        <h3 className={`font-serif text-2xl md:text-3xl font-light transition-colors duration-500 ${
                          activeIndex === i ? 'text-creme' : 'text-creme/40'
                        }`}>
                          {exp.title}
                        </h3>
                        <span className={`text-[10px] tracking-[0.2em] uppercase font-light transition-colors duration-500 ${
                          activeIndex === i ? 'text-oro/60' : 'text-creme/15'
                        }`}>
                          {exp.subtitle}
                        </span>
                      </div>
                      <p className={`text-sm font-light leading-[1.9] tracking-wide transition-all duration-700 max-w-md ${
                        activeIndex === i ? 'text-creme/50 max-h-24 opacity-100' : 'text-creme/20 max-h-0 opacity-0 overflow-hidden'
                      }`}>
                        {exp.description}
                      </p>
                    </div>
                    <div className={`w-8 h-[1px] transition-all duration-500 mt-4 ${
                      activeIndex === i ? 'bg-oro w-12' : 'bg-creme/10 w-6'
                    }`} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
