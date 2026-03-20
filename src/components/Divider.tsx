import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

interface DividerProps {
  text?: string;
}

export default function Divider({ text }: DividerProps) {
  const [ref, isInView] = useInView();

  return (
    <div ref={ref} className="relative py-6 bg-noir">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 flex items-center gap-6">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-oro/15 to-transparent origin-left"
        />
        {text && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-[9px] tracking-[0.4em] uppercase text-oro/25 font-light shrink-0"
          >
            {text}
          </motion.span>
        )}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-oro/15 to-transparent origin-right"
        />
      </div>
    </div>
  );
}
