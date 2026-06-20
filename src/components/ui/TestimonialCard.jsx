import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaQuoteRight } from 'react-icons/fa';

const TestimonialCard = ({ testimonial, index }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 15,
        delay: index * 0.2
      }
    }
  };

  const starContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: index * 0.2 + 0.3
      }
    }
  };

  const starVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { type: 'spring', stiffness: 200, damping: 10 }
    }
  };

  return (
    <motion.div
      className="testimonial-card"
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className="testimonial-quote-icon">
        <FaQuoteRight />
      </div>

      <motion.div 
        className="testimonial-stars"
        variants={starContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {[...Array(testimonial.rating)].map((_, i) => (
          <motion.span key={i} variants={starVariants}>
            <FaStar className="star-icon" />
          </motion.span>
        ))}
      </motion.div>

      <p className="testimonial-text">"{testimonial.text}"</p>

      <div className="testimonial-client-info">
        <div className="testimonial-avatar-container">
          <img 
            src={testimonial.avatar} 
            alt={testimonial.name} 
            className="testimonial-avatar" 
          />
        </div>
        <div className="testimonial-details">
          <h4 className="testimonial-name">{testimonial.name}</h4>
          <span className="testimonial-role">{testimonial.role}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
