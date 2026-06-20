import React from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiClock, FiCheckSquare, FiCoffee } from 'react-icons/fi';
import SectionTitle from './ui/SectionTitle';
import data from '../constants/data';

const HowItWorks = () => {
  const getIcon = (idx) => {
    const iconClass = "process-step-icon";
    switch (idx) {
      case 0: return <FiCalendar className={iconClass} />;
      case 1: return <FiClock className={iconClass} />;
      case 2: return <FiCheckSquare className={iconClass} />;
      case 3: return <FiCoffee className={iconClass} />;
      default: return <FiCheckSquare className={iconClass} />;
    }
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.25 } }
  };

  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: { scaleX: 1, transition: { duration: 1.2, ease: 'easeInOut' } }
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80, damping: 15 } }
  };

  const iconVariants = {
    hidden: { scale: 0, rotate: -45 },
    visible: { scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 120, damping: 10, delay: 0.2 } }
  };

  return (
    <section className="how-it-works-section section-padding">
      <div className="how-it-works-container">
        <SectionTitle
          tagline="Our Elite Process"
          title="How We Deliver Perfection"
          subtitle="A seamless, high-touch experience from initial booking to the final spotless walkthrough."
          light={true}
        />

        <div className="process-timeline-container">
          <motion.div
            className="process-connecting-line"
            variants={lineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          ></motion.div>

          <motion.div
            className="process-steps-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {data.process.map((step, idx) => (
              <motion.div
                key={idx}
                className="process-step-card"
                variants={stepVariants}
              >
                <div className="process-step-icon-outer">
                  <motion.div
                    className="process-step-icon-inner"
                    variants={iconVariants}
                  >
                    {getIcon(idx)}
                  </motion.div>
                  <span className="process-step-number">{step.step}</span>
                </div>

                <div className="process-step-content">
                  <h3 className="process-step-title">{step.title}</h3>
                  <p className="process-step-desc">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;