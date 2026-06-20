import React from 'react';
import { FiCheck } from 'react-icons/fi';
import data from '../constants/data';

const WhyChooseUs = () => {
  return (
    <section id="about" className="why-choose-us-section section-padding">
      <div className="why-choose-us-container">

        <div className="section-title-container" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="section-tagline" style={{ display: 'block', color: '#E3C878', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            The Lumina Standard
          </span>
          <h2 className="section-main-title" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
            Why Discriminating Clients Choose Us
          </h2>
          <p className="section-subtitle" style={{ maxWidth: '600px', margin: '0 auto', opacity: 0.8 }}>
            We combine hospitality-grade standards with rigorous premium processes to deliver impeccable results.
          </p>
        </div>

        <div className="why-choose-us-grid">
          <div className="why-choose-us-image-container zoom-img-container">
            <img
              src="/images/why_choose_us.png"
              alt="LuminaClean Pro Professional Cleaner"
              className="why-choose-us-image zoom-img"
            />
          </div>

          <div className="why-choose-us-content">
            <div className="why-choose-us-features">
              {data.whyChooseUs.map((item, idx) => (
                <div key={idx} className="why-choose-us-item">
                  <div className="checkmark-icon-container">
                    <FiCheck className="checkmark-icon" />
                  </div>
                  <div className="why-choose-us-text">
                    <h4 className="why-choose-us-item-title">{item.title}</h4>
                    <p className="why-choose-us-item-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="stats-container">
          <div className="stats-grid">
            {data.stats.map((stat, idx) => (
              <div key={idx} className="stat-card">
                <div className="stat-number-container">
                  <span className="stat-number">{stat.number}</span>
                  <span className="stat-suffix">{stat.suffix}</span>
                </div>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;