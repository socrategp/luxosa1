import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

const steps = [
  {
    number: 'I',
    title: 'Ascolto',
    description: 'Un momento di connessione profonda. Ascoltiamo la tua storia, i tuoi desideri, la donna che vuoi diventare.',
  },
  {
    number: 'II',
    title: 'Visione',
    description: 'Creiamo insieme una visione unica. Non seguiamo tendenze — interpretiamo la tua identità.',
  },
  {
    number: 'III',
    title: 'Rituale',
    description: 'Ogni gesto è intenzionale. L\'esperienza è progettata per coinvolgere tutti i sensi.',
  },
  {
    number: 'IV',
    title: 'Rivelazione',
    description: 'Il momento in cui ti riconosci. Non una trasformazione — una rivelazione di chi sei davvero.',
  },
];

export default function Method() {
  const [ref, isInView] = useInView();

  return (
    <section id="method" className="relative py-32 md:py-44 lg:py-56 bg-noir overflow-hidden">
      {/* Background decorative element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-oro/[0.03]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-oro/[0.05]" />

      <div ref={ref} className="relative max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Section header */}
        <div className="text-center mb-24 md:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <div className="w-8 h-[1px] bg-oro" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-oro font-light">Il Metodo</span>
            <div className="w-8 h-[1px] bg-oro" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.15 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-[0.01em] text-creme"
          >
            Il percorso della
            <br />
            <span className="italic text-oro">trasformazione</span>
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-creme/5">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.15 }}
              className="group relative bg-noir p-10 md:p-12 hover:bg-noir-medium transition-colors duration-700"
            >
              <span className="block font-serif text-5xl md:text-6xl text-oro/10 group-hover:text-oro/25 transition-colors duration-700 mb-8">
                {step.number}
              </span>
              <h3 className="font-serif text-xl md:text-2xl font-light text-creme mb-4 group-hover:text-oro transition-colors duration-500">
                {step.title}
              </h3>
              <p className="text-[13px] font-light leading-[2] text-creme/35 group-hover:text-creme/55 transition-colors duration-500">
                {step.description}
              </p>
              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-10 right-10 h-[1px] bg-oro/0 group-hover:bg-oro/20 transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
