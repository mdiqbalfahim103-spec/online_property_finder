import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Home,
  CheckCircle,
  Shield,
  Wifi,
  Car,
  Calendar,
  DollarSign,
  User,
  Phone,
  Mail,
  Share2,
  Heart,
  Sparkles,
  Info,
  Clock,
  AlertCircle,
  Check,
  Send,
  Building
} from 'lucide-react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function PropertyDetailPage({
  propertyId,
  onBack,
  onSelectProperty,
  onNavigate,
}) {
  const { user } = useAuth();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [saved, setSaved] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Lease / Inquiry Form State
  const [leaseForm, setLeaseForm] = useState({
    startDate: '',
    endDate: '',
    proposedRent: '',
    notes: '',
  });
  const [leaseSubmitting, setLeaseSubmitting] = useState(false);
  const [leaseFeedback, setLeaseFeedback] = useState(null); // { type: 'success' | 'error', message: '' }

  // Fetch property data dynamically using propertyId
  useEffect(() => {
    if (!propertyId) {
      setError('No property ID provided.');
      setLoading(false);
      return;
    }

    let isMounted = true;
    setLoading(true);
    setError(null);

    api.getProperty(propertyId)
      .then((data) => {
        if (!isMounted) return;
        setProperty(data);
        setActiveImageIndex(0);
        // Pre-fill proposed rent with property's listing price if available
        if (data && data.price) {
          setLeaseForm((prev) => ({
            ...prev,
            proposedRent: data.price,
          }));
        }
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err.message || 'Failed to load property details.');
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [propertyId]);

  // Gallery images collection (maintains real data from images array or fallback to image_url)
  const galleryImages = React.useMemo(() => {
    if (!property) return [];
    let list = [];
    if (Array.isArray(property.images) && property.images.length > 0) {
      list = [...property.images];
    } else if (property.image_url) {
      list = [property.image_url];
    }
    // Filter out invalid items
    list = list.filter(Boolean);
    if (list.length === 0 && property.image_url) {
      list = [property.image_url];
    }
    return list;
  }, [property]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleLeaseInputChange = (e) => {
    const { name, value } = e.target;
    setLeaseForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitLease = async (e) => {
    e.preventDefault();
    setLeaseFeedback(null);

    if (!user) {
      if (onNavigate) {
        onNavigate('login');
      }
      return;
    }

    if (!leaseForm.startDate || !leaseForm.endDate || !leaseForm.proposedRent) {
      setLeaseFeedback({
        type: 'error',
        message: 'Please fill out the lease start date, end date, and proposed rent amount.',
      });
      return;
    }

    setLeaseSubmitting(true);
    try {
      const payload = {
        property: property.id,
        rent_amount: parseFloat(leaseForm.proposedRent),
        start_date: leaseForm.startDate,
        end_date: leaseForm.endDate,
        status: 'active',
      };

      await api.createLease(payload);

      setLeaseFeedback({
        type: 'success',
        message: `Application submitted successfully! The property representative has received your lease proposal for ${property.title}.`,
      });

      // Clear dates
      setLeaseForm((prev) => ({
        ...prev,
        startDate: '',
        endDate: '',
        notes: '',
      }));
    } catch (err) {
      setLeaseFeedback({
        type: 'error',
        message: err.message || 'Failed to submit lease application. Please try again.',
      });
    } finally {
      setLeaseSubmitting(false);
    }
  };

  // Helper mapping for amenities to lucide icons
  const getAmenityIcon = (name) => {
    const lower = String(name).toLowerCase();
    if (lower.includes('wifi') || lower.includes('internet')) return <Wifi size={18} className="text-terracotta" />;
    if (lower.includes('park') || lower.includes('car') || lower.includes('garage')) return <Car size={18} className="text-terracotta" />;
    if (lower.includes('security') || lower.includes('guard') || lower.includes('cctv')) return <Shield size={18} className="text-terracotta" />;
    if (lower.includes('gym') || lower.includes('fit')) return <Sparkles size={18} className="text-terracotta" />;
    if (lower.includes('elev') || lower.includes('lift')) return <Building size={18} className="text-terracotta" />;
    return <CheckCircle size={18} className="text-terracotta" />;
  };

  if (loading) {
    return (
      <div className="rf-detail-page-wrapper">
        <div className="rf-detail-container" style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
          <div className="rf-detail-spinner" />
          <p style={{ marginTop: '1.25rem', color: 'var(--text-muted)', fontSize: '1.05rem', fontWeight: 500 }}>
            Loading property details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="rf-detail-page-wrapper">
        <div className="rf-detail-container" style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
          <AlertCircle size={48} style={{ color: '#EF4444', margin: '0 auto 1rem' }} />
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.75rem', color: '#121212' }}>
            Property Not Found
          </h2>
          <p style={{ color: '#555555', marginBottom: '1.75rem', maxWidth: '480px', margin: '0 auto 1.75rem' }}>
            {error || 'The requested property could not be located or may have been unlisted.'}
          </p>
          <button
            className="rf-btn-terracotta"
            onClick={onBack}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.65rem 1.4rem' }}
          >
            <ArrowLeft size={16} /> Back to Properties
          </button>
        </div>
      </div>
    );
  }

  const activeImage = galleryImages[activeImageIndex] || property.image_url || '';
  const formattedPrice = property.price ? Number(property.price).toLocaleString() : 'Price on request';
  const propertyTypeDisplay = property.property_type
    ? property.property_type.charAt(0).toUpperCase() + property.property_type.slice(1)
    : 'Property';

  return (
    <div className="rf-detail-page-wrapper">
      <div className="rf-detail-container">
        {/* Editorial Top Navigation & Action Pills */}
        <div className="rf-detail-top-nav-row">
          <button className="rf-nav-pill" onClick={onBack} aria-label="Go back">
            <ArrowLeft size={14} />
            <span>Back to listings</span>
          </button>

          <div className="rf-detail-action-pills">
            <button
              className={`rf-nav-pill ${saved ? 'active' : ''}`}
              onClick={() => setSaved(!saved)}
            >
              <Heart size={14} fill={saved ? '#D95A32' : 'none'} color={saved ? '#D95A32' : '#333333'} />
              <span>{saved ? 'Saved' : 'Save'}</span>
            </button>
            <button
              className="rf-nav-pill"
              onClick={handleShare}
            >
              {copiedLink ? <Check size={14} color="#10B981" /> : <Share2 size={14} />}
              <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Editorial Hero Row (Exact aesthetic to Home page) */}
        <div className="rf-hero-editorial-row" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
          <div className="rf-hero-title-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
              <span className="rf-badge-type">{propertyTypeDisplay}</span>
              {property.is_featured && <span className="rf-badge-featured">★ Featured</span>}
              <span className="rf-badge-status">
                <span className="rf-status-dot" /> Available Now
              </span>
            </div>
            <h1 className="rf-hero-main-title">
              {property.title}
            </h1>
            <p className="rf-detail-location-sub" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.85rem', color: '#71717A', fontSize: '0.98rem' }}>
              <MapPin size={16} style={{ color: 'var(--terracotta)' }} />
              <span>{property.location}</span>
            </p>
          </div>

          <div className="rf-hero-subtitle-col">
            <div className="rf-editorial-price-box">
              <span className="rf-editorial-price-val">৳ {formattedPrice}</span>
              <span className="rf-editorial-price-sub">{property.property_type === 'land' || property.property_type === 'field' ? 'Total Price' : '/ month'}</span>
            </div>
            <p className="rf-hero-lead-text">
              Direct verified listing in {property.location}. Complete paperwork, verified title deed, and transparent agreements.
            </p>
            <a href="#lease-inquiry" className="rf-hero-discover-link">
              Inquire or Apply Now <span className="rf-arrow-indicator">→</span>
            </a>
          </div>
        </div>

        {/* Hero Visual Card (Exact to Home Page with 28px radius & Embedded Spec Pill Bar) */}
        <div className="rf-hero-visual-card" style={{ height: '560px', marginBottom: '5.5rem' }}>
          <div className="rf-hero-image-wrap">
            <img
              src={activeImage || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80'}
              alt={property.title}
              className="rf-hero-image"
            />
          </div>

          {/* Floating Horizontal Spec Pill Bar embedded at bottom of visual card */}
          <div className="rf-search-pill-wrapper">
            <div className="rf-search-pill-form" style={{ padding: '0.65rem 1.25rem' }}>
              {/* Bedroom spec */}
              <div className="rf-pill-group">
                <label className="rf-pill-label">Bedrooms</label>
                <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                  {property.bedrooms ? `${property.bedrooms} Beds` : 'N/A'}
                </div>
              </div>

              <div className="rf-pill-divider"></div>

              {/* Bathroom spec */}
              <div className="rf-pill-group">
                <label className="rf-pill-label">Bathrooms</label>
                <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                  {property.bathrooms ? `${property.bathrooms} Baths` : 'N/A'}
                </div>
              </div>

              <div className="rf-pill-divider"></div>

              {/* Area spec */}
              <div className="rf-pill-group">
                <label className="rf-pill-label">Area (Sq Ft)</label>
                <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                  {property.area_sqft ? `${Number(property.area_sqft).toLocaleString()} sqft` : 'N/A'}
                </div>
              </div>

              <div className="rf-pill-divider"></div>

              {/* Property Type spec */}
              <div className="rf-pill-group">
                <label className="rf-pill-label">Type</label>
                <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                  {propertyTypeDisplay}
                </div>
              </div>

              {/* Action Button */}
              <a
                href="#lease-inquiry"
                className="rf-btn-registration"
                style={{ marginLeft: 'auto', textDecoration: 'none', padding: '0.6rem 1.35rem' }}
              >
                <span>Apply for Lease</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Thumbnail Selector Strip if Multiple Images */}
        {galleryImages.length > 1 && (
          <div className="rf-detail-thumbnails-row" style={{ marginTop: '-3rem', marginBottom: '3rem' }}>
            {galleryImages.map((img, idx) => (
              <button
                key={idx}
                type="button"
                className={`rf-detail-thumb-btn ${idx === activeImageIndex ? 'active' : ''}`}
                onClick={() => setActiveImageIndex(idx)}
              >
                <img src={img} alt={`${property.title} view ${idx + 1}`} />
              </button>
            ))}
          </div>
        )}

        {/* Main Content 2-Column Layout */}
        <div className="rf-detail-content-layout">
          {/* Left Column: Description, Amenities, Specifications */}
          <div className="rf-detail-left-col">
            {/* Description */}
            <div className="rf-detail-card">
              <h2 className="rf-detail-section-title">Property Overview & Description</h2>
              <div className="rf-detail-description-body">
                {property.description ? (
                  property.description.split('\n\n').map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))
                ) : (
                  <p className="rf-text-muted">
                    This premium listing provides superior accessibility, refined finishes, and a comfortable layout suitable for residential or executive tenancy. Inquire directly with the owner for comprehensive floor plans and viewing appointments.
                  </p>
                )}
              </div>
            </div>

            {/* Amenities Grid */}
            <div className="rf-detail-card">
              <h2 className="rf-detail-section-title">Amenities & Features</h2>
              {Array.isArray(property.amenities) && property.amenities.length > 0 ? (
                <div className="rf-amenities-grid">
                  {property.amenities.map((item, idx) => (
                    <div key={idx} className="rf-amenity-cell">
                      <div className="rf-amenity-icon">{getAmenityIcon(item)}</div>
                      <span className="rf-amenity-name">{item}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rf-text-muted">No specific amenities cataloged for this listing.</p>
              )}
            </div>

            {/* Additional Details */}
            <div className="rf-detail-card">
              <h2 className="rf-detail-section-title">Listing Information</h2>
              <div className="rf-meta-details-grid">
                <div className="rf-meta-row">
                  <span className="rf-meta-label">Listing ID:</span>
                  <span className="rf-meta-value">#{property.id}</span>
                </div>
                <div className="rf-meta-row">
                  <span className="rf-meta-label">Published:</span>
                  <span className="rf-meta-value">
                    {property.created_at ? new Date(property.created_at).toLocaleDateString() : 'Recent'}
                  </span>
                </div>
                <div className="rf-meta-row">
                  <span className="rf-meta-label">Last Updated:</span>
                  <span className="rf-meta-value">
                    {property.updated_at ? new Date(property.updated_at).toLocaleDateString() : 'Recent'}
                  </span>
                </div>
                <div className="rf-meta-row">
                  <span className="rf-meta-label">Status:</span>
                  <span className="rf-meta-value font-medium" style={{ color: 'var(--terracotta)' }}>Active Rental</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Owner/Agent Box & Inline Lease Application Form */}
          <div className="rf-detail-right-col">
            {/* Owner / Agent Contact Box */}
            <div className="rf-detail-card rf-contact-card">
              <div className="rf-contact-header">
                <div className="rf-contact-avatar">
                  <User size={24} color="#D95A32" />
                </div>
                <div>
                  <h3 className="rf-contact-name">
                    {property.owner_username || 'Authorized Property Representative'}
                  </h3>
                  <span className="rf-contact-role">Verified Owner / Agent</span>
                </div>
              </div>

              <div className="rf-contact-channels">
                <div className="rf-contact-channel-item">
                  <Mail size={16} className="text-terracotta" />
                  <span>Verified Agent Messaging</span>
                </div>
                <div className="rf-contact-channel-item">
                  <Phone size={16} className="text-terracotta" />
                  <span>Direct phone line available to confirmed applicants</span>
                </div>
              </div>
            </div>

            {/* Inline Lease Application / Inquire Form (NOT a modal) */}
            <div className="rf-detail-card rf-lease-card">
              <div className="rf-lease-card-header">
                <div className="rf-lease-badge">Direct Application</div>
                <h3 className="rf-lease-title">Apply for Lease / Inquire</h3>
                <p className="rf-lease-subtitle">
                  Submit your lease start date, duration, and proposed rent directly to the owner.
                </p>
              </div>

              {leaseFeedback && (
                <div className={`rf-lease-alert ${leaseFeedback.type}`}>
                  {leaseFeedback.type === 'success' ? (
                    <CheckCircle size={18} />
                  ) : (
                    <AlertCircle size={18} />
                  )}
                  <span>{leaseFeedback.message}</span>
                </div>
              )}

              {!user ? (
                <div className="rf-unauth-prompt">
                  <Info size={32} style={{ color: 'var(--terracotta)', marginBottom: '0.75rem' }} />
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#121212', marginBottom: '0.4rem' }}>
                    Authentication Required
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: '#555555', marginBottom: '1.25rem' }}>
                    Please sign in or create an account to submit lease applications and contact property owners.
                  </p>
                  <button
                    type="button"
                    className="rf-btn-terracotta"
                    style={{ width: '100%', padding: '0.75rem', justifyContent: 'center' }}
                    onClick={() => {
                      if (onNavigate) {
                        onNavigate('login');
                      }
                    }}
                  >
                    Sign In to Apply
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitLease} className="rf-lease-form">
                  <div className="rf-lease-field">
                    <label htmlFor="startDate">Lease Start Date *</label>
                    <div className="rf-input-with-icon">
                      <Calendar size={16} />
                      <input
                        type="date"
                        id="startDate"
                        name="startDate"
                        required
                        value={leaseForm.startDate}
                        onChange={handleLeaseInputChange}
                      />
                    </div>
                  </div>

                  <div className="rf-lease-field">
                    <label htmlFor="endDate">Lease End Date *</label>
                    <div className="rf-input-with-icon">
                      <Calendar size={16} />
                      <input
                        type="date"
                        id="endDate"
                        name="endDate"
                        required
                        value={leaseForm.endDate}
                        onChange={handleLeaseInputChange}
                      />
                    </div>
                  </div>

                  <div className="rf-lease-field">
                    <label htmlFor="proposedRent">Proposed Rent (৳ BDT) *</label>
                    <div className="rf-input-with-icon">
                      <DollarSign size={16} />
                      <input
                        type="number"
                        id="proposedRent"
                        name="proposedRent"
                        step="0.01"
                        required
                        placeholder="e.g. 2500"
                        value={leaseForm.proposedRent}
                        onChange={handleLeaseInputChange}
                      />
                    </div>
                  </div>

                  <div className="rf-lease-field">
                    <label htmlFor="notes">Notes / Applicant Comments (Optional)</label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      placeholder="Share your preferred move-in window, occupancy details, or specific queries..."
                      value={leaseForm.notes}
                      onChange={handleLeaseInputChange}
                    />
                  </div>

                  <button
                    type="submit"
                    className="rf-btn-terracotta rf-submit-lease-btn"
                    disabled={leaseSubmitting}
                  >
                    {leaseSubmitting ? (
                      <>
                        <span className="rf-btn-spinner" />
                        Submitting Application...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Submit Lease Application
                      </>
                    )}
                  </button>
                  <p className="rf-lease-legal-note">
                    By submitting, your contact profile details will be shared securely with the listing owner.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
