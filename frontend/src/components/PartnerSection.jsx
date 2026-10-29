import React from 'react';

export default function PartnerSection() {
  return (
    <section className="rf-partner-section">
      <div className="rf-partner-top-row">
        <h2 className="rf-partner-title">
          Why Choose Corelogic? Your
          <br />
          Trusted Partner in Real Estate
        </h2>
        <p className="rf-partner-lead-desc">
          At Corelogic we go beyond just listings. We're here to provide a seamless, transparent, and trusted real estate experience. With cutting-edge technology, industry expertise, and a customer-first approach, we make buying, selling, and investing in property straightforward and successful.
        </p>
      </div>

      <div className="rf-partner-main-grid">
        {/* 4 Feature blocks */}
        <div className="rf-partner-features-4col">
          <div className="rf-partner-feature-item">
            <h4>Trusted by Thousands</h4>
            <p>
              Join a growing community of satisfied buyers and sellers who rely on Corelogic for a secure and rewarding real estate experience. Our reputation is built on trust, transparency, and delivering results.
            </p>
          </div>

          <div className="rf-partner-feature-item">
            <h4>Seamless and Transparent Process</h4>
            <p>
              We prioritize a hassle-free journey for all our clients. From listing to closing, our process is designed to be clear, straightforward, and fully transparent—so you stay informed and in control.
            </p>
          </div>

          <div className="rf-partner-feature-item">
            <h4>Local Market Expertise</h4>
            <p>
              Our team is deeply connected with local markets and trends, giving you insights that add value to every property decision. Benefit from the knowledge of agents who understand your area inside and out.
            </p>
          </div>

          <div className="rf-partner-feature-item">
            <h4>Advanced Technology for Better Results</h4>
            <p>
              Corelogic combines powerful search tools and data analytics to match you with the best properties or buyers quickly and efficiently. Discover the advantage of a tech-driven real estate platform.
            </p>
          </div>
        </div>

        {/* Stats Row + House Image on Right */}
        <div className="rf-partner-stats-and-photo">
          <div className="rf-partner-stats-row">
            <div className="rf-partner-stat-box">
              <span className="rf-partner-stat-num">+100</span>
              <span className="rf-partner-stat-lbl">Units Ready</span>
            </div>
            <div className="rf-partner-stat-box">
              <span className="rf-partner-stat-num">+60K</span>
              <span className="rf-partner-stat-lbl">Customers</span>
            </div>
            <div className="rf-partner-stat-box">
              <span className="rf-partner-stat-num">+70K</span>
              <span className="rf-partner-stat-lbl">Reviews</span>
            </div>
          </div>

          <div className="rf-partner-photo-card">
            <img
              src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&h=800&q=85"
              alt="Blue modern craftsman luxury house"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
