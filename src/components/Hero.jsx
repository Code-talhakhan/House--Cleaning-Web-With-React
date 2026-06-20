import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiAward, FiShield, FiCalendar } from 'react-icons/fi';
import Button from './ui/Button';
import data from '../constants/data';

const Hero = () => {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const badgeIcon = (index) => {
    const iconClass = "hero-badge-icon";
    switch (index) {
      case 0: return <FiAward className={iconClass} />;
      case 1: return <FiCheckCircle className={iconClass} />;
      case 2: return <FiShield className={iconClass} />;
      case 3: return <FiCalendar className={iconClass} />;
      default: return <FiCheckCircle className={iconClass} />;
    }
  };

  return (
    <section id="home" className="hero-section parallax-bg">
      <div className="hero-overlay"></div>

      <div className="hero-container">
        <div className="hero-content">
          <motion.p
            className="hero-pretitle"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Luxury Cleaning Services
          </motion.p>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: -60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 50, damping: 15, delay: 0.2 }}
          >
            Spotless Spaces.<br />
            <span className="text-gold-accent">Elevated Living.</span>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {data.description}
          </motion.p>

          <motion.div
            className="hero-actions"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>
                <Button variant="gold" isPulse={true}>Get Free Quote</Button>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>
                <Button variant="outline">Our Services</Button>
              </a>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="hero-badges-container"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12, delayChildren: 1.0 } }
          }}
        >
          {data.trustBadges.map((badge, idx) => (
            <motion.div
              key={idx}
              className="hero-badge-card"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
              }}
              whileHover={{ y: -5, scale: 1.03 }}
            >
              {badgeIcon(idx)}
              <span className="hero-badge-text">{badge}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="shape-divider">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0c26.9,4.41,54.67,10.66,82.47,15.68C154.27,28.56,228.78,67.36,321.39,56.44Z" className="shape-fill"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;