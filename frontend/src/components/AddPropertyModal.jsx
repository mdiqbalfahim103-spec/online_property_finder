import { useState, useEffect } from 'react';

export default function AddPropertyModal({ isOpen, onClose, onSave, editingProperty }) {
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    property_type: 'apartment',
    price: '',
    bedrooms: 2,
    bathrooms: 2,
    area_sqft: 1200,
    description: '',
    amenities: '24/7 Security, Elevator, Generator Backup',
    is_featured: false,
  });

  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editingProperty) {
      setFormData({
        title: editingProperty.title || '',
        location: editingProperty.location || '',
        property_type: editingProperty.property_type || 'apartment',
        price: editingProperty.price || '',
        bedrooms: editingProperty.bedrooms ?? 2,
        bathrooms: editingProperty.bathrooms ?? 2,
        area_sqft: editingProperty.area_sqft ?? 1200,
        description: editingProperty.description || '',
        amenities: Array.isArray(editingProperty.amenities)
          ? editingProperty.amenities.join(', ')
          : editingProperty.amenities || '',
        is_featured: Boolean(editingProperty.is_featured),
      });
    } else {
      setFormData({
        title: '',
        location: '',
        property_type: 'apartment',
        price: '',
        bedrooms: 2,
        bathrooms: 2,
        area_sqft: 1200,
        description: '',
        amenities: '24/7 Security, Elevator, Generator Backup',
        is_featured: false,
      });
    }
    setError('');
  }, [editingProperty, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.location || !formData.price) {
      setError('Please fill in Title, Location, and Price.');
      return;
    }

    setSaving(true);
    setError('');

    const amenitiesList = formData.amenities
      ? formData.amenities.split(',').map((s) => s.trim()).filter(Boolean)
      : [];

    const payload = {
      ...formData,
      price: parseFloat(formData.price),
      bedrooms: parseInt(formData.bedrooms, 10) || 0,
      bathrooms: parseInt(formData.bathrooms, 10) || 0,
      area_sqft: parseInt(formData.area_sqft, 10) || 0,
      amenities: amenitiesList,
    };

    try {
      await onSave(payload, editingProperty?.id);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save property listing.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {editingProperty ? 'Edit Property Listing' : 'Create New Property Listing'}
          </h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body form-grid">
          {error && <div className="alert alert-danger">{error}</div>}

          <div className="form-group full-width">
            <label>Property Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Modern Lakeview 3-Bed Apartment"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Location / City Area *</label>
            <input
              type="text"
              required
              placeholder="e.g. Gulshan-2, Dhaka"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Property Type *</label>
            <select
              value={formData.property_type}
              onChange={(e) => setFormData({ ...formData, property_type: e.target.value })}
            >
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="villa">Villa</option>
              <option value="commercial">Commercial</option>
              <option value="office">Office</option>
            </select>
          </div>

          <div className="form-group">
            <label>Monthly Price / Rate (৳) *</label>
            <input
              type="number"
              step="any"
              required
              placeholder="e.g. 50000"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Area (Sq. Ft)</label>
            <input
              type="number"
              value={formData.area_sqft}
              onChange={(e) => setFormData({ ...formData, area_sqft: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Bedrooms</label>
            <input
              type="number"
              min="0"
              value={formData.bedrooms}
              onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Bathrooms</label>
            <input
              type="number"
              min="0"
              value={formData.bathrooms}
              onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
            />
          </div>

          <div className="form-group full-width">
            <label>Amenities (comma-separated)</label>
            <input
              type="text"
              placeholder="e.g. Lift, Generator Backup, Underground Parking, CCTV"
              value={formData.amenities}
              onChange={(e) => setFormData({ ...formData, amenities: e.target.value })}
            />
          </div>

          <div className="form-group full-width">
            <label>Detailed Description</label>
            <textarea
              rows="3"
              placeholder="Highlight highlights, nearby landmarks, schools, security..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="form-group checkbox-row full-width">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={formData.is_featured}
                onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
              />
              Mark as Featured Listing (boosts visibility on homepage)
            </label>
          </div>

          <div className="modal-footer full-width">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : editingProperty ? 'Update Listing' : 'Publish Listing'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
