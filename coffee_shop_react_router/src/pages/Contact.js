import React, { useState } from 'react';
import api from '../api';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'sending', text: '' });
    try {
      const res = await api.sendContactMessage(formData.name, formData.email, formData.message);
      setStatus({ state: 'success', text: res.message });
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({ state: 'error', text: err.message });
    }
  };

  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      <p>Address: MM Colony Road, Kaveri Nagar, Villapuram, Madurai - 12.</p>
      <p>Email: aravind@coffeecafe.com</p>
      <p>Phone: +91 9344186679</p>

      {/* Google Map Embed */}
      <div className="map-container">
        <iframe
          title="Coffee Cafe Location"
          src="https://www.google.com/maps?q=MM+Colony+Road,+Kaveri+Nagar,+Villapuram,+Madurai+-+12&output=embed"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-group">
          <label>Name:</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Message:</label>
          <textarea name="message" rows="4" value={formData.message} onChange={handleChange} required />
        </div>

        <button type="submit" disabled={status.state === 'sending'}>
          {status.state === 'sending' ? 'Sending…' : 'Send Message'}
        </button>

        {status.state === 'success' && <p style={{ color: 'green' }}>{status.text}</p>}
        {status.state === 'error' && <p style={{ color: 'crimson' }}>{status.text}</p>}
      </form>
    </div>
  );
};

export default Contact;