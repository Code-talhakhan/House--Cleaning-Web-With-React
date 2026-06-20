import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { BsStars } from 'react-icons/bs';
import Button from './ui/Button';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', target: 'home' },
    { name: 'Services', target: 'services' },
    { name: 'About', target: 'about' },
    { name: 'Pricing', target: 'pricing' },
    { name: 'Contact', target: 'contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const scrollPosition = window.scrollY + 120;
      for (const link of navLinks) {
        const el = document.getElementById(link.target);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.target);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const logoVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const navLinksContainerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
  };

  return (
    <>
      <motion.nav
        className={`navbar-container ${isScrolled ? 'glass-nav navbar-scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      >
        <div className="navbar-content">
          <motion.div
            className="navbar-logo-container"
            variants={logoVariants}
            initial="hidden"
            animate="visible"
          >
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
              className="navbar-logo"
            >
              <BsStars className="logo-sparkle-icon" />
              <span className="logo-text">LuminaClean <span className="logo-gold-text">Pro</span></span>
            </a>
          </motion.div>

          <motion.div
            className="navbar-desktop-links"
            variants={navLinksContainerVariants}
            initial="hidden"
            animate="visible"
          >
            {navLinks.map((link, idx) => (
              <motion.div key={idx} variants={linkVariants}>
                <a
                  href={`#${link.target}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.target); }}
                  className={`navbar-link ${activeSection === link.target ? 'navbar-link-active' : ''}`}
                >
                  {link.name}
                </a>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="navbar-cta-container"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>
              <Button variant="gold" isPulse={true} className="navbar-cta-btn">
                Book Now
              </Button>
            </a>
          </motion.div>

          <div className="navbar-hamburger" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FiX className="hamburger-icon" /> : <FiMenu className="hamburger-icon" />}
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="navbar-mobile-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <div className="navbar-mobile-links">
                {navLinks.map((link, idx) => (
                  <a
                    key={idx}
                    href={`#${link.target}`}
                    className={`navbar-mobile-link ${activeSection === link.target ? 'navbar-mobile-link-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.target);
                      setIsOpen(false);
                    }}
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                    setIsOpen(false);
                  }}
                  className="w-full"
                >
                  <Button variant="gold" isPulse={true} className="w-full mt-4">
                    Book Now
                  </Button>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;