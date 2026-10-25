import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQS = [
  {
    q: 'How do I list my property on Corelogic?',
    a: 'Join a growing community of satisfied buyers and sellers who rely on Corelogic for a seamless and transparent transaction process.',
  },
  {
    q: "What's the process for buying a property through Corelogic?",
    a: 'Browse verified listings, schedule a tour with an authorized agent, receive automated due diligence documents, and complete offers securely with our digital contract workflows.',
  },
  {
    q: 'How does Corelogic verify listings?',
    a: 'Every property is cross-checked through physical inspections, ownership title deeds verification, and price validation against prevailing municipal market registries.',
  },
  {
    q: 'Are there fees for buyers or sellers?',
    a: 'Buyers enjoy free search and tour scheduling. Sellers and landlords pay a nominal, transparent commission only upon successful transaction closing.',
  },
  {
    q: 'How can I schedule a property visit?',
    a: 'Simply click on any listing, select your preferred date and time, and our local partner agent will confirm your personalized viewing within minutes.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => setOpenIndex((prev) => (prev === i ? -1 : i));

  return (
    <section className="rf-faq-section-container">
      <div className="rf-faq-top-row">
        <h2 className="rf-faq-title">Frequently Asked Questions</h2>
        <p className="rf-faq-lead-text">
          At Corelogic, we go beyond just listings. We're here to provide a seamless, transparent, and trusted real estate experience. With cutting-edge technology, industry expertise, and a customer-first approach, we make buying, selling, and investing in property straightforward and successful.
        </p>
      </div>

      <div className="rf-faq-main-grid">
        {/* Accordion Left */}
        <div className="rf-faq-accordion">
          {FAQS.map((faq, i) => (
            <div key={i} className="rf-faq-item" onClick={() => toggle(i)}>
              <div className="rf-faq-item-header">
                <span>{faq.q}</span>
                {openIndex === i ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
              {openIndex === i && <div className="rf-faq-item-body">{faq.a}</div>}
            </div>
          ))}
        </div>

        {/* Framed House Right */}
        <div className="rf-faq-photo-card">
          <img
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&h=850&q=85"
            alt="Craftsman family home with landscaped green front lawn"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
