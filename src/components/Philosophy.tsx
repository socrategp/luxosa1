import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

export default function Philosophy() {
  const [ref, isInView] = useInView();

  return (
    <section id="philosophy" className="relative py-32 md:py-44 lg:py-56 bg-noir">
      <div ref={ref} className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start">
          {/* Left — Label */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-[1px] bg-oro" />
                <span className="text-[10px] tracking-[0.35em] uppercase text-oro font-light">La Maison</span>
              </div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-creme/30 font-light leading-loose">
                Filosofia &<br />Identità
              </p>
            </motion.div>
          </div>

          {/* Right — Statement */}
          <div className="lg:col-span-9 lg:pl-12">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-[1.15] tracking-[0.01em] text-creme mb-12">
                Non creiamo <span className="italic text-oro">apparenza</span>.
                <br />
                Riveliamo ciò che già esiste —
                <br />
                <span className="text-creme/40">la tua essenza più autentica.</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="w-full h-[1px] bg-gradient-to-r from-oro/30 via-oro/10 to-transparent mb-12 origin-left"
            />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12"
            >
              <p className="text-sm font-light leading-[2] text-creme/45 tracking-wide">
                LUXOSA nasce dalla convinzione che la bellezza non sia un'aggiunta,
                ma un ritorno. Un percorso verso la versione più vera di sé.
                Ogni gesto nel nostro atelier è pensato per accompagnare
                questa riscoperta.
              </p>
              <p className="text-sm font-light leading-[2] text-creme/45 tracking-wide">
                Qui non troverai un menu di servizi. Troverai un'esperienza
                progettata intorno a te — alla tua storia, alla tua luce,
                alla donna che scegli di essere ogni giorno.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
