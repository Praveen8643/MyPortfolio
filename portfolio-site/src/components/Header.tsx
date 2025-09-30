import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { useMagneticHover } from '../hooks/useMagneticHover';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Magnetic hover refs for navigation items
  const navMagneticRefs = NAV_ITEMS.map(() => useMagneticHover({ strength: 0.15, range: 30 }));
  const logoMagneticRef = useMagneticHover({ strength: 0.1, range: 25 });
  const socialMagneticRefs = [
    useMagneticHover({ strength: 0.2, range: 35 }),
    useMagneticHover({ strength: 0.2, range: 35 }),
    useMagneticHover({ strength: 0.2, range: 35 })
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            ref={logoMagneticRef as React.RefObject<HTMLDivElement>}
            whileHover={{ scale: 1.05 }}
            className="flex-shrink-0"
          >
            <span className="text-2xl font-bold gradient-text">
              Ram Vanapalli
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {NAV_ITEMS.map((item, index) => (
              <motion.button
                key={item.name}
                ref={navMagneticRefs[index] as React.RefObject<HTMLButtonElement>}
                onClick={() => scrollToSection(item.href)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="text-slate-300 hover:text-white transition-colors duration-200 font-medium relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-teal-500 group-hover:w-full transition-all duration-300"></span>
              </motion.button>
            ))}
          </nav>

          {/* Social Links */}
          <div className="hidden md:flex items-center space-x-4">
            <motion.a
              ref={socialMagneticRefs[0] as React.RefObject<HTMLAnchorElement>}
              href="https://github.com/RamVanapalli"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 5 }}
              className="text-slate-400 hover:text-white transition-colors duration-200 group"
            >
              <Github size={20} className="group-hover:drop-shadow-lg group-hover:drop-shadow-cyan-500/50 transition-all duration-300" />
            </motion.a>
            <motion.a
              ref={socialMagneticRefs[1] as React.RefObject<HTMLAnchorElement>}
              href="https://linkedin.com/in/ramvanapalli"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: -5 }}
              className="text-slate-400 hover:text-white transition-colors duration-200 group"
            >
              <Linkedin size={20} className="group-hover:drop-shadow-lg group-hover:drop-shadow-cyan-500/50 transition-all duration-300" />
            </motion.a>
            <motion.a
              ref={socialMagneticRefs[2] as React.RefObject<HTMLAnchorElement>}
              href="mailto:swamysitharam.vanapalli@snhu.edu"
              whileHover={{ scale: 1.2 }}
              className="text-slate-400 hover:text-white transition-colors duration-200 group"
            >
              <Mail size={20} className="group-hover:drop-shadow-lg group-hover:drop-shadow-cyan-500/50 transition-all duration-300" />
            </motion.a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-300 hover:text-white transition-colors duration-200"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-slate-700"
          >
            <div className="px-4 py-4 space-y-2">
              {NAV_ITEMS.map((item) => (
                <motion.button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  whileHover={{ x: 10 }}
                  className="block w-full text-left text-slate-300 hover:text-white transition-colors duration-200 py-2"
                >
                  {item.name}
                </motion.button>
              ))}
              <div className="flex space-x-4 pt-4 border-t border-slate-700">
                <a
                  href="https://github.com/RamVanapalli"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://linkedin.com/in/ramvanapalli"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="mailto:swamysitharam.vanapalli@snhu.edu"
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;