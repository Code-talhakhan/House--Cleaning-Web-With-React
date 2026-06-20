import React from 'react';
import { motion } from 'framer-motion';
import { FiFacebook, FiInstagram, FiTwitter, FiLinkedin } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';
import data from '../constants/data';

const Footer = () => {
  const currentYear = new Date().getFullYear();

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

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } }
  };

  const columnVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80, damping: 15 } }
  };

  const socialVariants = {
    hover: { scale: 1.25, rotate: 8, color: '#C9A84C', transition: { type: 'spring', stiffness: 300, damping: 10 } }
  };

  return (
    <footer className="footer-section">
      <div className="footer-container">
        <motion.div
          className="footer-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="footer-column" variants={columnVariants}>
            <div className="footer-logo">
              <HiSparkles className="logo-sparkle-icon" />
              <span>LuminaClean <span className="logo-gold-text">Pro</span></span>
            </div>
            <p className="footer-tagline">{data.tagline}</p>
            <p className="footer-description">
              Elevating clean to an art form. Premium cleaning services for upscale residences and corporate headquarters in the USA.
            </p>
          </motion.div>

          <motion.div className="footer-column" variants={columnVariants}>
            <h3 className="footer-column-title">Quick Links</h3>
            <ul className="footer-links">
              {['home', 'services', 'about', 'pricing', 'contact'].map((section) => (
                <li key={section}>
                  <a
                    href={`#${section}`}
                    onClick={(e) => { e.preventDefault(); scrollToSection(section); }}
                    className="footer-link"
                  >
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="footer-column" variants={columnVariants}>
            <h3 className="footer-column-title">Services</h3>
            <ul className="footer-links">
              <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} className="footer-link">Residential Bliss</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} className="footer-link">Corporate Precision</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} className="footer-link">The Lumina Deep Clean</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} className="footer-link">Bespoke Clean Plans</a></li>
            </ul>
          </motion.div>

          <motion.div className="footer-column" variants={columnVariants}>
            <h3 className="footer-column-title">Concierge Desk</h3>
            <ul className="footer-contact-info">
              <li>
                <span className="contact-label-footer">Tel: </span>
                <a href={`tel:${data.contactInfo.phone}`} className="footer-contact-link">{data.contactInfo.phone}</a>
              </li>
              <li>
                <span className="contact-label-footer">Email: </span>
                <a href={`mailto:${data.contactInfo.email}`} className="footer-contact-link">{data.contactInfo.email}</a>
              </li>
              <li>
                <span className="contact-label-footer">HQ: </span>
                <span className="footer-contact-text">{data.contactInfo.address}</span>
              </li>
              <li>
                <span className="contact-label-footer">Hours: </span>
                <span className="footer-contact-text">{data.contactInfo.hours}</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} {data.brandName}. All rights reserved. Made with luxury standards.
          </p>
          <div className="footer-social-icons">
            <motion.a href="#" className="social-icon-link" variants={socialVariants} whileHover="hover"><FiFacebook /></motion.a>
            <motion.a href="#" className="social-icon-link" variants={socialVariants} whileHover="hover"><FiInstagram /></motion.a>
            <motion.a href="#" className="social-icon-link" variants={socialVariants} whileHover="hover"><FiTwitter /></motion.a>
            <motion.a href="#" className="social-icon-link" variants={socialVariants} whileHover="hover"><FiLinkedin /></motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;