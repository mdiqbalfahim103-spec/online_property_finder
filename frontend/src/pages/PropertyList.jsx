import React from 'react';
import HeroSection from '../components/HeroSection';
import WhyUsSection from '../components/WhyUsSection';
import SellSection from '../components/SellSection';
import PartnerSection from '../components/PartnerSection';
import ExclusiveListingsSection from '../components/ExclusiveListingsSection';
import FAQSection from '../components/FAQSection';
import TestimonialsSection from '../components/TestimonialsSection';
import CTASection from '../components/CTASection';

export default function PropertyList({
  properties = [],
  filters = {},
  onFilterChange,
  onResetFilters,
  onSelectProperty,
  onSearch,
  onOpenAdd,
  onOpenAuth,
}) {
  return (
    <div className="rf-homepage-wrapper">
      {/* 1. Hero with floating horizontal capsule */}
      <HeroSection
        filters={filters}
        onFilterChange={onFilterChange}
        onSearch={onSearch}
      />

      {/* 2. Why Corelogic Stands Out (4 Photo Cards) */}
      <WhyUsSection />

      {/* 3. Looking to Sell? Maximize Your Property's Potential (Image 0) */}
      <SellSection properties={properties} onSelectProperty={onSelectProperty} />

      {/* 4. Why Choose Corelogic? Your Trusted Partner in Real Estate (Image 1) */}
      <PartnerSection />

      {/* 5. Our Exclusive Listings (Image 2) */}
      <ExclusiveListingsSection properties={properties} onSelectProperty={onSelectProperty} />

      {/* 6. Frequently Asked Questions (Image 3 Top) */}
      <FAQSection />

      {/* 7. Trusted by Families and Small Business (Image 3 Bottom) */}
      <TestimonialsSection />

      {/* 8. Ready to Find Your Dream Property? (Dark CTA Banner with terracotta button) */}
      <CTASection onOpenAuth={onOpenAuth} />
    </div>
  );
}
