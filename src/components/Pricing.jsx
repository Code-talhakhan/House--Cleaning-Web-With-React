import React from 'react';
import { FiCheck } from 'react-icons/fi';
import data from '../constants/data';

const Pricing = () => {
  return (
    <section id="pricing" className="pricing-section section-padding">
      <div className="pricing-container">

        <div className="section-title-container" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="section-tagline" style={{ display: 'block', color: '#E3C878', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            Transparent Rates
          </span>
          <h2 className="section-main-title" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
            Invest in Your Peace of Mind
          </h2>
          <p className="section-subtitle" style={{ maxWidth: '600px', margin: '0 auto', opacity: 0.8 }}>
            Select from our carefully curated service packages. No hidden fees, cancel or reschedule anytime.
          </p>
        </div>

        <div className="pricing-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center', marginTop: '2rem' }}>
          {data.pricing.map((tier, index) => (
            <div
              key={index}
              className={`pricing-card ${tier.isPopular ? 'pricing-card-popular' : ''}`}
              style={{
                border: tier.isPopular ? '2px solid #E3C878' : '1px solid rgba(255,255,255,0.1)',
                padding: '2.5rem',
                borderRadius: '12px',
                width: '320px',
                position: 'relative',
                background: 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(10px)'
              }}
            >
              {tier.isPopular && (
                <span className="popular-badge" style={{ position: 'absolute', top: '15px', right: '15px', background: '#E3C878', color: '#000', padding: '2px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                  {tier.badge}
                </span>
              )}

              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{tier.name}</h3>
              <p style={{ opacity: 0.7, fontSize: '0.9rem', marginBottom: '1.5rem', minHeight: '50px' }}>{tier.desc}</p>

              <div style={{ marginBottom: '2rem' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#E3C878' }}>{tier.price}</span>
                <span style={{ opacity: 0.6, marginLeft: '5px' }}>/{tier.period}</span>
              </div>

              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2.5rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {tier.features.map((feature, fIdx) => (
                  <li key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', opacity: 0.9 }}>
                    <FiCheck style={{ color: '#E3C878', flexShrink: 0 }} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`btn ${tier.isPopular ? 'btn-gold' : 'btn-outline'}`}
                style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Pricing;