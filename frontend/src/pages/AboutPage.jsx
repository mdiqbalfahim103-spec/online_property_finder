import React, { useState, useEffect } from 'react';
import { Target, Eye, ShieldCheck, Heart, Sparkles, Award, Users, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import { api } from '../api/client';

const INITIAL_TEAM = [
  {
    id: 1,
    name: 'Alexander Wright',
    role: 'Chief Executive Officer & Founder',
    bio: 'Former senior real estate director with 16+ years pioneering urban living developments in New York and London.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    name: 'Marcus Sterling',
    role: 'Head of Architecture & Design',
    bio: 'Award-winning architectural designer championing biophilic spaces, luxury minimalism, and energy-neutral residences.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    name: 'Elena Rostova',
    role: 'Chief Operations & Leasing Officer',
    bio: 'Oversees asset governance and our digital tenant-experience platform with deep legal and leasing expertise.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 4,
    name: 'David Chen',
    role: 'VP of Technology & Product',
    bio: 'Pioneered AI-driven valuation systems and frictionless lease contracts for over 150,000 real estate transactions.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80'
  }
];

export default function AboutPage({ onSelectTab }) {
  const stats = [
    { value: '+100', label: 'Units Ready', sub: 'Hand-picked luxury residences' },
    { value: '+60K', label: 'Satisfied Customers', sub: 'Across 14 major metropolitan hubs' },
    { value: '+70K', label: 'Verified Reviews', sub: '4.9/5 star satisfaction rate' },
    { value: '99.4%', label: 'Closing Efficiency', sub: 'Fast & transparent paperwork' },
  ];

  const values = [
    {
      icon: <Target className="rf-val-icon" size={24} />,
      title: 'Precision Matching',
      desc: 'We match prospective buyers and tenants with vetted properties tailored exactly to lifestyle, commute, and financial benchmarks.'
    },
    {
      icon: <Eye className="rf-val-icon" size={24} />,
      title: 'Radical Transparency',
      desc: 'No hidden broker surcharges or obscured disclosures. Every deed, inspection report, and price history is laid out clearly.'
    },
    {
      icon: <ShieldCheck className="rf-val-icon" size={24} />,
      title: 'Verified Security',
      desc: 'Institutional-grade digital leasing agreements and escrow workflows safeguarding all parties from reservation to key handover.'
    },
    {
      icon: <Heart className="rf-val-icon" size={24} />,
      title: 'Client-Centric Care',
      desc: 'Dedicated concierge managers and 24/7 maintenance responsiveness guarantee tranquility at every step of your occupancy.'
    }
  ];

  const [team, setTeam] = useState(INITIAL_TEAM);
  const [loadingTeam, setLoadingTeam] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setLoadingTeam(true);

    api.getTeam()
      .then((data) => {
        if (!isMounted) return;
        if (Array.isArray(data) && data.length > 0) {
          setTeam(data.map((member) => ({
            ...member,
            role: member.role_title || member.role,
            image: member.image || member.image_url,
          })));
        }
      })
      .catch((err) => {
        console.warn('Falling back to local leadership team:', err);
      })
      .finally(() => {
        if (isMounted) setLoadingTeam(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="rf-hero-container">
      {/* Editorial Row (Exact match to Home Page) */}
      <div className="rf-hero-editorial-row" style={{ marginTop: '0.5rem', marginBottom: '2.5rem' }}>
        <div className="rf-hero-title-col">
          <h1 className="rf-hero-main-title">
            Transforming the real estate experience with ease.
          </h1>
        </div>
        <div className="rf-hero-subtitle-col">
          <p className="rf-hero-lead-text">
            We are redefining how people discover, acquire, and dwell in exceptional properties through verified listings, transparency, and architectural curation.
          </p>
          <a href="#mission" className="rf-hero-discover-link">
            Explore our principles <span className="rf-arrow-indicator">→</span>
          </a>
        </div>
      </div>

      {/* Hero Visual Card with 28px Radius & Floating Stat Pill Bar (Exact to Home Page) */}
      <div className="rf-hero-visual-card" style={{ height: '520px', marginBottom: '5.5rem' }}>
        <div className="rf-hero-image-wrap">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
            alt="Corelogic contemporary headquarters and architecture"
            className="rf-hero-image"
          />
        </div>

        {/* Floating Horizontal Stats Pill Bar embedded at bottom of visual card */}
        <div className="rf-search-pill-wrapper">
          <div className="rf-search-pill-form" style={{ padding: '0.85rem 2rem', justifyContent: 'space-between' }}>
            {stats.map((s, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <div className="rf-pill-divider"></div>}
                <div className="rf-pill-group" style={{ textAlign: 'center' }}>
                  <label className="rf-pill-label" style={{ textAlign: 'center' }}>{s.label}</label>
                  <div className="rf-pill-control" style={{ fontWeight: 800, fontSize: '1.25rem', color: '#18181B', textAlign: 'center' }}>
                    {s.value}
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <section className="rf-mission-section">
        <div className="rf-mission-grid">
          <div className="rf-mission-card">
            <div className="rf-mission-badge">Our Mission</div>
            <h2>Empower Every Move With Confidence & Simplicity</h2>
            <p>
              Our mission is to eliminate friction from residential and commercial property markets. We equip buyers, renters, and property owners with direct verified listings, comprehensive neighborhood analytics, and transparent digital lease workflows—democratizing seamless access to fine living.
            </p>
            <div className="rf-mission-bullets">
              <div className="rf-mbullet">
                <CheckCircle size={18} className="rf-accent-check" />
                <span>Zero hidden fees or surprise lease adjustments</span>
              </div>
              <div className="rf-mbullet">
                <CheckCircle size={18} className="rf-accent-check" />
                <span>100% verified architectural inspections & title verification</span>
              </div>
              <div className="rf-mbullet">
                <CheckCircle size={18} className="rf-accent-check" />
                <span>Instant digital lease agreements with e-signature support</span>
              </div>
            </div>
          </div>

          <div className="rf-mission-card dark-card">
            <div className="rf-mission-badge terracotta">Our Vision</div>
            <h2>Pioneering the Next Era of Human-Centric Habitation</h2>
            <p>
              We envision vibrant urban centers where finding a dream residence is as joyful as moving into it. Through modern architecture curation, sustainable dwelling initiatives, and intelligent automation, we build communities that elevate standard of living worldwide.
            </p>
            <div className="rf-vision-highlight-box">
              <div className="rf-vision-icon-wrap">
                <Award size={28} />
              </div>
              <div>
                <h4>Voted #1 Real Estate Experience Platform</h4>
                <p>Awarded highest customer satisfaction score across metropolitan property portals in 2025.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="rf-values-section">
        <div className="rf-section-header-center">
          <div className="rf-pill-tag">
            <TrendingUp size={14} className="rf-tag-sparkle" />
            <span>Guiding Principles</span>
          </div>
          <h2 className="rf-section-h2">The Core Values That Drive Us</h2>
          <p className="rf-section-sub">
            Built on integrity, precision engineering, and genuine care for the spaces people call home.
          </p>
        </div>

        <div className="rf-values-grid">
          {values.map((v, i) => (
            <div key={i} className="rf-value-box">
              <div className="rf-value-icon-container">{v.icon}</div>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Team Section */}
      <section className="rf-team-section">
        <div className="rf-section-header-center">
          <div className="rf-pill-tag">
            <Users size={14} className="rf-tag-sparkle" />
            <span>Leadership</span>
          </div>
          <h2 className="rf-section-h2">Meet Our Executive Team</h2>
          <p className="rf-section-sub">
            Visionary leaders, architects, and technologists united to redefine real estate excellence.
          </p>
        </div>

        <div className="rf-team-grid">
          {team.map((member, i) => (
            <div key={i} className="rf-team-card">
              <div className="rf-team-image-wrap">
                <img src={member.image} alt={member.name} className="rf-team-img" />
              </div>
              <div className="rf-team-info">
                <h3>{member.name}</h3>
                <span className="rf-team-role">{member.role}</span>
                <p className="rf-team-bio">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="rf-about-cta">
        <div className="rf-about-cta-inner">
          <div className="rf-about-cta-content">
            <h2>Ready to discover your next home with Corelogic?</h2>
            <p>Explore hundreds of exclusive residences and experience the difference today.</p>
          </div>
          <button className="rf-btn-terracotta rf-cta-btn" onClick={() => onSelectTab && onSelectTab('properties')}>
            <span>Explore Properties</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}
