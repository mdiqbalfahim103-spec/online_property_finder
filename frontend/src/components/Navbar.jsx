import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ChevronDown, ArrowRight, User, LogOut } from 'lucide-react';

export default function Navbar({ currentTab, onSelectTab, onOpenAuth, onOpenAddProperty }) {
  const { user, logoutUser } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="rf-clean-navbar">
      <div className="rf-clean-navbar-inner">
        {/* Left: Pill Navigation with dots */}
        <nav className="rf-left-nav">
          {/* Properties Dropdown */}
          <div
            className="rf-nav-pill-wrapper"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              className={`rf-nav-pill ${currentTab === 'properties' ? 'active' : ''}`}
              onClick={() => onSelectTab('properties')}
            >
              Properties <ChevronDown size={14} className="rf-chevron" />
            </button>

            {dropdownOpen && (
              <div className="rf-nav-dropdown-flyout">
                <button
                  className="rf-flyout-item"
                  onClick={() => {
                    onSelectTab('properties');
                    setDropdownOpen(false);
                  }}
                >
                  All Properties
                </button>
                <button
                  className="rf-flyout-item"
                  onClick={() => {
                    onSelectTab('properties');
                    setDropdownOpen(false);
                  }}
                >
                  Houses & Villas
                </button>
                <button
                  className="rf-flyout-item"
                  onClick={() => {
                    onSelectTab('properties');
                    setDropdownOpen(false);
                  }}
                >
                  Commercial Spaces
                </button>
              </div>
            )}
          </div>

          <span className="rf-nav-dot">•</span>

          <button
            className={`rf-nav-pill ${currentTab === 'about' ? 'active' : ''}`}
            onClick={() => onSelectTab('about')}
          >
            About Us
          </button>

          <span className="rf-nav-dot">•</span>

          <button
            className={`rf-nav-pill ${currentTab === 'blogs' ? 'active' : ''}`}
            onClick={() => onSelectTab('blogs')}
          >
            Blogs
          </button>

          <span className="rf-nav-dot">•</span>

          <button
            className={`rf-nav-pill ${currentTab === 'contact' ? 'active' : ''}`}
            onClick={() => onSelectTab('contact')}
          >
            Contact Us
          </button>

          {user && (
            <>
              <span className="rf-nav-dot">•</span>
              <button
                className={`rf-nav-pill ${currentTab === 'dashboard' ? 'active' : ''}`}
                onClick={() => onSelectTab('dashboard')}
              >
                Dashboard
              </button>
              <span className="rf-nav-dot">•</span>
              <button
                className={`rf-nav-pill ${currentTab === 'maintenance' ? 'active' : ''}`}
                onClick={() => onSelectTab('maintenance')}
              >
                Maintenance
              </button>
            </>
          )}
        </nav>

        {/* Right: Registration -> Terracotta Pill Button */}
        <div className="rf-right-actions">
          {user ? (
            <div className="rf-user-pill">
              <div className="rf-user-avatar-circle">
                <User size={14} className="rf-avatar-icon" />
              </div>
              <div className="rf-user-meta-info">
                <span className="rf-user-name">{user.username}</span>
                <span className="rf-user-role-badge">
                  {user.role ? user.role.toUpperCase() : 'USER'}
                </span>
              </div>
              <div className="rf-user-pill-divider"></div>
              <button
                type="button"
                className="rf-user-logout-btn"
                onClick={logoutUser}
                title="Sign Out"
                aria-label="Sign Out"
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <button className="rf-btn-registration" onClick={onOpenAuth}>
              <span>Registration</span>
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
