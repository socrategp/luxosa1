import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

export default function ExperiencesBanner() {
  const [ref, isInView] = useInView();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="w-full bg-noir-light px-6 md:px-12 lg:px-20 py-12 md:py-16 flex items-center justify-center"
    >
      <p className="font-serif text-3xl md:text-4xl lg:text-5xl tracking-[0.15em] text-oro font-light text-center max-w-4xl">
        Ama, splendi, osa.
      </p>
    </motion.div>
  );
}
