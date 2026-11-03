import React, { useState, useEffect, useMemo } from 'react';
import { Bed, Maximize2 } from 'lucide-react';
import { api } from '../api/client';

export default function ExclusiveListingsSection({ properties: propList, onSelectProperty }) {
  const [fetchedProperties, setFetchedProperties] = useState([]);
  const [activeCity, setActiveCity] = useState('');

  useEffect(() => {
    if (!propList) {
      let isMounted = true;
      api.getProperties()
        .then((data) => {
          if (isMounted && data) {
            setFetchedProperties(data);
          }
        })
        .catch((err) => console.error('Error fetching exclusive listings:', err));
      return () => {
        isMounted = false;
      };
    }
  }, [propList]);

  const allProperties = propList && propList.length > 0 ? propList : fetchedProperties;

  // Helper to extract clean city name from address / location string (e.g., 'Gulshan-1, Dhaka' -> 'Dhaka')
  const extractCity = (loc) => {
    if (!loc) return 'Other';
    const parts = loc.split(',').map((p) => p.trim());
    return parts[parts.length - 1] || loc.trim();
  };

  // Dynamically compute unique cities from live database properties
  const cities = useMemo(() => {
    const citySet = new Set();
    allProperties.forEach((p) => {
      const city = extractCity(p.location);
      if (city) citySet.add(city);
    });
    const list = Array.from(citySet);
    return list.length > 0 ? list : ['All'];
  }, [allProperties]);

  // Set default active city when cities change
  useEffect(() => {
    if (cities.length > 0 && (!activeCity || !cities.includes(activeCity))) {
      setActiveCity(cities[0]);
    }
  }, [cities, activeCity]);

  // Filter properties by currently active city
  const filteredListings = useMemo(() => {
    if (!activeCity || activeCity === 'All') return allProperties;
    return allProperties.filter((p) => extractCity(p.location) === activeCity);
  }, [allProperties, activeCity]);

  const formatPrice = (price) => {
    if (!price && price !== 0) return 'Price on Request';
    const num = Number(price);
    return isNaN(num) ? `৳ ${price}` : `৳ ${num.toLocaleString()}`;
  };

  return (
    <section className="rf-exclusive-container">
      <h2 className="rf-exclusive-title">Our Exclusive Listings</h2>
      <p className="rf-exclusive-sub">
        Highlight premium or exclusive listings to draw attention to the best properties available
      </p>

      {/* City Pill filter dynamically computed from real properties */}
      <div className="rf-city-pills">
        {cities.map((city) => (
          <button
            key={city}
            className={`rf-city-pill ${activeCity === city ? 'active' : ''}`}
            onClick={() => setActiveCity(city)}
          >
            {city}
          </button>
        ))}
      </div>

      {/* Dynamic Cards Grid */}
      <div className="rf-exclusive-grid">
        {filteredListings.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', padding: '2rem', textAlign: 'center', color: '#71717A' }}>
            No exclusive listings currently found in {activeCity}.
          </div>
        ) : (
          filteredListings.slice(0, 6).map((listing) => {
            const bedroomsLabel = listing.bedrooms
              ? `${listing.bedrooms} Bed${listing.bedrooms > 1 ? 's' : ''}`
              : 'N/A Beds';
            const sqftLabel = listing.area_sqft ? `${listing.area_sqft} SQ FT` : 'N/A SQ FT';
            const imageUrl =
              listing.image_url ||
              (listing.images && listing.images[0]) ||
              'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=700&h=550&q=80';

            return (
              <div
                key={listing.id}
                className="rf-exclusive-card"
                onClick={() => onSelectProperty && onSelectProperty(listing)}
              >
                <div className="rf-exclusive-img-wrap">
                  <img src={imageUrl} alt={listing.title} className="rf-exclusive-img" loading="lazy" />
                  <span className="rf-for-sale-tag">
                    {listing.is_featured ? 'Featured' : 'For Sale'}
                  </span>
                </div>

                <div className="rf-specs-row">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Bed size={14} /> {bedroomsLabel}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Maximize2 size={13} /> {sqftLabel}
                  </span>
                </div>

                <h3 className="rf-exclusive-name">{listing.title}</h3>
                <p className="rf-exclusive-meta">
                  <span className="rf-exclusive-price">{formatPrice(listing.price)}</span> • {listing.location}
                </p>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
