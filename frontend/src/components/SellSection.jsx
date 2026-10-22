import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { api } from '../api/client';

export default function SellSection({ properties: propList, onSelectProperty }) {
  const [fetchedProperties, setFetchedProperties] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!propList) {
      let isMounted = true;
      api.getProperties()
        .then((data) => {
          if (isMounted && data) {
            setFetchedProperties(data);
          }
        })
        .catch((err) => console.error('Error fetching sell section properties:', err));
      return () => {
        isMounted = false;
      };
    }
  }, [propList]);

  const allProperties = propList && propList.length > 0 ? propList : fetchedProperties;

  // Prioritize featured properties, or fallback to the top properties
  const featured = allProperties.filter((p) => p.is_featured);
  const candidateProperties = featured.length >= 4 ? featured : allProperties;
  const displayProperties = candidateProperties.slice(index, index + 4);

  const prev = () => {
    setIndex((prevIdx) => (prevIdx > 0 ? prevIdx - 1 : Math.max(0, candidateProperties.length - 4)));
  };

  const next = () => {
    setIndex((prevIdx) => (prevIdx + 4 < candidateProperties.length ? prevIdx + 1 : 0));
  };

  const formatPrice = (price) => {
    if (!price && price !== 0) return 'Price on Request';
    const num = Number(price);
    return isNaN(num) ? `৳ ${price}` : `৳ ${num.toLocaleString()}`;
  };

  return (
    <section className="rf-sell-showcase-container">
      <div className="rf-sell-header-row">
        <div className="rf-sell-title-col">
          <h2 className="rf-sell-main-title">
            Looking to Sell? Maximize Your
            <br />
            Property's Potential
          </h2>
        </div>
        <div className="rf-sell-nav-col">
          <p className="rf-sell-subtitle-text">
            Sell faster with our tools, reach more buyers, and get expert guidance every step of the way
          </p>
          <div className="rf-circle-arrows">
            <button className="rf-circle-arrow-btn" onClick={prev} aria-label="Previous">
              <ArrowLeft size={16} />
            </button>
            <button className="rf-circle-arrow-btn" onClick={next} aria-label="Next">
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="rf-sell-cards-grid">
        {displayProperties.map((item) => {
          const typeStr = item.property_type
            ? item.property_type.charAt(0).toUpperCase() + item.property_type.slice(1)
            : 'For Sale';
          const locationLabel = `${typeStr} / ${item.location}`;

          return (
            <div
              key={item.id}
              className="rf-sell-card"
              onClick={() => onSelectProperty && onSelectProperty(item)}
            >
              <div className="rf-sell-card-img-wrap">
                <img
                  src={
                    item.image_url ||
                    (item.images && item.images[0]) ||
                    'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=700&h=500&q=80'
                  }
                  alt={item.title}
                  className="rf-sell-card-img"
                  loading="lazy"
                />
              </div>
              <h3 className="rf-sell-card-title">{item.title}</h3>
              <p className="rf-sell-card-location">{locationLabel}</p>
              <div className="rf-sell-card-price">{formatPrice(item.price)}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
