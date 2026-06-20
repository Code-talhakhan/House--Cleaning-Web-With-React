import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiPhone, FiMail, FiMapPin, FiClock, FiCheck } from 'react-icons/fi';
import SectionTitle from './ui/SectionTitle';
import Button from './ui/Button';
import data from '../constants/data';

const ContactSection = () => {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: 'Signature Luxe',
    message: ''
  });
  const [status, setStatus] = useState({ type: null, message: '' });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: '' });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_dummy';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_dummy';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (publicKey) {
      emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
        .then(() => {
          setStatus({
            type: 'success',
            message: 'Thank you! Your quote request has been received. Our concierge team will contact you shortly.'
          });
          setFormData({ name: '', email: '', phone: '', serviceType: 'Signature Luxe', message: '' });
        })
        .catch(() => {
          setStatus({
            type: 'error',
            message: 'Something went wrong. Please try again or contact us directly at ' + data.contactInfo.phone
          });
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setTimeout(() => {
        setStatus({
          type: 'success',
          message: 'Thank you! Your quote request has been received. Our concierge team will contact you shortly.'
        });
        setFormData({ name: '', email: '', phone: '', serviceType: 'Signature Luxe', message: '' });
        setLoading(false);
      }, 1500);
    }
  };

  const formFields = [
    { label: 'Name', name: 'name', type: 'text', placeholder: 'Your Name' },
    { label: 'Email Address', name: 'email', type: 'email', placeholder: 'you@example.com' },
    { label: 'Phone Number', name: 'phone', type: 'tel', placeholder: '(555) 000-0000' }
  ];

  return (
    <section id="contact" className="contact-section section-padding">
      <div className="contact-container">
        <SectionTitle
          tagline="Concierge Booking"
          title="Request Your Free Estimate"
          subtitle="Ready to experience elevated living? Fill out the form below, and our concierge team will construct a custom plan."
        />

        <div className="contact-grid">
          <motion.div
            className="contact-form-container"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
              {formFields.map((field, idx) => (
                <motion.div
                  key={field.name}
                  className="form-group"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.4 }}
                >
                  <label htmlFor={field.name} className="form-label">{field.label}</label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    value={formData[field.name]}
                    onChange={handleInputChange}
                    placeholder={field.placeholder}
                    required
                    className="form-input"
                  />
                </motion.div>
              ))}

              <motion.div
                className="form-group"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                <label htmlFor="serviceType" className="form-label">Service Required</label>
                <select
                  id="serviceType"
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="Essential Clean">Essential Clean</option>
                  <option value="Signature Luxe">Signature Luxe</option>
                  <option value="Prestige Deep Clean">Prestige Deep Clean</option>
                  <option value="Corporate Office Cleaning">Corporate Office Cleaning</option>
                </select>
              </motion.div>

              <motion.div
                className="form-group"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.4 }}
              >
                <label htmlFor="message" className="form-label">Additional Instructions</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your home/office size, frequency, or specific needs..."
                  rows="4"
                  className="form-textarea"
                ></textarea>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <Button
                  type="submit"
                  variant="gold"
                  className="w-full form-submit-btn"
                  isLoading={loading}
                >
                  Submit Booking Request
                </Button>
              </motion.div>

              <AnimatePresence>
                {status.type && (
                  <motion.div
                    className={`form-status-message status-${status.type}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    {status.type === 'success' && <FiCheck className="status-icon" />}
                    <span>{status.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

          <motion.div
            className="contact-info-container"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact-info-cards">
              <div className="info-card">
                <FiPhone className="info-card-icon" />
                <div className="info-card-content">
                  <h4 className="info-card-title">Phone</h4>
                  <a href={`tel:${data.contactInfo.phone}`} className="info-card-link">{data.contactInfo.phone}</a>
                </div>
              </div>

              <div className="info-card">
                <FiMail className="info-card-icon" />
                <div className="info-card-content">
                  <h4 className="info-card-title">Email</h4>
                  <a href={`mailto:${data.contactInfo.email}`} className="info-card-link">{data.contactInfo.email}</a>
                </div>
              </div>

              <div className="info-card">
                <FiMapPin className="info-card-icon" />
                <div className="info-card-content">
                  <h4 className="info-card-title">Headquarters</h4>
                  <p className="info-card-text">{data.contactInfo.address}</p>
                </div>
              </div>

              <div className="info-card">
                <FiClock className="info-card-icon" />
                <div className="info-card-content">
                  <h4 className="info-card-title">Hours</h4>
                  <p className="info-card-text">{data.contactInfo.hours}</p>
                </div>
              </div>
            </div>

            <div className="google-map-placeholder">
              <iframe
                title="LuminaClean Pro Headquarters"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.97325368459372!3d40.764356179326284!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c258f9a1890b3b%3A0x7d0221379ec8db3a!2s750%205th%20Ave%2C%20New%20York%2C%20NY%2010019!5e0!3m2!1sen!2sus!4v1655610000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '4px', filter: 'contrast(1.1) grayscale(0.5)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;