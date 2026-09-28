import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal({ isOpen, onClose }) {
  const { loginUser, registerUser } = useAuth();
  const [tab, setTab] = useState('login'); // 'login' or 'register'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'buyer',
  });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (tab === 'login') {
        await loginUser(formData.username, formData.password);
      } else {
        await registerUser(formData);
      }
      onClose();
    } catch (err) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="auth-tab-buttons">
            <button
              className={`tab-btn ${tab === 'login' ? 'active' : ''}`}
              onClick={() => {
                setTab('login');
                setError('');
              }}
            >
              Sign In
            </button>
            <button
              className={`tab-btn ${tab === 'register' ? 'active' : ''}`}
              onClick={() => {
                setTab('register');
                setError('');
              }}
            >
              Create Account
            </button>
          </div>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body form-stack">
          {error && <div className="alert alert-danger">{error}</div>}

          <div className="form-group">
            <label>Username *</label>
            <input
              type="text"
              required
              autoFocus
              placeholder="e.g. johndoe"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            />
          </div>

          {tab === 'register' && (
            <>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="e.g. john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Select Your User Role *</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                >
                  <option value="buyer">Property Seeker (Buyer / Renter)</option>
                  <option value="owner">Property Owner</option>
                  <option value="agent">Real Estate Agent</option>
                  <option value="admin">System Administrator</option>
                </select>
                <span className="field-hint">
                  Your role determines access to listing creation and dashboard capabilities.
                </span>
              </div>
            </>
          )}

          <div className="form-group">
            <label>Password *</label>
            <input
              type="password"
              required
              minLength={tab === 'register' ? 8 : 1}
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
            {tab === 'register' && (
              <span className="field-hint">Must be at least 8 characters.</span>
            )}
          </div>

          <button type="submit" className="btn btn-primary full-width" disabled={loading}>
            {loading ? 'Processing...' : tab === 'login' ? 'Sign In' : 'Register Account'}
          </button>

          <div className="auth-helper-box">
            <span className="helper-title">Demo Test Logins:</span>
            <div className="helper-pills">
              <span onClick={() => setFormData({ ...formData, username: 'admin', password: 'admin1234' })}>
                Admin: <code>admin / admin1234</code>
              </span>
              <span onClick={() => setFormData({ ...formData, username: 'owner_john', password: 'owner1234' })}>
                Owner: <code>owner_john / owner1234</code>
              </span>
              <span onClick={() => setFormData({ ...formData, username: 'tenant_alex', password: 'tenant1234' })}>
                Tenant: <code>tenant_alex / tenant1234</code>
              </span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
