import React from 'react';

const PROPERTY_PHOTOS = {
  apartment: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
  house: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
  villa: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
  commercial: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
  office: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
};

export default function PropertyCard({ property, onSelect, onEdit, onDelete, canManage }) {
  const photo =
    PROPERTY_PHOTOS[property.property_type?.toLowerCase()] ||
    'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80';

  return (
    <div className="rf-property-card" onClick={() => onSelect(property)}>
      <div className="rf-card-image-wrap">
        <img
          src={photo}
          alt={property.title}
          className="rf-card-image"
          loading="lazy"
        />
        <div className="rf-card-badge-row">
          <span className="rf-type-pill">{property.property_type?.toUpperCase()}</span>
          {property.is_featured && <span className="rf-featured-pill">★ Featured</span>}
        </div>
      </div>

      <div className="rf-card-content">
        <div className="rf-card-price-row">
          <span className="rf-card-price">৳ {Number(property.price).toLocaleString()}</span>
          <span className="rf-card-period">/ month</span>
        </div>

        <h3 className="rf-card-title">{property.title}</h3>
        <p className="rf-card-location">📍 {property.location}</p>

        <div className="rf-card-specs">
          {property.bedrooms > 0 && <span>🛏 {property.bedrooms} Beds</span>}
          {property.bathrooms > 0 && <span>🚿 {property.bathrooms} Baths</span>}
          {property.area_sqft > 0 && <span>📐 {property.area_sqft} sqft</span>}
        </div>

        <div className="rf-card-footer">
          <span className="rf-card-owner">By {property.owner_username || 'Corelogic Partner'}</span>
          <div className="rf-card-actions" onClick={(e) => e.stopPropagation()}>
            {canManage && (
              <>
                <button
                  className="rf-btn-sm-edit"
                  onClick={() => onEdit(property)}
                  title="Edit listing"
                >
                  Edit
                </button>
                <button
                  className="rf-btn-sm-del"
                  onClick={() => onDelete(property.id)}
                  title="Delete listing"
                >
                  Delete
                </button>
              </>
            )}
            <button className="rf-btn-sm-view" onClick={() => onSelect(property)}>
              View Details →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
