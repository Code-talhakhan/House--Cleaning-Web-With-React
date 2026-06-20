import React from 'react';
import { motion } from 'framer-motion';

const SectionTitle = ({ 
  tagline, 
  title, 
  subtitle, 
  align = 'center', 
  light = false 
}) => {
  const alignClass = align === 'left' ? 'text-left' : 'text-center';
  const flexAlign = align === 'left' ? 'items-start' : 'items-center';

  return (
    <div className={`section-header ${alignClass} ${flexAlign}`}>
      {tagline && (
        <motion.span 
          className="section-tagline"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {tagline}
        </motion.span>
      )}
      
      {title && (
        <motion.h2 
          className={`section-title ${light ? 'shimmer-text-light' : 'shimmer-text'}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
        >
          {title}
        </motion.h2>
      )}

      {align !== 'left' && <div className="section-divider-line"></div>}

      {subtitle && (
        <motion.p 
          className={`section-subtitle ${light ? 'text-light-muted' : 'text-dark-muted'}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

export default SectionTitle;
