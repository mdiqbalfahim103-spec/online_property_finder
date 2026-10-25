import React from 'react';

const FEATURE_CARDS = [
  {
    id: 1,
    title: 'No Hidden Costs',
    description: 'We offer clear pricing with no surprises, from listing prices to agent fees.',
    // Woman in blazer and coworkers in bright modern office
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&h=850&q=85',
  },
  {
    id: 2,
    title: 'Local Market Expertise',
    description: 'Our agents know the local market well, giving you insights on neighborhoods and property trends.',
    // Multi-generational family outside charming modern neighborhood
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=700&h=850&q=85',
  },
  {
    id: 3,
    title: 'Stay Connected',
    description: 'Our support team and agents are here to help you anytime during your real estate journey.',
    // Young man in pink/salmon shirt on mobile phone working on laptop in kitchen
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&h=850&q=85',
  },
  {
    id: 4,
    title: 'Trustworthy Listings',
    description: 'At Corelogic, we verify every listing for authenticity, ensuring you see accurate property information.',
    // Professional woman with glasses and male colleague reviewing documents together
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=700&h=850&q=85',
  },
];

export default function WhyUsSection() {
  return (
    <section className="rf-why-us-container">
      {/* Header matching exact typography and line-wrapping in mockup */}
      <div className="rf-why-us-header">
        <h2 className="rf-why-us-title">Why Corelogic Stands Out</h2>
        <p className="rf-why-us-subtitle">
          Discover the features that make us a trusted choice for
          <br />
          home buyers, sellers, and investors
        </p>
      </div>

      {/* 4 Cards Grid */}
      <div className="rf-why-us-grid">
        {FEATURE_CARDS.map((card) => (
          <div key={card.id} className="rf-why-card">
            <img
              src={card.image}
              alt={card.title}
              className="rf-why-card-img"
              loading="lazy"
            />
            {/* Dark bottom gradient overlay matching mockup */}
            <div className="rf-why-card-overlay">
              <h3 className="rf-why-card-title">{card.title}</h3>
              <p className="rf-why-card-desc">{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
