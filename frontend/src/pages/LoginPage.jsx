import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Building2, 
  ArrowLeft, 
  ArrowRight, 
  Lock, 
  User, 
  AlertCircle, 
  CheckCircle2, 
  Sparkles,
  ShieldCheck,
  Eye,
  EyeOff
} from 'lucide-react';

export default function LoginPage({ onNavigate }) {
  const { loginUser } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError('Please provide both username and password.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const userData = await loginUser(username.trim(), password);
      // Navigate on success: go to dashboard if owner/agent/admin, otherwise properties
      if (userData?.role === 'owner' || userData?.role === 'agent' || userData?.role === 'admin') {
        if (onNavigate) onNavigate('dashboard');
      } else {
        if (onNavigate) onNavigate('properties');
      }
    } catch (err) {
      const msg = err.message || 'Invalid username or password. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoFill = (u, p) => {
    setUsername(u);
    setPassword(p);
    setError('');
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
        <div className="rf-auth-card-container">
          {/* Decorative Tag */}
          <div className="rf-auth-card-header">
            <div className="rf-pill-tag">
              <Sparkles size={13} className="rf-tag-sparkle" />
              <span>Welcome Back</span>
            </div>
            <h1 className="rf-auth-title">Sign in to your account</h1>
            <p className="rf-auth-subtitle">
              Access your real estate portfolio, saved properties, leases, and inquiries.
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="rf-auth-alert error">
              <AlertCircle size={18} className="rf-alert-icon" />
              <div className="rf-alert-content">
                <span className="rf-alert-title">Authentication Failed</span>
                <span className="rf-alert-desc">{error}</span>
              </div>
            </div>
          )}

          {/* Sign In Form */}
          <form onSubmit={handleSubmit} className="rf-auth-form" noValidate>
            <div className="rf-form-field">
              <label htmlFor="login-username" className="rf-field-label">
                Username
              </label>
              <div className="rf-input-wrapper">
                <User size={18} className="rf-input-icon" />
                <input
                  id="login-username"
                  type="text"
                  required
                  autoFocus
                  autoComplete="username"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="rf-auth-input"
                />
              </div>
            </div>

            <div className="rf-form-field">
              <div className="rf-field-label-row">
                <label htmlFor="login-password" className="rf-field-label">
                  Password
                </label>
              </div>
              <div className="rf-input-wrapper">
                <Lock size={18} className="rf-input-icon" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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

            <button
              type="submit"
              disabled={loading}
              className="rf-auth-submit-btn"
            >
              <span>{loading ? 'Signing In...' : 'Sign In'}</span>
              <ArrowRight size={16} className="rf-btn-arrow" />
            </button>
          </form>

          {/* Quick Demo Credentials Pill Bar */}
          <div className="rf-demo-box">
            <div className="rf-demo-box-header">
              <ShieldCheck size={14} />
              <span>Quick Demo Accounts</span>
            </div>
            <div className="rf-demo-pills">
              <button
                type="button"
                className="rf-demo-pill"
                onClick={() => handleDemoFill('admin', 'admin1234')}
              >
                <strong>Admin:</strong> admin
              </button>
              <button
                type="button"
                className="rf-demo-pill"
                onClick={() => handleDemoFill('owner_john', 'owner1234')}
              >
                <strong>Owner:</strong> owner_john
              </button>
              <button
                type="button"
                className="rf-demo-pill"
                onClick={() => handleDemoFill('tenant_alex', 'tenant1234')}
              >
                <strong>Tenant:</strong> tenant_alex
              </button>
            </div>
          </div>

          {/* Switch to Register */}
          <div className="rf-auth-card-footer">
            <span className="rf-footer-prompt">Don't have an account yet?</span>
            <button
              type="button"
              className="rf-auth-switch-link"
              onClick={() => onNavigate && onNavigate('register')}
            >
              Create Account →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
