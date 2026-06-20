import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';

const ServiceCard = ({ service, index }) => {
  // Map icons from react-icons/fi
  const getIcon = (id) => {
    switch (id) {
      case 'home-cleaning':
        return <Icons.FiHome className="service-icon" />;
      case 'office-cleaning':
        return <Icons.FiBriefcase className="service-icon" />;
      case 'deep-cleaning':
        return <HiSparkles className="service-icon" />;
      default:
        return <Icons.FiCheck className="service-icon" />;
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.92, y: 30 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
        delay: index * 0.15
      }
    }
  };

  return (
    <motion.div
      className="service-card"
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      whileHover={{ 
        y: -8, 
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)"
      }}
    >
      <div className="service-card-icon-container">
        {getIcon(service.id)}
      </div>
      
      <div className="service-card-img-container zoom-img-container">
        <img 
          src={service.image} 
          alt={service.title} 
          className="service-card-img zoom-img" 
        />
      </div>

      <div className="service-card-content">
        <h3 className="service-card-title">{service.title}</h3>
        <p className="service-card-description">{service.description}</p>
        
        <ul className="service-card-features">
          {service.features.map((feat, idx) => (
            <li key={idx} className="service-card-feature-item">
              <Icons.FiCheck className="feature-check" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <a href="#contact" className="service-card-link">
          <span>Learn More</span>
          <Icons.FiArrowRight className="link-arrow" />
        </a>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
