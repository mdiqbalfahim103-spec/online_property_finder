import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    leftImg: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=700&h=800&q=80',
    quote:
      'Finding our penthouse in Gulshan-2 felt overwhelming until we used Corelogic. Their verified documentation, transparent ৳ pricing, and agent guidance made the entire purchase frictionless. We couldn’t be happier with our new home!',
    author: 'Sarah M. Rahman',
    role: 'Homebuyer',
    experience: 'Gulshan Penthouse • Seamless Experience',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
    rightImg: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&h=800&q=80',
  },
  {
    id: 2,
    leftImg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&h=800&q=80',
    quote:
      'As a commercial software firm expanding in Banani, we secured our full-floor office lease in under 48 hours through Corelogic. The digital lease agreements and instant tenant onboarding saved our operations weeks of back-and-forth.',
    author: 'Tanvir Hossain',
    role: 'Founder & CEO, TechLogic BD',
    experience: 'Banani Commercial Hub • Verified Tenant',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    rightImg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&h=800&q=80',
  },
  {
    id: 3,
    leftImg: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&h=800&q=80',
    quote:
      'Listing our lakeview villa in Dhanmondi was effortless. We received verified buyer inquiries on day one and closed the deal securely with Corelogic’s digital contract management and maintenance tracking.',
    author: 'Farhana Chowdhury',
    role: 'Property Owner',
    experience: 'Dhanmondi Lakefront Villa • Verified Owner',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80',
    rightImg: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=700&h=800&q=80',
  },
  {
    id: 4,
    leftImg: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=700&h=800&q=80',
    quote:
      'Relocating our family to Chattogram was stress-free. Corelogic provided virtual tours, accurate floor layouts, and connected us with an honest licensed agent. Outstanding customer service!',
    author: 'Kazi Mahbub Alam',
    role: 'Renter',
    experience: 'Khulshi Heights, CTG • 5-Star Service',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
    rightImg: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=700&h=800&q=80',
  },
];

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const changeSlide = (newIndex) => {
    setIsAnimating(true);
    setIndex(newIndex);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const prev = () => {
    const nextIdx = index > 0 ? index - 1 : TESTIMONIALS.length - 1;
    changeSlide(nextIdx);
  };

  const next = () => {
    const nextIdx = (index + 1) % TESTIMONIALS.length;
    changeSlide(nextIdx);
  };

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [index]);

  const t = TESTIMONIALS[index];

  return (
    <section className="rf-testimonials-section" aria-label="Customer Testimonials">
      <div className="rf-testimonials-header">
        <div>
          <span className="rf-why-badge" style={{ marginBottom: '0.5rem', display: 'inline-block' }}>
            Verified Community Stories
          </span>
          <h2 className="rf-testimonials-title">
            Trusted by Families and
            <br />
            Small Businesses
          </h2>
        </div>

        {/* Functional Carousel Controls & Counter */}
        <div className="rf-testimonials-nav-wrapper">
          <span className="rf-testimonial-counter">
            <span style={{ fontWeight: 700, color: '#18181B' }}>0{index + 1}</span> / 0{TESTIMONIALS.length}
          </span>
          <div className="rf-circle-arrows">
            <button
              className="rf-circle-arrow-btn"
              onClick={prev}
              aria-label="Previous Testimonial"
              title="Previous (Left Arrow)"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              className="rf-circle-arrow-btn"
              onClick={next}
              aria-label="Next Testimonial"
              title="Next (Right Arrow)"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className={`rf-testimonials-3grid ${isAnimating ? 'rf-fading' : ''}`}>
        {/* Left Photo with 28px radius */}
        <div className="rf-test-photo">
          <img
            src={t.leftImg}
            alt="Real estate verified development"
            loading="lazy"
            key={`left-${t.id}`}
          />
        </div>

        {/* Center Editorial Quote Card */}
        <div className="rf-test-quote-card" key={`card-${t.id}`}>
          <div>
            <div className="rf-test-card-top-row">
              <div className="rf-quote-badge">
                <Quote size={20} className="rf-quote-badge-icon" />
              </div>
              <div className="rf-star-rating" aria-label="5 out of 5 stars">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={15} fill="#D95A32" color="#D95A32" />
                ))}
              </div>
            </div>

            <p className="rf-quote-text">"{t.quote}"</p>
          </div>

          <div>
            <div className="rf-reviewer-row">
              <img src={t.avatar} alt={t.author} className="rf-reviewer-avatar" />
              <div style={{ flex: 1 }}>
                <h5 className="rf-reviewer-name">{t.author}</h5>
                <p className="rf-reviewer-role">{t.experience}</p>
              </div>
            </div>

            {/* Interactive Carousel Dots */}
            <div className="rf-testimonial-dots">
              {TESTIMONIALS.map((item, dotIdx) => (
                <button
                  key={item.id}
                  className={`rf-test-dot ${dotIdx === index ? 'active' : ''}`}
                  onClick={() => changeSlide(dotIdx)}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Photo with 28px radius */}
        <div className="rf-test-photo">
          <img
            src={t.rightImg}
            alt="Happy property seeker or business team"
            loading="lazy"
            key={`right-${t.id}`}
          />
        </div>
      </div>
    </section>
  );
}

