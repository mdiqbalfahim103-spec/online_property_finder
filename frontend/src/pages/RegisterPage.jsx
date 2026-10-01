import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Building2, 
  ArrowLeft, 
  ArrowRight, 
  Lock, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  AlertCircle, 
  CheckCircle2, 
  Sparkles, 
  KeyRound, 
  Briefcase, 
  Home, 
  ShieldCheck,
  Eye,
  EyeOff
} from 'lucide-react';

export default function RegisterPage({ onNavigate }) {
  const { registerUser } = useAuth();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'buyer',
    phone: '',
    address: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const roles = [
    {
      id: 'buyer',
      label: 'Buyer / Renter',
      desc: 'Browse luxury listings, schedule tours, and lease homes.',
      icon: Home,
    },
    {
      id: 'owner',
      label: 'Property Owner',
      desc: 'List estates, track leases, review maintenance, and view cashflow.',
      icon: KeyRound,
    },
    {
      id: 'agent',
      label: 'Real Estate Agent',
      desc: 'Manage multiple listings, assist clients, and close lease agreements.',
      icon: Briefcase,
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRoleSelect = (roleId) => {
    setFormData((prev) => ({ ...prev, role: roleId }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.username.trim()) {
      setError('Username is required.');
      return;
    }
    if (!formData.password || formData.password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const user = await registerUser({
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: formData.role,
        phone: formData.phone.trim(),
        address: formData.address.trim(),
      });

      // Redirect depending on registered role
      if (user?.role === 'owner' || user?.role === 'agent' || user?.role === 'admin') {
        if (onNavigate) onNavigate('dashboard');
      } else {
        if (onNavigate) onNavigate('properties');
      }
    } catch (err) {
      const msg = err.message || 'Registration failed. Please verify your details.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rf-auth-page-root">
      {/* Top Clean Header */}
      <header className="rf-auth-header">
        <div className="rf-auth-header-inner">
          <div 
            className="rf-auth-logo"
            onClick={() => onNavigate && onNavigate('properties')}
            role="button"
            tabIndex={0}
          >
            <div className="rf-logo-badge">
              <Building2 size={20} className="rf-logo-icon" />
            </div>
            <span className="rf-logo-text">Corelogic</span>
          </div>

          <button 
            type="button" 
            className="rf-auth-back-btn"
            onClick={() => onNavigate && onNavigate('properties')}
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </button>
        </div>
      </header>

      {/* Main Full-Page Content */}
      <main className="rf-auth-main">
        <div className="rf-auth-card-container rf-register-container">
          {/* Header Title */}
          <div className="rf-auth-card-header">
            <div className="rf-pill-tag">
              <Sparkles size={13} className="rf-tag-sparkle" />
              <span>Join Corelogic</span>
            </div>
            <h1 className="rf-auth-title">Create your Corelogic account</h1>
            <p className="rf-auth-subtitle">
              Choose your profile type to begin discovering or listing high-end properties.
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="rf-auth-alert error">
              <AlertCircle size={18} className="rf-alert-icon" />
              <div className="rf-alert-content">
                <span className="rf-alert-title">Registration Issue</span>
                <span className="rf-alert-desc">{error}</span>
              </div>
            </div>
          )}

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="rf-auth-form" noValidate>
            {/* Role Selection Radio Pill Group */}
            <div className="rf-form-field">
              <label className="rf-field-label">Select Your Account Type</label>
              <div className="rf-role-selector-grid">
                {roles.map((roleItem) => {
                  const Icon = roleItem.icon;
                  const isSelected = formData.role === roleItem.id;
                  return (
                    <div
                      key={roleItem.id}
                      className={`rf-role-pill-card ${isSelected ? 'active' : ''}`}
                      onClick={() => handleRoleSelect(roleItem.id)}
                      role="radio"
                      aria-checked={isSelected}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === ' ' || e.key === 'Enter') {
                          handleRoleSelect(roleItem.id);
                        }
                      }}
                    >
                      <div className="rf-role-icon-box">
                        <Icon size={18} />
                      </div>
                      <div className="rf-role-text-box">
                        <div className="rf-role-name-row">
                          <span className="rf-role-name">{roleItem.label}</span>
                          {isSelected && <CheckCircle2 size={15} className="rf-role-check" />}
                        </div>
                        <span className="rf-role-desc">{roleItem.desc}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Account Credentials */}
            <div className="rf-form-row-2col">
              <div className="rf-form-field">
                <label htmlFor="reg-username" className="rf-field-label">
                  Username *
                </label>
                <div className="rf-input-wrapper">
                  <User size={18} className="rf-input-icon" />
                  <input
                    id="reg-username"
                    name="username"
                    type="text"
                    required
                    autoFocus
                    placeholder="e.g. alexander_ross"
                    value={formData.username}
                    onChange={handleChange}
                    className="rf-auth-input"
                  />
                </div>
              </div>

              <div className="rf-form-field">
                <label htmlFor="reg-email" className="rf-field-label">
                  Email Address
                </label>
                <div className="rf-input-wrapper">
                  <Mail size={18} className="rf-input-icon" />
                  <input
                    id="reg-email"
                    name="email"
                    type="email"
                    placeholder="user@corelogic.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="rf-auth-input"
                  />
                </div>
              </div>
            </div>

            <div className="rf-form-field">
              <div className="rf-field-label-row">
                <label htmlFor="reg-password" className="rf-field-label">
                  Password *
                </label>
                <span className="rf-field-hint">Minimum 8 characters</span>
              </div>
              <div className="rf-input-wrapper">
                <Lock size={18} className="rf-input-icon" />
                <input
                  id="reg-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleChange}
                  className="rf-auth-input"
                />
                <button
                  type="button"
                  className="rf-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Profile Info: Phone & Address */}
            <div className="rf-form-row-2col">
              <div className="rf-form-field">
                <label htmlFor="reg-phone" className="rf-field-label">
                  Phone Number
                </label>
                <div className="rf-input-wrapper">
                  <Phone size={18} className="rf-input-icon" />
                  <input
                    id="reg-phone"
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 019-2834"
                    value={formData.phone}
                    onChange={handleChange}
                    className="rf-auth-input"
                  />
                </div>
              </div>

              <div className="rf-form-field">
                <label htmlFor="reg-address" className="rf-field-label">
                  City / Location
                </label>
                <div className="rf-input-wrapper">
                  <MapPin size={18} className="rf-input-icon" />
                  <input
                    id="reg-address"
                    name="address"
                    type="text"
                    placeholder="New York, NY"
                    value={formData.address}
                    onChange={handleChange}
                    className="rf-auth-input"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="rf-auth-submit-btn"
            >
              <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
              <ArrowRight size={16} className="rf-btn-arrow" />
            </button>
          </form>

          {/* Switch to Login */}
          <div className="rf-auth-card-footer">
            <span className="rf-footer-prompt">Already have an account?</span>
            <button
              type="button"
              className="rf-auth-switch-link"
              onClick={() => onNavigate && onNavigate('login')}
            >
              Sign In →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
