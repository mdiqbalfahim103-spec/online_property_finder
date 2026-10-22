import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function CTASection({ onOpenAuth }) {
  return (
    <section className="rf-cta-section">
      <div className="rf-cta-banner">
        {/* Dark house backdrop image */}
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury architectural property at dusk"
          className="rf-cta-backdrop-img"
          loading="lazy"
        />
        <div className="rf-cta-dark-overlay"></div>

        {/* Content */}
        <div className="rf-cta-content">
          <span className="rf-cta-pill-eyebrow">Start Your Real Estate Journey</span>
          <h2 className="rf-cta-title">Ready to Find Your Dream Property?</h2>
          <p className="rf-cta-subtitle">
            Whether you're buying, selling, or investing, our team is here to help.
          </p>

          {/* Terracotta pill button */}
          <div className="rf-cta-action-row">
            <button
              type="button"
              className="rf-btn-registration"
              onClick={onOpenAuth}
            >
              <span>Registration</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
