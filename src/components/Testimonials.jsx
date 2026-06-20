import React from 'react';
import SectionTitle from './ui/SectionTitle';
import TestimonialCard from './ui/TestimonialCard';
import data from '../constants/data';

const Testimonials = () => {
  return (
    <section className="testimonials-section section-padding">
      <div className="testimonials-container">
        <SectionTitle
          tagline="Client Praise"
          title="What Our Cleaners Leave Behind"
          subtitle="Read the words of luxury property owners and leading corporations who experience the LuminaClean standard."
        />
        <div className="testimonials-grid">
          {data.testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;