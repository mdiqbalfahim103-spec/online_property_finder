import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, ShieldCheck, Sparkles, Building2 } from 'lucide-react';

export default function ContactPage({ onSelectTab }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'General Inquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate sending inquiry
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      interest: 'General Inquiry',
      message: ''
    });
    setSubmitted(false);
  };

  return (
    <div className="rf-hero-container">
      {/* Editorial Row (Exact match to Home Page) */}
      <div className="rf-hero-editorial-row" style={{ marginTop: '0.5rem', marginBottom: '2.5rem' }}>
        <div className="rf-hero-title-col">
          <h1 className="rf-hero-main-title">
            We're here to help you find your dream home.
          </h1>
        </div>
        <div className="rf-hero-subtitle-col">
          <p className="rf-hero-lead-text">
            Whether seeking luxury penthouses, agricultural estates, or listing your property, our team is at your service.
          </p>
          <a href="#inquiry-form" className="rf-hero-discover-link">
            Send message directly <span className="rf-arrow-indicator">→</span>
          </a>
        </div>
      </div>

      {/* Hero Visual Card with 28px Radius & Floating Contact Details Pill Bar */}
      <div className="rf-hero-visual-card" style={{ height: '520px', marginBottom: '5.5rem' }}>
        <div className="rf-hero-image-wrap">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80"
            alt="Corelogic executive reception and lounge"
            className="rf-hero-image"
          />
        </div>

        {/* Floating Horizontal Contact Pill Bar */}
        <div className="rf-search-pill-wrapper">
          <div className="rf-search-pill-form" style={{ padding: '0.75rem 2rem', justifyContent: 'space-between' }}>
            <div className="rf-pill-group">
              <label className="rf-pill-label">Email</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                contact@corelogic.com
              </div>
            </div>

            <div className="rf-pill-divider"></div>

            <div className="rf-pill-group">
              <label className="rf-pill-label">Direct Phone</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                01601790791
              </div>
            </div>

            <div className="rf-pill-divider"></div>

            <div className="rf-pill-group">
              <label className="rf-pill-label">Office</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                BGC Trust University Bangladesh
              </div>
            </div>

            <a
              href="#inquiry-form"
              className="rf-btn-registration"
              style={{ textDecoration: 'none', padding: '0.6rem 1.4rem' }}
            >
              <span>Get in Touch</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Contact Section */}
      <section className="rf-contact-main-section">
        <div className="rf-contact-layout-grid">
          {/* Left Column: Office Details & Contact Cards */}
          <div className="rf-contact-info-col">
            <div className="rf-contact-card primary-card">
              <div className="rf-contact-card-header">
                <div className="rf-cicon-circle">
                  <Building2 size={22} />
                </div>
                <div>
                  <h3>Global Headquarters</h3>
                  <span className="rf-cheader-sub">Corelogic Flagship Office</span>
                </div>
              </div>

              <div className="rf-contact-details-list">
                <div className="rf-cdetail-item">
                  <div className="rf-cdetail-icon">
                    <MapPin size={18} />
                  </div>
                  <div className="rf-cdetail-text">
                    <span className="rf-clabel">Office Location</span>
                    <p className="rf-cval">BGC Trust University Bangladesh, Chittagong, Bangladesh</p>
                  </div>
                </div>

                <div className="rf-cdetail-item">
                  <div className="rf-cdetail-icon">
                    <Phone size={18} />
                  </div>
                  <div className="rf-cdetail-text">
                    <span className="rf-clabel">Direct Telephone</span>
                    <a href="tel:01601790791" className="rf-cval rf-clink">01601790791</a>
                  </div>
                </div>

                <div className="rf-cdetail-item">
                  <div className="rf-cdetail-icon">
                    <Mail size={18} />
                  </div>
                  <div className="rf-cdetail-text">
                    <span className="rf-clabel">Direct Inquiries</span>
                    <a href="mailto:contact@corelogic.com" className="rf-cval rf-clink">contact@corelogic.com</a>
                  </div>
                </div>

                <div className="rf-cdetail-item">
                  <div className="rf-cdetail-icon">
                    <Clock size={18} />
                  </div>
                  <div className="rf-cdetail-text">
                    <span className="rf-clabel">Business Hours</span>
                    <p className="rf-cval">Sun – Thu: 9:00 AM – 6:00 PM BST<br />Sat: 10:00 AM – 3:00 PM BST</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Guarantees Box */}
            <div className="rf-contact-assurance-box">
              <div className="rf-assurance-item">
                <ShieldCheck size={20} className="rf-assurance-icon" />
                <div>
                  <h4>Privacy Guaranteed</h4>
                  <p>Your contact details remain strictly confidential and are never shared with unsolicited third parties.</p>
                </div>
              </div>
              <div className="rf-assurance-item">
                <MessageSquare size={20} className="rf-assurance-icon" />
                <div>
                  <h4>Under 2-Hour Response Time</h4>
                  <p>Our licensed property advisors review all incoming requests promptly during active hours.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="rf-contact-form-col">
            <div className="rf-form-card">
              {submitted ? (
                <div className="rf-form-success-state">
                  <div className="rf-success-badge">
                    <CheckCircle2 size={44} />
                  </div>
                  <h3>Inquiry Sent Successfully!</h3>
                  <p>
                    Thank you, <strong>{formData.name}</strong>. One of our dedicated real estate advisors will reach out to you at <strong>{formData.email}</strong> shortly.
                  </p>
                  <div className="rf-success-actions">
                    <button className="rf-btn-terracotta" onClick={handleReset}>
                      Send Another Inquiry
                    </button>
                    <button className="rf-btn-outline" onClick={() => onSelectTab && onSelectTab('properties')}>
                      Browse Properties
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="rf-inquiry-form">
                  <div className="rf-form-header">
                    <h2>Send Us a Direct Message</h2>
                    <p>Fill out the details below and an estate specialist will contact you.</p>
                  </div>

                  <div className="rf-form-row">
                    <div className="rf-form-group">
                      <label htmlFor="name" className="rf-form-label">
                        Full Name <span className="rf-req">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        placeholder="e.g. Eleanor Vance"
                        value={formData.name}
                        onChange={handleChange}
                        className="rf-input"
                      />
                    </div>

                    <div className="rf-form-group">
                      <label htmlFor="email" className="rf-form-label">
                        Email Address <span className="rf-req">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        placeholder="e.g. eleanor@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="rf-input"
                      />
                    </div>
                  </div>

                  <div className="rf-form-row">
                    <div className="rf-form-group">
                      <label htmlFor="phone" className="rf-form-label">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="e.g. +1 (555) 019-2834"
                        value={formData.phone}
                        onChange={handleChange}
                        className="rf-input"
                      />
                    </div>

                    <div className="rf-form-group">
                      <label htmlFor="interest" className="rf-form-label">
                        Area of Interest
                      </label>
                      <select
                        id="interest"
                        name="interest"
                        value={formData.interest}
                        onChange={handleChange}
                        className="rf-select"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Buying a Property">Buying a Property</option>
                        <option value="Renting / Leasing">Renting / Leasing</option>
                        <option value="Listing a Property">Listing a Property</option>
                        <option value="Commercial Leasing">Commercial Leasing</option>
                        <option value="Property Management">Property Management</option>
                      </select>
                    </div>
                  </div>

                  <div className="rf-form-group">
                    <label htmlFor="message" className="rf-form-label">
                      Message <span className="rf-req">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell us what you're looking for, preferred locations, budget, or timeline..."
                      value={formData.message}
                      onChange={handleChange}
                      className="rf-textarea"
                    />
                  </div>

                  <button
                    type="submit"
                    className="rf-btn-terracotta rf-submit-btn"
                    disabled={loading}
                  >
                    <span>{loading ? 'Sending...' : 'Send Message'}</span>
                    <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map or Location Highlight Banner */}
      <section className="rf-map-banner">
        <div className="rf-map-banner-inner">
          <div className="rf-map-info">
            <h3>Visit Our Queens Headquarters</h3>
            <p>Our consultation lounges are open for private appointments. Complimentary valet parking and refreshments provided.</p>
          </div>
          <div className="rf-map-badge">
            <MapPin size={18} className="rf-accent-pin" />
            <span>Queens, NY 11428</span>
          </div>
        </div>
      </section>
    </div>
  );
}
