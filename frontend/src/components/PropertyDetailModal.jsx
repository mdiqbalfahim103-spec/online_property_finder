import { useState } from 'react';

export default function PropertyDetailModal({ property, onClose, onApplyLease }) {
  const [inquirySent, setInquirySent] = useState(false);

  if (!property) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="modal-eyebrow">
              <span className="badge badge-primary">{property.property_type.toUpperCase()}</span>
              {property.is_featured && <span className="badge badge-featured">★ FEATURED</span>}
            </div>
            <h2 className="modal-title">{property.title}</h2>
            <p className="modal-subtitle">📍 {property.location}</p>
          </div>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div className="detail-hero-banner">
            <div className="detail-icon-large">🏡</div>
            <div className="detail-price-box">
              <span className="price-big">৳ {Number(property.price).toLocaleString()}</span>
              <span className="price-sub">/ month</span>
            </div>
          </div>

          <div className="detail-grid">
            <div className="detail-stat-card">
              <span className="stat-label">Bedrooms</span>
              <span className="stat-value">{property.bedrooms || 'N/A'}</span>
            </div>
            <div className="detail-stat-card">
              <span className="stat-label">Bathrooms</span>
              <span className="stat-value">{property.bathrooms || 'N/A'}</span>
            </div>
            <div className="detail-stat-card">
              <span className="stat-label">Area (sqft)</span>
              <span className="stat-value">{property.area_sqft || 'N/A'}</span>
            </div>
            <div className="detail-stat-card">
              <span className="stat-label">Listed By</span>
              <span className="stat-value">{property.owner_username || 'Agent / Owner'}</span>
            </div>
          </div>

          <div className="detail-section">
            <h4 className="section-heading">Description</h4>
            <p className="detail-description">
              {property.description || 'No detailed description provided for this listing.'}
            </p>
          </div>

          {property.amenities && property.amenities.length > 0 && (
            <div className="detail-section">
              <h4 className="section-heading">Amenities & Facilities</h4>
              <div className="amenities-grid">
                {property.amenities.map((item, idx) => (
                  <div key={idx} className="amenity-item">
                    <span className="check-icon">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="inquiry-box">
            {inquirySent ? (
              <div className="alert alert-success">
                ✅ Your inquiry has been dispatched to {property.owner_username || 'the property owner'}! They will reach out shortly.
              </div>
            ) : (
              <div className="inquiry-form">
                <h4>Interested in this property?</h4>
                <p>Contact the owner directly or send an instant expression of interest.</p>
                <div className="inquiry-actions">
                  <button className="btn btn-primary" onClick={() => setInquirySent(true)}>
                    📩 Send Direct Inquiry
                  </button>
                  {onApplyLease && (
                    <button className="btn btn-secondary" onClick={() => onApplyLease(property)}>
                      📝 Apply for Rental Lease
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
