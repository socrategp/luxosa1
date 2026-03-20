import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [menuOpen]);

  const navLinks = [
    { label: 'La Maison', href: '#philosophy' },
    { label: 'Esperienze', href: '#experiences' },
    { label: 'Il Metodo', href: '#method' },
    { label: 'Atelier', href: '#atelier' },
    { label: 'Contatto', href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'bg-noir/90 backdrop-blur-md border-b border-oro/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo */}
            <a href="#" className="relative z-50 h-16 md:h-20 flex items-center">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F1a3129085020492a815984fdc29ecc30%2F774c63a5d7714541a78c3252cafc793c"
                alt="LUXOSA"
                className="h-full object-contain"
              />
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-12">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[11px] tracking-[0.25em] uppercase text-creme/60 hover:text-oro transition-colors duration-500 font-light"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA + Menu */}
            <div className="flex items-center gap-6">
              <a
                href="#contact"
                className="hidden md:block text-[11px] tracking-[0.2em] uppercase text-oro border border-oro/30 px-6 py-3 hover:bg-oro hover:text-noir transition-all duration-500"
              >
                Prenota
              </a>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden relative z-50 w-8 h-8 flex flex-col justify-center items-center gap-1.5"
              >
                <span className={`block w-6 h-[1px] bg-creme transition-all duration-500 ${menuOpen ? 'rotate-45 translate-y-[3.5px]' : ''}`} />
                <span className={`block w-6 h-[1px] bg-creme transition-all duration-500 ${menuOpen ? '-rotate-45 -translate-y-[3.5px]' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-40 bg-noir flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center gap-10">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.6 }}
                  className="font-serif text-3xl tracking-[0.2em] text-creme/80 hover:text-oro transition-colors duration-500"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="mt-6 text-[11px] tracking-[0.25em] uppercase text-oro border border-oro/30 px-8 py-4 hover:bg-oro hover:text-noir transition-all duration-500"
              >
                Prenota Esperienza
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
