import { useState, useEffect } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { 
  Wrench, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Building2, 
  Sparkles, 
  Filter, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Info,
  Calendar,
  Layers,
  ChevronDown
} from 'lucide-react';

const COMMON_ISSUES = [
  'HVAC & Air Conditioning Repair',
  'Plumbing Leak & Pipe Drainage',
  'Electrical & Circuit Breaker',
  'Appliance Diagnostic & Repair',
  'Roof & Gutter Servicing',
  'Structural, Locks & Access Security'
];

export default function Maintenance() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const [form, setForm] = useState({
    property: '',
    issue: '',
    description: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const canUpdateStatus = user && ['owner', 'agent', 'admin'].includes(user.role);

  const loadData = async () => {
    setLoading(true);
    try {
      const [reqList, propList] = await Promise.all([
        api.getMaintenance().catch(() => []),
        api.getProperties().catch(() => []),
      ]);
      setRequests(reqList || []);
      setProperties(propList || []);
    } catch (err) {
      setError(err.message || 'Failed to load maintenance requests.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    if (!form.property || !form.issue) return;

    setSubmitting(true);
    setSubmitSuccess(false);
    try {
      await api.createMaintenance({
        property: parseInt(form.property, 10),
        issue: form.issue,
        description: form.description,
        status: 'pending',
      });
      setForm({ property: '', issue: '', description: '' });
      setSubmitSuccess(true);
      setTimeout(() => setSubmitSuccess(false), 5000);
      loadData();
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.updateMaintenanceStatus(id, { status: newStatus });
      loadData();
    } catch (err) {
      alert(err.message);
    }
  };

  // Metrics computation
  const pendingCount = requests.filter(r => r.status === 'pending').length;
  const inProgressCount = requests.filter(r => r.status === 'in_progress').length;
  const resolvedCount = requests.filter(r => r.status === 'resolved').length;

  const filteredRequests = requests.filter(req => {
    if (activeFilter === 'all') return true;
    return req.status === activeFilter;
  });

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Just now';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="rf-maintenance-page">
      <section className="rf-hero-container">
        {/* Top Editorial Row */}
        <div className="rf-hero-editorial-row">
          <div className="rf-hero-title-col">
            <h1 className="rf-hero-main-title">Facility Operations & Service Desk.</h1>
          </div>
          <div className="rf-hero-subtitle-col">
            <p className="rf-hero-lead-text">
              Dispatch repair teams, log tenant work orders, and review SLA resolutions across all managed residential and commercial properties.
            </p>
          </div>
        </div>

        {/* Hero Visual Card with 28px rounded radius, height ~380px, scenic modern architecture photo */}
        <div className="rf-hero-visual-card rf-maintenance-hero-card">
          <div className="rf-hero-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80"
              alt="Architectural modern residential estate management"
              className="rf-hero-image"
              loading="eager"
            />
            <div className="rf-hero-overlay-gradient"></div>
            <div className="rf-hero-tag-badge">
              <Sparkles size={14} className="rf-tag-icon" />
              <span>Corelogic Central Facility Desk</span>
            </div>
          </div>

          {/* Embedded Floating Horizontal Spec Pill Bar */}
          <div className="rf-search-pill-wrapper rf-maintenance-pill-wrapper">
            <div className="rf-search-pill-form rf-maintenance-spec-bar">
              {/* Open Tickets */}
              <div className="rf-pill-group rf-m-pill-stat">
                <span className="rf-pill-label">Open Tickets</span>
                <div className="rf-pill-stat-val">
                  <span className="rf-stat-dot rf-dot-amber"></span>
                  <span className="rf-stat-number">{pendingCount}</span>
                  <span className="rf-stat-sub">Waiting Dispatch</span>
                </div>
              </div>

              <div className="rf-pill-divider"></div>

              {/* In Progress */}
              <div className="rf-pill-group rf-m-pill-stat">
                <span className="rf-pill-label">In Progress</span>
                <div className="rf-pill-stat-val">
                  <span className="rf-stat-dot rf-dot-blue"></span>
                  <span className="rf-stat-number">{inProgressCount}</span>
                  <span className="rf-stat-sub">Under Repair</span>
                </div>
              </div>

              <div className="rf-pill-divider"></div>

              {/* Resolved */}
              <div className="rf-pill-group rf-m-pill-stat">
                <span className="rf-pill-label">Resolved</span>
                <div className="rf-pill-stat-val">
                  <span className="rf-stat-dot rf-dot-green"></span>
                  <span className="rf-stat-number">{resolvedCount}</span>
                  <span className="rf-stat-sub">Completed</span>
                </div>
              </div>

              <div className="rf-pill-divider"></div>

              {/* Avg SLA */}
              <div className="rf-pill-group rf-m-pill-stat">
                <span className="rf-pill-label">Avg SLA</span>
                <div className="rf-pill-stat-val">
                  <Clock size={16} className="rf-sla-icon" />
                  <span className="rf-stat-number">&lt; 24 Hours</span>
                  <span className="rf-stat-sub">Guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Two-Column 60/30/10 Content Area */}
      <div className="rf-maintenance-container">
        <div className="rf-maintenance-grid">
          {/* Left Column: Submit Service Work Order Form Card */}
          <div className="rf-m-col-form">
            <div className="rf-m-card rf-m-form-card">
              <div className="rf-m-card-header">
                <div className="rf-m-header-icon-wrap">
                  <Wrench size={20} className="rf-m-header-icon" />
                </div>
                <div>
                  <h2 className="rf-m-card-title">Submit Service Work Order</h2>
                  <p className="rf-m-card-desc">
                    Log an incident or request facility maintenance for your residence.
                  </p>
                </div>
              </div>

              {submitSuccess && (
                <div className="rf-m-alert rf-m-alert-success">
                  <CheckCircle2 size={18} />
                  <span>Work order successfully dispatched to facility team.</span>
                </div>
              )}

              <form onSubmit={handleCreateRequest} className="rf-m-form">
                {/* Select Property */}
                <div className="rf-m-field">
                  <label className="rf-m-label">
                    <span>Target Property Unit</span>
                    <span className="rf-m-req">*</span>
                  </label>
                  <div className="rf-m-select-wrap">
                    <Building2 size={18} className="rf-m-input-icon" />
                    <select
                      required
                      value={form.property}
                      onChange={(e) => setForm({ ...form, property: e.target.value })}
                      className="rf-m-select"
                    >
                      <option value="">Select managed property unit...</option>
                      {properties.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title} — {p.location}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="rf-m-select-arrow" />
                  </div>
                </div>

                {/* Common Issue Category Quick-Pills */}
                <div className="rf-m-field">
                  <label className="rf-m-label">
                    <span>Quick Issue Presets</span>
                  </label>
                  <div className="rf-m-quick-pills">
                    {COMMON_ISSUES.map((preset) => (
                      <button
                        type="button"
                        key={preset}
                        onClick={() => setForm({ ...form, issue: preset })}
                        className={`rf-m-quick-pill ${form.issue === preset ? 'active' : ''}`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Issue Title Input */}
                <div className="rf-m-field">
                  <label className="rf-m-label">
                    <span>Issue Summary</span>
                    <span className="rf-m-req">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Master bathroom water pipe leakage"
                    value={form.issue}
                    onChange={(e) => setForm({ ...form, issue: e.target.value })}
                    className="rf-m-input"
                  />
                </div>

                {/* Detailed Description Textarea */}
                <div className="rf-m-field">
                  <label className="rf-m-label">
                    <span>Comprehensive Incident Details</span>
                  </label>
                  <textarea
                    rows="4"
                    placeholder="Describe specific symptoms, exact location inside the property, entry instructions, or urgency..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="rf-m-textarea"
                  />
                </div>

                <div className="rf-m-sla-callout">
                  <ShieldCheck size={18} className="rf-m-sla-callout-icon" />
                  <span>
                    Work orders are assigned an SLA technician within 4 business hours.
                  </span>
                </div>

                {/* Terracotta Button */}
                <button
                  type="submit"
                  className="rf-m-btn-submit"
                  disabled={submitting}
                >
                  <span>{submitting ? 'Dispatching Work Order...' : 'Submit Work Order'}</span>
                  <ArrowRight size={18} />
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Active Work Orders & Maintenance History */}
          <div className="rf-m-col-list">
            <div className="rf-m-card rf-m-list-card">
              <div className="rf-m-list-header">
                <div>
                  <h2 className="rf-m-card-title">
                    Active Work Orders & Maintenance History
                  </h2>
                  <p className="rf-m-card-desc">
                    Real-time status updates and resolution records for facility requests.
                  </p>
                </div>

                {/* Status Filter Tabs */}
                <div className="rf-m-filter-tabs">
                  <button
                    className={`rf-m-filter-tab ${activeFilter === 'all' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('all')}
                  >
                    All ({requests.length})
                  </button>
                  <button
                    className={`rf-m-filter-tab ${activeFilter === 'pending' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('pending')}
                  >
                    Pending ({pendingCount})
                  </button>
                  <button
                    className={`rf-m-filter-tab ${activeFilter === 'in_progress' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('in_progress')}
                  >
                    In Progress ({inProgressCount})
                  </button>
                  <button
                    className={`rf-m-filter-tab ${activeFilter === 'resolved' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('resolved')}
                  >
                    Resolved ({resolvedCount})
                  </button>
                </div>
              </div>

              {loading ? (
                <div className="rf-m-loading">
                  <div className="rf-m-spinner"></div>
                  <p>Fetching facility work orders...</p>
                </div>
              ) : error ? (
                <div className="rf-m-empty">
                  <AlertCircle size={36} color="var(--terracotta)" />
                  <p>{error}</p>
                </div>
              ) : filteredRequests.length === 0 ? (
                <div className="rf-m-empty">
                  <Layers size={40} className="rf-m-empty-icon" />
                  <h4>No work orders found</h4>
                  <p>
                    {activeFilter === 'all' 
                      ? 'No maintenance tickets have been logged yet for your properties.' 
                      : `There are currently no tickets matching "${activeFilter.replace('_', ' ')}".`}
                  </p>
                </div>
              ) : (
                <div className="rf-m-tickets-stack">
                  {filteredRequests.map((req) => {
                    const isPending = req.status === 'pending';
                    const isInProgress = req.status === 'in_progress';
                    const isResolved = req.status === 'resolved';

                    return (
                      <div
                        key={req.id}
                        className={`rf-m-ticket-card status-${req.status}`}
                      >
                        {/* Ticket Top bar */}
                        <div className="rf-m-ticket-header">
                          <div className="rf-m-ticket-left">
                            <span
                              className={`rf-m-badge ${
                                isPending
                                  ? 'badge-pending'
                                  : isInProgress
                                  ? 'badge-inprogress'
                                  : 'badge-resolved'
                              }`}
                            >
                              {isPending && <Clock size={13} />}
                              {isInProgress && <Zap size={13} />}
                              {isResolved && <CheckCircle2 size={13} />}
                              <span>
                                {req.status === 'in_progress'
                                  ? 'In Progress'
                                  : req.status?.toUpperCase()}
                              </span>
                            </span>

                            <span className="rf-m-ticket-id">#{req.id}</span>
                          </div>

                          <div className="rf-m-ticket-date">
                            <Calendar size={14} />
                            <span>{formatDate(req.created_at)}</span>
                          </div>
                        </div>

                        {/* Title & Property */}
                        <div className="rf-m-ticket-body">
                          <h3 className="rf-m-ticket-title">{req.issue}</h3>
                          
                          <div className="rf-m-ticket-property">
                            <Building2 size={16} className="rf-m-prop-icon" />
                            <span>
                              {req.property_title || `Property Unit #${req.property}`}
                            </span>
                            {req.tenant_name && (
                              <span className="rf-m-tenant-tag">
                                Tenant: {req.tenant_name}
                              </span>
                            )}
                          </div>

                          {req.description ? (
                            <p className="rf-m-ticket-description">{req.description}</p>
                          ) : (
                            <p className="rf-m-ticket-description empty-desc">
                              <em>No additional description provided.</em>
                            </p>
                          )}
                        </div>

                        {/* Ticket Footer with Role-based status changer */}
                        <div className="rf-m-ticket-footer">
                          {canUpdateStatus ? (
                            <div className="rf-m-status-changer">
                              <span className="rf-m-changer-label">Change Status:</span>
                              <div className="rf-m-changer-control">
                                <select
                                  value={req.status}
                                  onChange={(e) => handleStatusChange(req.id, e.target.value)}
                                  className="rf-m-changer-select"
                                >
                                  <option value="pending">Pending</option>
                                  <option value="in_progress">In Progress</option>
                                  <option value="resolved">Resolved</option>
                                </select>
                                <ChevronDown size={14} className="rf-m-changer-arrow" />
                              </div>
                            </div>
                          ) : (
                            <div className="rf-m-status-info">
                              <Info size={14} />
                              <span>Standard SLA: Dispatched within 24 hours</span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
