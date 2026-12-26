import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active link detector
      const sections = ['home', 'about', 'experience', 'projects', 'services', 'skills', 'devlab', 'contact'];
      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a href="#home" className="flex items-center space-x-2 text-xl font-bold tracking-wider group">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-extrabold group-hover:text-cyan-300 transition-colors">
              AM
            </span>
            <span className="text-slate-300 group-hover:text-white transition-colors text-sm font-medium tracking-widest uppercase hidden sm:inline-block">
              .dev
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-sm font-medium text-slate-400 hover:text-white transition-colors py-2 group"
              >
                {link.name}
                {activeSection === link.href.substring(1) && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-400 to-purple-500"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {/* Micro-glow line on hover */}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 group-hover:w-full transition-all duration-300 opacity-50" />
              </a>
            ))}
          </div>

          {/* Socials / Action Button */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://github.com/MewadaAnkit"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-cyan-400 transition-colors p-2 rounded-full hover:bg-slate-900 border border-transparent hover:border-slate-800"
              aria-label="GitHub"
            >
              <FiGithub className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/ankit-mewada47"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-purple-400 transition-colors p-2 rounded-full hover:bg-slate-900 border border-transparent hover:border-slate-800"
              aria-label="LinkedIn"
            >
              <FiLinkedin className="w-4 h-4" />
            </a>
            <a
              href="/Ankit_Mewada_Resume.pdf"
              download="Ankit_Mewada_Resume.pdf"
              className="px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-slate-200 border border-slate-700 hover:border-cyan-500/60 hover:text-cyan-400 rounded-full transition-all duration-300 inline-flex items-center gap-1.5"
              title="Download Resume"
            >
              <FiDownload className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-900 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-white p-2 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-[280px] bg-slate-950/95 border-l border-slate-900/60 backdrop-blur-xl z-55 flex flex-col justify-between p-8 md:hidden"
          >
            <div className="space-y-8 mt-16">
              <div className="flex justify-between items-center border-b border-slate-900 pb-4">
                <span className="text-xl font-bold tracking-widest bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                  ANKIT
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <FiX className="w-6 h-6" />
                </button>
              </div>
              <div className="flex flex-col space-y-6">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-lg font-medium transition-colors ${
                      activeSection === link.href.substring(1)
                        ? 'text-cyan-400 font-semibold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex space-x-4">
                <a
                  href="https://github.com/MewadaAnkit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white"
                  aria-label="GitHub"
                >
                  <FiGithub className="w-6 h-6" />
                </a>
                <a
                  href="https://www.linkedin.com/in/ankit-mewada47"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white"
                  aria-label="LinkedIn"
                >
                  <FiLinkedin className="w-6 h-6" />
                </a>
                <a href="mailto:ankitmewada1402@gmail.com" className="text-slate-400 hover:text-white">
                  <FiMail className="w-6 h-6" />
                </a>
              </div>
              <a
                href="/Ankit_Mewada_Resume.pdf"
                download="Ankit_Mewada_Resume.pdf"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 bg-slate-900 border border-slate-700 rounded-lg text-slate-100 font-bold text-sm"
              >
                <FiDownload className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </a>
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="block text-center w-full py-3 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-lg text-slate-900 font-bold text-sm"
              >
                Get In Touch
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
