import { useState, useEffect } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import {
  Building2,
  Users,
  FileText,
  BadgeDollarSign,
  Plus,
  Eye,
  Trash2,
  Calendar,
  MapPin,
  Home,
  CheckCircle2,
  Clock,
  CreditCard,
  Building,
  UserPlus,
  DollarSign,
  X,
  ArrowRight,
  TrendingUp,
  Landmark,
  ShieldCheck,
  Search,
} from 'lucide-react';

export default function Dashboard({ onSelectProperty, onOpenAddProperty }) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'properties' | 'leases' | 'payments' | 'tenants'
  const [summaryData, setSummaryData] = useState(null);
  const [properties, setProperties] = useState([]);
  const [tenants, setTenants] = useState([]);
  const [leases, setLeases] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Modals state
  const [showAddPropertyModal, setShowAddPropertyModal] = useState(false);
  const [showAddTenantModal, setShowAddTenantModal] = useState(false);
  const [showAddLeaseModal, setShowAddLeaseModal] = useState(false);
  const [showAddPaymentModal, setShowAddPaymentModal] = useState(false);

  // Form states
  const [newProperty, setNewProperty] = useState({
    title: '',
    property_type: 'apartment',
    price: '',
    location: '',
    bedrooms: 3,
    bathrooms: 2,
    area_sqft: 1450,
    description: '',
    amenities: 'Elevator, Generator Backup, 24/7 Security, Car Parking',
    is_featured: false,
  });

  const [newTenant, setNewTenant] = useState({
    full_name: '',
    email: '',
    phone: '',
  });

  const [newLease, setNewLease] = useState({
    property: '',
    tenant: '',
    rent_amount: '',
    start_date: new Date().toISOString().split('T')[0],
    end_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: 'active',
  });

  const [newPayment, setNewPayment] = useState({
    lease: '',
    amount: '',
    method: 'bkash',
    status: 'paid',
    payment_date: new Date().toISOString().split('T')[0],
  });

  const [actionLoading, setActionLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [dashRes, propsRes, tenRes, leasesRes, payRes] = await Promise.all([
        api.getDashboard().catch(() => null),
        api.getProperties().catch(() => []),
        api.getTenants().catch(() => []),
        api.getLeases().catch(() => []),
        api.getPayments().catch(() => []),
      ]);

      if (dashRes) setSummaryData(dashRes);
      setProperties(propsRes || []);
      setTenants(tenRes || []);
      setLeases(leasesRes || []);
      setPayments(payRes || []);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Handlers
  const handleCreateProperty = async (e) => {
    e.preventDefault();
    if (!newProperty.title || !newProperty.price || !newProperty.location) return;
    setActionLoading(true);
    try {
      const amenitiesList = newProperty.amenities
        ? newProperty.amenities.split(',').map((s) => s.trim()).filter(Boolean)
        : [];
      await api.createProperty({
        ...newProperty,
        price: parseFloat(newProperty.price),
        bedrooms: parseInt(newProperty.bedrooms, 10) || 0,
        bathrooms: parseInt(newProperty.bathrooms, 10) || 0,
        area_sqft: parseInt(newProperty.area_sqft, 10) || 0,
        amenities: amenitiesList,
      });
      setNewProperty({
        title: '',
        property_type: 'apartment',
        price: '',
        location: '',
        bedrooms: 3,
        bathrooms: 2,
        area_sqft: 1450,
        description: '',
        amenities: 'Elevator, Generator Backup, 24/7 Security, Car Parking',
        is_featured: false,
      });
      setShowAddPropertyModal(false);
      await loadData();
    } catch (err) {
      alert(err.message || 'Failed to add property');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCreateTenant = async (e) => {
    e.preventDefault();
    if (!newTenant.full_name) return;
    setActionLoading(true);
    try {
      await api.createTenant(newTenant);
      setNewTenant({ full_name: '', email: '', phone: '' });
      setShowAddTenantModal(false);
      await loadData();
    } catch (err) {
      alert(err.message || 'Failed to register tenant');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCreateLease = async (e) => {
    e.preventDefault();
    if (!newLease.property || !newLease.tenant || !newLease.rent_amount) return;
    setActionLoading(true);
    try {
      await api.createLease({
        property: parseInt(newLease.property, 10),
        tenant: parseInt(newLease.tenant, 10),
        rent_amount: parseFloat(newLease.rent_amount),
        start_date: newLease.start_date,
        end_date: newLease.end_date,
        status: newLease.status,
      });
      setNewLease({
        property: '',
        tenant: '',
        rent_amount: '',
        start_date: new Date().toISOString().split('T')[0],
        end_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'active',
      });
      setShowAddLeaseModal(false);
      await loadData();
    } catch (err) {
      alert(err.message || 'Failed to create lease');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCreatePayment = async (e) => {
    e.preventDefault();
    if (!newPayment.lease || !newPayment.amount || !newPayment.payment_date) return;
    setActionLoading(true);
    try {
      await api.createPayment({
        lease: parseInt(newPayment.lease, 10),
        amount: parseFloat(newPayment.amount),
        method: newPayment.method,
        status: newPayment.status,
        payment_date: newPayment.payment_date,
      });
      setNewPayment({
        lease: '',
        amount: '',
        method: 'bkash',
        status: 'paid',
        payment_date: new Date().toISOString().split('T')[0],
      });
      setShowAddPaymentModal(false);
      await loadData();
    } catch (err) {
      alert(err.message || 'Failed to record payment');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteProperty = async (id) => {
    if (!window.confirm('Are you sure you want to remove this property listing?')) return;
    try {
      await api.deleteProperty(id);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to delete property.');
    }
  };

  const summary = summaryData?.summary || {
    total_properties: properties.length,
    total_tenants: tenants.length,
    total_leases: leases.length,
    active_leases: leases.filter((l) => l.status === 'active').length,
    total_payments: payments.length,
    total_rent_collected: payments.reduce((acc, p) => acc + Number(p.amount || 0), 0),
  };

  const getMethodBadgeClass = (method = '') => {
    const m = method.toLowerCase();
    if (m.includes('bkash')) return 'rf-method-badge bkash';
    if (m.includes('nagad')) return 'rf-method-badge nagad';
    if (m.includes('bank')) return 'rf-method-badge bank';
    if (m.includes('card')) return 'rf-method-badge card';
    return 'rf-method-badge cash';
  };

  const getStatusBadge = (status = '') => {
    const s = status.toLowerCase();
    if (s === 'active' || s === 'paid' || s === 'completed' || s === 'resolved') {
      return (
        <span className="rf-status-badge green">
          <CheckCircle2 size={12} /> {status}
        </span>
      );
    }
    if (s === 'pending' || s === 'in_progress') {
      return (
        <span className="rf-status-badge amber">
          <Clock size={12} /> {status}
        </span>
      );
    }
    return (
      <span className="rf-status-badge gray">
        {status}
      </span>
    );
  };

  return (
    <div className="rf-dashboard-page">
      {/* 1. EXACT HOME PAGE EDITORIAL HERO ROW & VISUAL CARD */}
      <section className="rf-hero-container rf-dash-hero-container">
        {/* Editorial Title & Lead Text Row */}
        <div className="rf-hero-editorial-row">
          <div className="rf-hero-title-col">
            <h1 className="rf-hero-main-title">
              Operational Intelligence & Asset Command.
            </h1>
          </div>
          <div className="rf-hero-subtitle-col">
            <p className="rf-hero-lead-text">
              Welcome back, <strong>{user?.username}</strong> ({user?.role?.toUpperCase() || 'MANAGER'}). Real-time telemetry, lease agreements, revenue yield, and tenant directory.
            </p>
          </div>
        </div>

        {/* Hero Visual Card with 28px rounded radius (~380px height) & Corporate Architectural Photo */}
        <div className="rf-hero-visual-card rf-dash-visual-card">
          <div className="rf-hero-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80"
              alt="Corporate commercial asset architecture"
              className="rf-hero-image"
              loading="eager"
            />
          </div>

          {/* Embedded Floating Horizontal Spec Pill Bar */}
          <div className="rf-search-pill-wrapper rf-dash-pill-wrapper">
            <div className="rf-search-pill-form">
              {/* Total Properties */}
              <div className="rf-pill-stat-col">
                <div className="rf-pill-stat-icon-wrap">
                  <Building2 size={20} />
                </div>
                <div className="rf-pill-stat-body">
                  <span className="rf-pill-stat-label">Total Properties</span>
                  <span className="rf-pill-stat-val">{summary.total_properties} Units</span>
                </div>
              </div>

              <div className="rf-pill-divider" />

              {/* Active Tenants */}
              <div className="rf-pill-stat-col">
                <div className="rf-pill-stat-icon-wrap">
                  <Users size={20} />
                </div>
                <div className="rf-pill-stat-body">
                  <span className="rf-pill-stat-label">Active Tenants</span>
                  <span className="rf-pill-stat-val">{summary.total_tenants} Verified</span>
                </div>
              </div>

              <div className="rf-pill-divider" />

              {/* Active Leases */}
              <div className="rf-pill-stat-col">
                <div className="rf-pill-stat-icon-wrap">
                  <FileText size={20} />
                </div>
                <div className="rf-pill-stat-body">
                  <span className="rf-pill-stat-label">Active Leases</span>
                  <span className="rf-pill-stat-val">{summary.active_leases} Contracts</span>
                </div>
              </div>

              <div className="rf-pill-divider" />

              {/* Rent Collected */}
              <div className="rf-pill-stat-col">
                <div className="rf-pill-stat-icon-wrap accent">
                  <TrendingUp size={20} />
                </div>
                <div className="rf-pill-stat-body">
                  <span className="rf-pill-stat-label">Rent Collected</span>
                  <span className="rf-pill-stat-val accent">
                    ৳ {Number(summary.total_rent_collected || 0).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DASHBOARD BODY & TABS */}
      <div className="rf-dashboard-content-area">
        {/* Tab Pills & Top Terracotta Action */}
        <div className="rf-dash-tabs-bar">
          <div className="rf-dash-tabs-list">
            <button
              className={`rf-dash-tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <TrendingUp size={16} /> Overview
            </button>
            <button
              className={`rf-dash-tab-btn ${activeTab === 'properties' ? 'active' : ''}`}
              onClick={() => setActiveTab('properties')}
            >
              <Building2 size={16} /> Properties
              <span className="rf-tab-count-badge">{properties.length}</span>
            </button>
            <button
              className={`rf-dash-tab-btn ${activeTab === 'leases' ? 'active' : ''}`}
              onClick={() => setActiveTab('leases')}
            >
              <FileText size={16} /> Leases
              <span className="rf-tab-count-badge">{leases.length}</span>
            </button>
            <button
              className={`rf-dash-tab-btn ${activeTab === 'payments' ? 'active' : ''}`}
              onClick={() => setActiveTab('payments')}
            >
              <BadgeDollarSign size={16} /> Payments
              <span className="rf-tab-count-badge">{payments.length}</span>
            </button>
            <button
              className={`rf-dash-tab-btn ${activeTab === 'tenants' ? 'active' : ''}`}
              onClick={() => setActiveTab('tenants')}
            >
              <Users size={16} /> Tenants Directory
              <span className="rf-tab-count-badge">{tenants.length}</span>
            </button>
          </div>

          {/* Top Actions: Terracotta button */}
          <div className="rf-dash-actions-group">
            {activeTab === 'tenants' && (
              <button
                className="rf-btn-outline"
                onClick={() => setShowAddTenantModal(true)}
              >
                <UserPlus size={16} /> + Add Tenant
              </button>
            )}
            {activeTab === 'leases' && (
              <button
                className="rf-btn-outline"
                onClick={() => setShowAddLeaseModal(true)}
              >
                <FileText size={16} /> + New Lease
              </button>
            )}
            {activeTab === 'payments' && (
              <button
                className="rf-btn-outline"
                onClick={() => setShowAddPaymentModal(true)}
              >
                <DollarSign size={16} /> + Log Payment
              </button>
            )}
            <button
              className="rf-btn-terracotta"
              onClick={() => setShowAddPropertyModal(true)}
            >
              <Plus size={16} /> Add New Property Listing
            </button>
          </div>
        </div>

        {/* Dynamic Content Views */}
        {loading ? (
          <div className="rf-dash-empty-state">
            <div className="rf-dash-empty-icon">
              <Clock className="animate-spin" size={24} />
            </div>
            <h3 className="rf-dash-empty-title">Synchronizing Real-time Telemetry</h3>
            <p className="rf-dash-empty-desc">Pulling properties, leases, payment ledger and tenant directory...</p>
          </div>
        ) : (
          <>
            {/* TAB: OVERVIEW */}
            {activeTab === 'overview' && (
              <div>
                <div className="rf-dash-overview-grid">
                  {/* Left: Recent Properties */}
                  <div className="rf-dash-card">
                    <div className="rf-dash-card-header">
                      <div className="rf-dash-card-title">
                        <Building2 size={18} className="text-terracotta" /> Recent Property Portfolio
                      </div>
                      <button
                        className="rf-dash-card-view-all"
                        onClick={() => setActiveTab('properties')}
                      >
                        View all ({properties.length}) <ArrowRight size={14} />
                      </button>
                    </div>

                    {properties.length === 0 ? (
                      <div className="rf-dash-empty-state">
                        <p className="rf-dash-empty-desc">No properties added to portfolio yet.</p>
                      </div>
                    ) : (
                      <div className="rf-dash-table-wrap">
                        <table className="rf-dash-table">
                          <thead>
                            <tr>
                              <th>Property</th>
                              <th>Type</th>
                              <th>Location</th>
                              <th>Price (BDT)</th>
                              <th style={{ textAlign: 'right' }}>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {properties.slice(0, 5).map((p) => (
                              <tr key={p.id}>
                                <td>
                                  <strong>{p.title}</strong>
                                </td>
                                <td>
                                  <span className="rf-status-badge blue">{p.property_type}</span>
                                </td>
                                <td>
                                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#71717A' }}>
                                    <MapPin size={13} /> {p.location}
                                  </span>
                                </td>
                                <td>
                                  <strong style={{ color: '#18181B' }}>৳ {Number(p.price).toLocaleString()}</strong>
                                </td>
                                <td style={{ textAlign: 'right' }}>
                                  <button
                                    className="rf-table-action-btn"
                                    onClick={() => onSelectProperty(p)}
                                  >
                                    <Eye size={13} /> Details
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  {/* Right: Latest Transactions */}
                  <div className="rf-dash-card">
                    <div className="rf-dash-card-header">
                      <div className="rf-dash-card-title">
                        <BadgeDollarSign size={18} className="text-terracotta" /> Recent Rent Payments
                      </div>
                      <button
                        className="rf-dash-card-view-all"
                        onClick={() => setActiveTab('payments')}
                      >
                        View all ({payments.length}) <ArrowRight size={14} />
                      </button>
                    </div>

                    {payments.length === 0 ? (
                      <div className="rf-dash-empty-state">
                        <p className="rf-dash-empty-desc">No rent transactions logged yet.</p>
                      </div>
                    ) : (
                      <div className="rf-dash-table-wrap">
                        <table className="rf-dash-table">
                          <thead>
                            <tr>
                              <th>Ref</th>
                              <th>Date</th>
                              <th>Amount</th>
                              <th>Method</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {payments.slice(0, 5).map((pm) => (
                              <tr key={pm.id}>
                                <td>
                                  <span style={{ fontWeight: 600, color: '#71717A' }}>#{pm.id}</span>
                                </td>
                                <td>{pm.payment_date}</td>
                                <td>
                                  <strong style={{ color: '#D95A32' }}>৳ {Number(pm.amount).toLocaleString()}</strong>
                                </td>
                                <td>
                                  <span className={getMethodBadgeClass(pm.method)}>{pm.method.toUpperCase()}</span>
                                </td>
                                <td>{getStatusBadge(pm.status)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>

                {/* Additional Quick Stats Row */}
                <div className="rf-dash-card" style={{ marginTop: '1.5rem' }}>
                  <div className="rf-dash-card-header">
                    <div className="rf-dash-card-title">
                      <FileText size={18} className="text-terracotta" /> Active Lease Commitments
                    </div>
                    <button
                      className="rf-dash-card-view-all"
                      onClick={() => setActiveTab('leases')}
                    >
                      Manage Leases ({leases.length}) <ArrowRight size={14} />
                    </button>
                  </div>

                  {leases.length === 0 ? (
                    <div className="rf-dash-empty-state">
                      <p className="rf-dash-empty-desc">No active lease contracts registered.</p>
                    </div>
                  ) : (
                    <div className="rf-dash-table-wrap">
                      <table className="rf-dash-table">
                        <thead>
                          <tr>
                            <th>Contract ID</th>
                            <th>Property Unit</th>
                            <th>Tenant Name</th>
                            <th>Term Schedule</th>
                            <th>Monthly Rent</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {leases.slice(0, 4).map((l) => (
                            <tr key={l.id}>
                              <td><strong>#{l.id}</strong></td>
                              <td>{l.property_title || `Property #${l.property}`}</td>
                              <td>{l.tenant_name || `Tenant #${l.tenant}`}</td>
                              <td>{l.start_date} → {l.end_date}</td>
                              <td><strong>৳ {Number(l.rent_amount).toLocaleString()}</strong></td>
                              <td>{getStatusBadge(l.status)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB: PROPERTIES */}
            {activeTab === 'properties' && (
              <div>
                <div className="rf-dash-section-header">
                  <div>
                    <h2 className="rf-dash-section-title">Property Listings Directory</h2>
                    <p className="rf-dash-section-sub">
                      Manage all live commercial, residential, and land listings across Bangladesh.
                    </p>
                  </div>
                  <button
                    className="rf-btn-terracotta"
                    onClick={() => setShowAddPropertyModal(true)}
                  >
                    <Plus size={16} /> + Add Property Listing
                  </button>
                </div>

                {properties.length === 0 ? (
                  <div className="rf-dash-empty-state">
                    <div className="rf-dash-empty-icon">
                      <Building2 size={24} />
                    </div>
                    <h3 className="rf-dash-empty-title">No Properties in Portfolio</h3>
                    <p className="rf-dash-empty-desc">
                      Get started by listing your first apartment, commercial floor, or plot.
                    </p>
                    <button
                      className="rf-btn-terracotta"
                      onClick={() => setShowAddPropertyModal(true)}
                    >
                      <Plus size={16} /> Add First Property
                    </button>
                  </div>
                ) : (
                  <div className="rf-dash-table-wrap">
                    <table className="rf-dash-table">
                      <thead>
                        <tr>
                          <th>Property Title</th>
                          <th>Type</th>
                          <th>Location</th>
                          <th>Bed / Bath</th>
                          <th>Area (Sqft)</th>
                          <th>Price (৳ BDT)</th>
                          <th style={{ textAlign: 'right' }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {properties.map((p) => (
                          <tr key={p.id}>
                            <td>
                              <div style={{ fontWeight: 700, color: '#18181B' }}>{p.title}</div>
                              {p.is_featured && (
                                <span className="rf-status-badge amber" style={{ marginTop: '4px' }}>
                                  Featured
                                </span>
                              )}
                            </td>
                            <td>
                              <span className="rf-status-badge blue">{p.property_type}</span>
                            </td>
                            <td>
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#71717A' }}>
                                <MapPin size={13} /> {p.location}
                              </span>
                            </td>
                            <td>{p.bedrooms || 0} Beds • {p.bathrooms || 0} Baths</td>
                            <td>{p.area_sqft ? `${Number(p.area_sqft).toLocaleString()} sqft` : '—'}</td>
                            <td>
                              <strong style={{ color: '#D95A32' }}>
                                ৳ {Number(p.price).toLocaleString()}
                              </strong>
                            </td>
                            <td style={{ textAlign: 'right' }}>
                              <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                                <button
                                  className="rf-table-action-btn"
                                  onClick={() => onSelectProperty(p)}
                                  title="View Public Details"
                                >
                                  <Eye size={13} /> View
                                </button>
                                <button
                                  className="rf-table-action-btn danger"
                                  onClick={() => handleDeleteProperty(p.id)}
                                  title="Delete Property"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* TAB: LEASES */}
            {activeTab === 'leases' && (
              <div>
                <div className="rf-dash-section-header">
                  <div>
                    <h2 className="rf-dash-section-title">Lease Contracts & Agreements</h2>
                    <p className="rf-dash-section-sub">
                      Active occupancy agreements, start/end dates, and recurring monthly rents.
                    </p>
                  </div>
                  <button
                    className="rf-btn-terracotta"
                    onClick={() => setShowAddLeaseModal(true)}
                  >
                    <Plus size={16} /> + Register New Lease
                  </button>
                </div>

                {leases.length === 0 ? (
                  <div className="rf-dash-empty-state">
                    <div className="rf-dash-empty-icon">
                      <FileText size={24} />
                    </div>
                    <h3 className="rf-dash-empty-title">No Active Leases Registered</h3>
                    <p className="rf-dash-empty-desc">
                      Assign a tenant to a property to generate and track a legal lease agreement.
                    </p>
                    <button
                      className="rf-btn-terracotta"
                      onClick={() => setShowAddLeaseModal(true)}
                    >
                      <Plus size={16} /> Register First Lease
                    </button>
                  </div>
                ) : (
                  <div className="rf-dash-table-wrap">
                    <table className="rf-dash-table">
                      <thead>
                        <tr>
                          <th>Contract ID</th>
                          <th>Property Unit</th>
                          <th>Tenant Name</th>
                          <th>Schedule</th>
                          <th>Monthly Rent (৳ BDT)</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {leases.map((l) => (
                          <tr key={l.id}>
                            <td><strong>#{l.id}</strong></td>
                            <td>{l.property_title || `Property #${l.property}`}</td>
                            <td>{l.tenant_name || `Tenant #${l.tenant}`}</td>
                            <td>
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#71717A' }}>
                                <Calendar size={13} /> {l.start_date} → {l.end_date}
                              </span>
                            </td>
                            <td>
                              <strong style={{ color: '#18181B' }}>৳ {Number(l.rent_amount).toLocaleString()}</strong>
                            </td>
                            <td>{getStatusBadge(l.status)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* TAB: PAYMENTS */}
            {activeTab === 'payments' && (
              <div>
                <div className="rf-dash-section-header">
                  <div>
                    <h2 className="rf-dash-section-title">Rent Collections & Ledger</h2>
                    <p className="rf-dash-section-sub">
                      Recorded financial receipts via bKash, Nagad, Bank Transfer, or Debit/Credit Card.
                    </p>
                  </div>
                  <button
                    className="rf-btn-terracotta"
                    onClick={() => setShowAddPaymentModal(true)}
                  >
                    <Plus size={16} /> + Record Rent Payment
                  </button>
                </div>

                {payments.length === 0 ? (
                  <div className="rf-dash-empty-state">
                    <div className="rf-dash-empty-icon">
                      <BadgeDollarSign size={24} />
                    </div>
                    <h3 className="rf-dash-empty-title">No Payment Transactions</h3>
                    <p className="rf-dash-empty-desc">
                      Record rent remittances from your tenants to keep accounts balanced.
                    </p>
                    <button
                      className="rf-btn-terracotta"
                      onClick={() => setShowAddPaymentModal(true)}
                    >
                      <Plus size={16} /> Log First Payment
                    </button>
                  </div>
                ) : (
                  <div className="rf-dash-table-wrap">
                    <table className="rf-dash-table">
                      <thead>
                        <tr>
                          <th>Txn ID</th>
                          <th>Associated Lease</th>
                          <th>Payment Date</th>
                          <th>Remitted Amount (৳)</th>
                          <th>Payment Method</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {payments.map((p) => (
                          <tr key={p.id}>
                            <td><strong>#{p.id}</strong></td>
                            <td>Lease #{p.lease}</td>
                            <td>
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#71717A' }}>
                                <Calendar size={13} /> {p.payment_date}
                              </span>
                            </td>
                            <td>
                              <strong style={{ color: '#D95A32' }}>৳ {Number(p.amount).toLocaleString()}</strong>
                            </td>
                            <td>
                              <span className={getMethodBadgeClass(p.method)}>{p.method.toUpperCase()}</span>
                            </td>
                            <td>{getStatusBadge(p.status)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* TAB: TENANTS DIRECTORY */}
            {activeTab === 'tenants' && (
              <div>
                <div className="rf-dash-section-header">
                  <div>
                    <h2 className="rf-dash-section-title">Verified Tenants Directory</h2>
                    <p className="rf-dash-section-sub">
                      Contact details, registered profiles, and lease associations.
                    </p>
                  </div>
                  <button
                    className="rf-btn-terracotta"
                    onClick={() => setShowAddTenantModal(true)}
                  >
                    <UserPlus size={16} /> + Register New Tenant
                  </button>
                </div>

                {tenants.length === 0 ? (
                  <div className="rf-dash-empty-state">
                    <div className="rf-dash-empty-icon">
                      <Users size={24} />
                    </div>
                    <h3 className="rf-dash-empty-title">No Tenants in Directory</h3>
                    <p className="rf-dash-empty-desc">
                      Add tenant records before associating them with active property lease agreements.
                    </p>
                    <button
                      className="rf-btn-terracotta"
                      onClick={() => setShowAddTenantModal(true)}
                    >
                      <UserPlus size={16} /> Register First Tenant
                    </button>
                  </div>
                ) : (
                  <div className="rf-dash-table-wrap">
                    <table className="rf-dash-table">
                      <thead>
                        <tr>
                          <th>Tenant ID</th>
                          <th>Full Name</th>
                          <th>Email Address</th>
                          <th>Phone Number</th>
                          <th>Registered Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tenants.map((t) => (
                          <tr key={t.id}>
                            <td><strong>#{t.id}</strong></td>
                            <td>
                              <strong style={{ color: '#18181B' }}>{t.full_name}</strong>
                            </td>
                            <td>{t.email || '—'}</td>
                            <td>{t.phone || '—'}</td>
                            <td>
                              {t.created_at ? new Date(t.created_at).toLocaleDateString('en-GB') : '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* =========================================================================
          MODALS & FORM DRAWERS (Bangladeshi Specs, Clean Design)
         ========================================================================= */}

      {/* 1. Add Property Modal */}
      {showAddPropertyModal && (
        <div className="rf-dash-modal-backdrop" onClick={() => setShowAddPropertyModal(false)}>
          <div className="rf-dash-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="rf-dash-modal-header">
              <h3 className="rf-dash-modal-title">
                <Building2 size={20} className="text-terracotta" /> Add Property Listing
              </h3>
              <button
                className="rf-dash-modal-close"
                onClick={() => setShowAddPropertyModal(false)}
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreateProperty}>
              <div className="rf-dash-modal-body">
                <div className="rf-dash-form-grid">
                  <div className="rf-dash-form-full">
                    <label className="rf-dash-input-label">Property Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Modern Lakeview Luxury 3-Bed Flat"
                      className="rf-dash-input"
                      value={newProperty.title}
                      onChange={(e) => setNewProperty({ ...newProperty, title: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="rf-dash-input-label">Property Type *</label>
                    <select
                      className="rf-dash-select"
                      value={newProperty.property_type}
                      onChange={(e) => setNewProperty({ ...newProperty, property_type: e.target.value })}
                    >
                      <option value="apartment">Apartment</option>
                      <option value="flat">Flat</option>
                      <option value="house">House</option>
                      <option value="villa">Villa</option>
                      <option value="land">Land (Plot)</option>
                      <option value="field">Field (Agricultural)</option>
                      <option value="commercial">Commercial Space</option>
                      <option value="office">Office</option>
                    </select>
                  </div>

                  <div>
                    <label className="rf-dash-input-label">Price in ৳ BDT *</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 75000"
                      className="rf-dash-input"
                      value={newProperty.price}
                      onChange={(e) => setNewProperty({ ...newProperty, price: e.target.value })}
                    />
                  </div>

                  <div className="rf-dash-form-full">
                    <label className="rf-dash-input-label">Location / City Area *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Road 11, Banani, Dhaka"
                      className="rf-dash-input"
                      value={newProperty.location}
                      onChange={(e) => setNewProperty({ ...newProperty, location: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="rf-dash-input-label">Bedrooms</label>
                    <input
                      type="number"
                      min="0"
                      className="rf-dash-input"
                      value={newProperty.bedrooms}
                      onChange={(e) => setNewProperty({ ...newProperty, bedrooms: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="rf-dash-input-label">Bathrooms</label>
                    <input
                      type="number"
                      min="0"
                      className="rf-dash-input"
                      value={newProperty.bathrooms}
                      onChange={(e) => setNewProperty({ ...newProperty, bathrooms: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="rf-dash-input-label">Area (Sq. Ft)</label>
                    <input
                      type="number"
                      min="0"
                      placeholder="e.g. 1650"
                      className="rf-dash-input"
                      value={newProperty.area_sqft}
                      onChange={(e) => setNewProperty({ ...newProperty, area_sqft: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="rf-dash-input-label">Featured Status</label>
                    <select
                      className="rf-dash-select"
                      value={newProperty.is_featured ? 'true' : 'false'}
                      onChange={(e) => setNewProperty({ ...newProperty, is_featured: e.target.value === 'true' })}
                    >
                      <option value="false">Standard Listing</option>
                      <option value="true">Featured Showcase</option>
                    </select>
                  </div>

                  <div className="rf-dash-form-full">
                    <label className="rf-dash-input-label">Amenities (comma separated)</label>
                    <input
                      type="text"
                      className="rf-dash-input"
                      placeholder="24/7 Security, Elevator, Generator Backup, Car Parking"
                      value={newProperty.amenities}
                      onChange={(e) => setNewProperty({ ...newProperty, amenities: e.target.value })}
                    />
                  </div>

                  <div className="rf-dash-form-full">
                    <label className="rf-dash-input-label">Description</label>
                    <textarea
                      rows="3"
                      className="rf-dash-textarea"
                      placeholder="High-spec residential unit with south-facing balcony, premium fixtures, and uninterrupted utility connections."
                      value={newProperty.description}
                      onChange={(e) => setNewProperty({ ...newProperty, description: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="rf-dash-modal-footer">
                <button
                  type="button"
                  className="rf-btn-outline"
                  onClick={() => setShowAddPropertyModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="rf-btn-terracotta"
                >
                  {actionLoading ? 'Publishing...' : 'Publish Property Listing'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Add Tenant Modal */}
      {showAddTenantModal && (
        <div className="rf-dash-modal-backdrop" onClick={() => setShowAddTenantModal(false)}>
          <div className="rf-dash-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="rf-dash-modal-header">
              <h3 className="rf-dash-modal-title">
                <UserPlus size={20} className="text-terracotta" /> Register Tenant Record
              </h3>
              <button
                className="rf-dash-modal-close"
                onClick={() => setShowAddTenantModal(false)}
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreateTenant}>
              <div className="rf-dash-modal-body">
                <div className="rf-dash-form-grid">
                  <div className="rf-dash-form-full">
                    <label className="rf-dash-input-label">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mahbubul Alam"
                      className="rf-dash-input"
                      value={newTenant.full_name}
                      onChange={(e) => setNewTenant({ ...newTenant, full_name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="rf-dash-input-label">Email Address</label>
                    <input
                      type="email"
                      placeholder="mahbub@gmail.com"
                      className="rf-dash-input"
                      value={newTenant.email}
                      onChange={(e) => setNewTenant({ ...newTenant, email: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="rf-dash-input-label">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+880 1711-234567"
                      className="rf-dash-input"
                      value={newTenant.phone}
                      onChange={(e) => setNewTenant({ ...newTenant, phone: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="rf-dash-modal-footer">
                <button
                  type="button"
                  className="rf-btn-outline"
                  onClick={() => setShowAddTenantModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="rf-btn-terracotta"
                >
                  {actionLoading ? 'Saving...' : 'Add Tenant'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. Add Lease Modal */}
      {showAddLeaseModal && (
        <div className="rf-dash-modal-backdrop" onClick={() => setShowAddLeaseModal(false)}>
          <div className="rf-dash-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="rf-dash-modal-header">
              <h3 className="rf-dash-modal-title">
                <FileText size={20} className="text-terracotta" /> Register New Lease Agreement
              </h3>
              <button
                className="rf-dash-modal-close"
                onClick={() => setShowAddLeaseModal(false)}
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreateLease}>
              <div className="rf-dash-modal-body">
                <div className="rf-dash-form-grid">
                  <div className="rf-dash-form-full">
                    <label className="rf-dash-input-label">Select Property *</label>
                    <select
                      required
                      className="rf-dash-select"
                      value={newLease.property}
                      onChange={(e) => setNewLease({ ...newLease, property: e.target.value })}
                    >
                      <option value="">Choose property unit...</option>
                      {properties.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title} ({p.location}) - ৳{Number(p.price).toLocaleString()}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="rf-dash-form-full">
                    <label className="rf-dash-input-label">Select Tenant *</label>
                    <select
                      required
                      className="rf-dash-select"
                      value={newLease.tenant}
                      onChange={(e) => setNewLease({ ...newLease, tenant: e.target.value })}
                    >
                      <option value="">Choose tenant...</option>
                      {tenants.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.full_name} ({t.phone || t.email})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="rf-dash-input-label">Monthly Rent (৳ BDT) *</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 60000"
                      className="rf-dash-input"
                      value={newLease.rent_amount}
                      onChange={(e) => setNewLease({ ...newLease, rent_amount: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="rf-dash-input-label">Contract Status</label>
                    <select
                      className="rf-dash-select"
                      value={newLease.status}
                      onChange={(e) => setNewLease({ ...newLease, status: e.target.value })}
                    >
                      <option value="active">Active</option>
                      <option value="pending">Pending</option>
                      <option value="terminated">Terminated</option>
                    </select>
                  </div>

                  <div>
                    <label className="rf-dash-input-label">Start Date *</label>
                    <input
                      type="date"
                      required
                      className="rf-dash-input"
                      value={newLease.start_date}
                      onChange={(e) => setNewLease({ ...newLease, start_date: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="rf-dash-input-label">End Date *</label>
                    <input
                      type="date"
                      required
                      className="rf-dash-input"
                      value={newLease.end_date}
                      onChange={(e) => setNewLease({ ...newLease, end_date: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="rf-dash-modal-footer">
                <button
                  type="button"
                  className="rf-btn-outline"
                  onClick={() => setShowAddLeaseModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="rf-btn-terracotta"
                >
                  {actionLoading ? 'Creating...' : 'Create Lease Agreement'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. Add Payment Modal */}
      {showAddPaymentModal && (
        <div className="rf-dash-modal-backdrop" onClick={() => setShowAddPaymentModal(false)}>
          <div className="rf-dash-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="rf-dash-modal-header">
              <h3 className="rf-dash-modal-title">
                <BadgeDollarSign size={20} className="text-terracotta" /> Record Rent Payment
              </h3>
              <button
                className="rf-dash-modal-close"
                onClick={() => setShowAddPaymentModal(false)}
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreatePayment}>
              <div className="rf-dash-modal-body">
                <div className="rf-dash-form-grid">
                  <div className="rf-dash-form-full">
                    <label className="rf-dash-input-label">Select Active Lease *</label>
                    <select
                      required
                      className="rf-dash-select"
                      value={newPayment.lease}
                      onChange={(e) => setNewPayment({ ...newPayment, lease: e.target.value })}
                    >
                      <option value="">Choose lease contract...</option>
                      {leases.map((l) => (
                        <option key={l.id} value={l.id}>
                          Lease #{l.id} — {l.property_title || `Prop ${l.property}`} ({l.tenant_name || `Tenant ${l.tenant}`}) — ৳{Number(l.rent_amount).toLocaleString()}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="rf-dash-input-label">Amount (৳ BDT) *</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 50000"
                      className="rf-dash-input"
                      value={newPayment.amount}
                      onChange={(e) => setNewPayment({ ...newPayment, amount: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="rf-dash-input-label">Payment Method *</label>
                    <select
                      className="rf-dash-select"
                      value={newPayment.method}
                      onChange={(e) => setNewPayment({ ...newPayment, method: e.target.value })}
                    >
                      <option value="bkash">bKash</option>
                      <option value="nagad">Nagad</option>
                      <option value="bank">Bank Transfer</option>
                      <option value="card">Debit / Credit Card</option>
                      <option value="cash">Cash Receipt</option>
                    </select>
                  </div>

                  <div>
                    <label className="rf-dash-input-label">Payment Date *</label>
                    <input
                      type="date"
                      required
                      className="rf-dash-input"
                      value={newPayment.payment_date}
                      onChange={(e) => setNewPayment({ ...newPayment, payment_date: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="rf-dash-input-label">Payment Status</label>
                    <select
                      className="rf-dash-select"
                      value={newPayment.status}
                      onChange={(e) => setNewPayment({ ...newPayment, status: e.target.value })}
                    >
                      <option value="paid">Paid</option>
                      <option value="pending">Pending</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="rf-dash-modal-footer">
                <button
                  type="button"
                  className="rf-btn-outline"
                  onClick={() => setShowAddPaymentModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="rf-btn-terracotta"
                >
                  {actionLoading ? 'Recording...' : 'Record Payment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
