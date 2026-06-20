import React from 'react';
import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import Button from './Button';

const PricingCard = ({ tier, index }) => {
  const isLuxe = tier.isPopular;

  const cardVariants = {
    hidden: { opacity: 0, y: 50 + index * 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 70,
        damping: 15,
        delay: index * 0.1
      }
    }
  };

  return (
    <motion.div
      className={`pricing-card ${isLuxe ? 'pricing-card-popular' : ''}`}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      animate={isLuxe ? {
        boxShadow: [
          "0 10px 30px rgba(27, 31, 59, 0.08), 0 0 0 1px rgba(201, 168, 76, 0.2)",
          "0 10px 35px rgba(201, 168, 76, 0.25), 0 0 8px rgba(201, 168, 76, 0.5)",
          "0 10px 30px rgba(27, 31, 59, 0.08), 0 0 0 1px rgba(201, 168, 76, 0.2)"
        ]
      } : {}}
      transition={isLuxe ? {
        boxShadow: {
          repeat: Infinity,
          duration: 3,
          ease: "easeInOut"
        }
      } : {}}
    >
      {isLuxe && (
        <div className="pricing-card-badge">
          {tier.badge}
        </div>
      )}

      <div className="pricing-card-header">
        <h3 className="pricing-card-name">{tier.name}</h3>
        <p className="pricing-card-desc">{tier.desc}</p>
        <div className="pricing-card-price-container">
          <span className="pricing-card-currency">$</span>
          <span className="pricing-card-price">{tier.price.replace('$', '')}</span>
          <span className="pricing-card-period">/{tier.period.replace('per ', '')}</span>
        </div>
      </div>

      <div className="pricing-card-divider"></div>

      <ul className="pricing-card-features">
        {tier.features.map((feature, idx) => (
          <li key={idx} className="pricing-card-feature">
            <FiCheck className="pricing-check-icon" />
            <span className="pricing-feature-text">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="pricing-card-footer">
        <Button 
          variant={isLuxe ? 'gold' : 'outlineNavy'} 
          className="w-full pricing-card-btn"
          onClick={() => {
            const contactSection = document.getElementById('contact');
            if (contactSection) {
              contactSection.scrollIntoView({ behavior: 'smooth' });
              // Prefill or focus can be triggered if desired
            }
          }}
          isPulse={isLuxe}
        >
          {tier.cta}
        </Button>
      </div>
    </motion.div>
  );
};

export default PricingCard;
