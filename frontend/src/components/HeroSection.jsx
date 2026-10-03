import React, { useState } from 'react';
import { SlidersHorizontal, Search, ArrowRight } from 'lucide-react';

export default function HeroSection({ filters = {}, onFilterChange, onSearch }) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const propertyTypes = [
    { value: '', label: 'Property Type' },
    { value: 'apartment', label: 'Apartment' },
    { value: 'flat', label: 'Flat' },
    { value: 'house', label: 'House' },
    { value: 'villa', label: 'Villa' },
    { value: 'land', label: 'Land (Plot)' },
    { value: 'field', label: 'Field (Agricultural)' },
    { value: 'commercial', label: 'Commercial Space' },
    { value: 'office', label: 'Office' },
  ];

  const priceRanges = [
    { value: '', label: 'Price Range', min: '', max: '' },
    { value: '0-50000', label: 'Under ৳50,000 / mo', min: '0', max: '50000' },
    { value: '50000-150000', label: '৳50,000 - ৳1,50,000 / mo', min: '50000', max: '150000' },
    { value: '5000000-20000000', label: '৳50 Lakh - ৳2 Crore (Plot/Flat)', min: '5000000', max: '20000000' },
    { value: '20000000-100000000', label: '৳2 Crore+ (Villa/Estate)', min: '20000000', max: '100000000' },
  ];

  const handlePriceSelect = (e) => {
    const selected = priceRanges.find((p) => p.value === e.target.value);
    if (selected) {
      if (onFilterChange) {
        onFilterChange('min_price', selected.min);
        onFilterChange('max_price', selected.max);
      }
    }
  };

  const currentPriceRangeValue = () => {
    if (!filters.min_price && !filters.max_price) return '';
    const match = priceRanges.find(
      (p) => p.min === String(filters.min_price || '') && p.max === String(filters.max_price || '')
    );
    return match ? match.value : '';
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (onSearch) {
      onSearch();
    }
  };

  return (
    <section className="rf-hero-container">
      {/* Top Editorial Row */}
      <div className="rf-hero-editorial-row">
        <div className="rf-hero-title-col">
          <h1 className="rf-hero-main-title">
            Find your perfect property with ease and confidence.
          </h1>
        </div>
        <div className="rf-hero-subtitle-col">
          <p className="rf-hero-lead-text">
            Discover your next home or investment with tailored listings, expert insights, and seamless experiences.
          </p>
          <a href="#explore" className="rf-hero-discover-link">
            Discover our Corelogic <span className="rf-arrow-indicator">→</span>
          </a>
        </div>
      </div>

      {/* Hero Visual Card with Rounded 28px Radius & Scenic Architecture */}
      <div className="rf-hero-visual-card">
        <div className="rf-hero-image-wrap">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
            alt="Picturesque modern luxury villa architecture"
            className="rf-hero-image"
            loading="eager"
          />
        </div>

        {/* Floating Horizontal Search Pill Bar at bottom of hero card */}
        <div className="rf-search-pill-wrapper">
          <form className="rf-search-pill-form" onSubmit={handleSubmit}>
            {/* Type selector */}
            <div className="rf-pill-group">
              <label className="rf-pill-label">Type</label>
              <div className="rf-pill-control">
                <select
                  value={filters.property_type || ''}
                  onChange={(e) => onFilterChange && onFilterChange('property_type', e.target.value)}
                  className="rf-pill-select"
                >
                  {propertyTypes.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rf-pill-divider"></div>

            {/* Price selector */}
            <div className="rf-pill-group">
              <label className="rf-pill-label">Price</label>
              <div className="rf-pill-control">
                <select
                  value={currentPriceRangeValue()}
                  onChange={handlePriceSelect}
                  className="rf-pill-select"
                >
                  {priceRanges.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rf-pill-divider"></div>

            {/* Location selector / input */}
            <div className="rf-pill-group rf-pill-group-wide">
              <label className="rf-pill-label">Locations</label>
              <div className="rf-pill-control">
                <input
                  type="text"
                  placeholder="e.g. Gulshan, Banani, Dhanmondi..."
                  value={filters.location || ''}
                  onChange={(e) => onFilterChange && onFilterChange('location', e.target.value)}
                  className="rf-pill-input"
                />
              </div>
            </div>

            {/* Advanced Search Toggle */}
            <div className="rf-pill-actions">
              <button
                type="button"
                className={`rf-pill-adv-btn ${showAdvanced ? 'active' : ''}`}
                onClick={() => setShowAdvanced(!showAdvanced)}
              >
                <SlidersHorizontal size={14} />
                <span>Advanced Search</span>
              </button>

              {/* Dark Pill Search Button */}
              <button type="submit" className="rf-pill-search-btn" aria-label="Search properties">
                <Search size={15} />
                <span className="rf-search-btn-text">Search</span>
              </button>
            </div>
          </form>

          {/* Collapsible Modern Advanced Filters Drawer */}
          {showAdvanced && (
            <div className="rf-advanced-tray">
              <div className="rf-tray-header">
                <span className="rf-tray-title">Refine Property Criteria</span>
                <span className="rf-tray-sub">All prices strictly in Bangladeshi Taka (৳ BDT)</span>
              </div>

              <div className="rf-advanced-tray-grid">
                {/* Min Price */}
                <div className="rf-tray-field">
                  <label className="rf-tray-label">Minimum Price</label>
                  <div className="rf-input-adornment-wrap">
                    <span className="rf-input-currency-prefix">৳</span>
                    <input
                      type="number"
                      placeholder="e.g. 50,000"
                      value={filters.min_price || ''}
                      onChange={(e) => onFilterChange && onFilterChange('min_price', e.target.value)}
                      className="rf-tray-input"
                    />
                  </div>
                </div>

                {/* Max Price */}
                <div className="rf-tray-field">
                  <label className="rf-tray-label">Maximum Price</label>
                  <div className="rf-input-adornment-wrap">
                    <span className="rf-input-currency-prefix">৳</span>
                    <input
                      type="number"
                      placeholder="e.g. 2,00,00,000"
                      value={filters.max_price || ''}
                      onChange={(e) => onFilterChange && onFilterChange('max_price', e.target.value)}
                      className="rf-tray-input"
                    />
                  </div>
                </div>

                {/* Quick Presets */}
                <div className="rf-tray-field rf-tray-field-full">
                  <label className="rf-tray-label">Quick Budget Presets</label>
                  <div className="rf-preset-chips-row">
                    {[
                      { label: '< ৳50K / mo', min: '0', max: '50000' },
                      { label: '৳50K - ৳1.5L / mo', min: '50000', max: '150000' },
                      { label: '৳50 Lakh - ৳1.5 Cr', min: '5000000', max: '15000000' },
                      { label: '৳1.5 Cr - ৳3 Cr', min: '15000000', max: '30000000' },
                      { label: '> ৳3 Crore', min: '30000000', max: '100000000' },
                    ].map((chip) => {
                      const isSelected = String(filters.min_price || '') === chip.min && String(filters.max_price || '') === chip.max;
                      return (
                        <button
                          key={chip.label}
                          type="button"
                          className={`rf-preset-chip ${isSelected ? 'active' : ''}`}
                          onClick={() => {
                            if (onFilterChange) {
                              onFilterChange('min_price', isSelected ? '' : chip.min);
                              onFilterChange('max_price', isSelected ? '' : chip.max);
                            }
                          }}
                        >
                          {chip.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="rf-tray-footer-actions">
                <button
                  type="button"
                  className="rf-tray-reset-btn"
                  onClick={() => {
                    if (onFilterChange) {
                      onFilterChange('location', '');
                      onFilterChange('property_type', '');
                      onFilterChange('min_price', '');
                      onFilterChange('max_price', '');
                    }
                  }}
                >
                  Clear All Filters
                </button>

                <button
                  type="button"
                  className="rf-tray-apply-btn"
                  onClick={() => {
                    if (onSearch) onSearch();
                    setShowAdvanced(false);
                  }}
                >
                  Apply &amp; Find Properties →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
