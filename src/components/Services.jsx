import React from 'react';
import SectionTitle from './ui/SectionTitle';
import ServiceCard from './ui/ServiceCard';
import data from '../constants/data';

const Services = () => {
  return (
    <section id="services" className="services-section section-padding">
      <div className="services-container">
        <SectionTitle
          tagline="Our Elite Services"
          title="Spotless Solutions Tailored For You"
          subtitle="We deliver a premium cleaning experience designed for high-end residential homes and executive corporate spaces."
        />
        <div className="services-grid">
          {data.services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;