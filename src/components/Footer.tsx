import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

export default function Footer() {
  const [ref, isInView] = useInView();

  return (
    <footer ref={ref} className="relative bg-noir border-t border-creme/5">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="md:col-span-4"
          >
            <span className="font-serif text-2xl tracking-[0.35em] text-creme/30 font-light">
              LUXOSA
            </span>
            <p className="mt-4 text-[11px] tracking-[0.15em] text-creme/15 font-light">
              La bellezza è identità.
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="md:col-span-4 flex gap-8"
          >
            {['Instagram', 'Pinterest', 'LinkedIn'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-[10px] tracking-[0.25em] uppercase text-creme/20 hover:text-oro transition-colors duration-500 font-light"
              >
                {link}
              </a>
            ))}
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-4 text-right"
          >
            <p className="text-[10px] tracking-[0.15em] text-creme/15 font-light">
              © 2025 LUXOSA. Tutti i diritti riservati.
            </p>
            <div className="mt-3 flex justify-end gap-6">
              <a href="#" className="text-[10px] tracking-[0.15em] text-creme/15 hover:text-creme/30 transition-colors duration-500 font-light">
                Privacy
              </a>
              <a href="#" className="text-[10px] tracking-[0.15em] text-creme/15 hover:text-creme/30 transition-colors duration-500 font-light">
                Cookie
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
