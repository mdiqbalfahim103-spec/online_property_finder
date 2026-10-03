import React from 'react';

export default function Footer({ onSelectTab }) {
  return (
    <footer className="rf-exact-footer">
      <div className="rf-exact-footer-inner">
        {/* Top 4 Columns */}
        <div className="rf-footer-columns">
          {/* Col 1: Brand & Contacts */}
          <div className="rf-footer-col-brand">
            <h3 className="rf-footer-brand-title">Corelogic</h3>
            <p className="rf-footer-email">contact@corelogic.com</p>
            <p className="rf-footer-phone">01601790791</p>

            <div className="rf-footer-social-icons">
              <a href="#facebook" className="rf-social-circle" aria-label="Facebook">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#twitter" className="rf-social-circle" aria-label="Twitter">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#linkedin" className="rf-social-circle" aria-label="LinkedIn">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Page */}
          <div className="rf-footer-col">
            <h5 className="rf-footer-heading">Page</h5>
            <ul className="rf-footer-nav-list">
              <li><button onClick={() => onSelectTab && onSelectTab('properties')}>Properties</button></li>
              <li><button onClick={() => onSelectTab && onSelectTab('about')}>About Us</button></li>
              <li><button onClick={() => onSelectTab && onSelectTab('blogs')}>Blogs</button></li>
              <li><button onClick={() => onSelectTab && onSelectTab('contact')}>Contact Us</button></li>
            </ul>
          </div>

          {/* Col 3: Resources */}
          <div className="rf-footer-col">
            <h5 className="rf-footer-heading">Resources</h5>
            <ul className="rf-footer-nav-list">
              <li><button>Agent</button></li>
              <li><button>How it works</button></li>
              <li><button>License</button></li>
              <li><button>Service</button></li>
            </ul>
          </div>

          {/* Col 4: Office Location */}
          <div className="rf-footer-col">
            <h5 className="rf-footer-heading">Office Location</h5>
            <p className="rf-footer-address">
              BGC Trust University Bangladesh,
              <br />
              Chittagong,
              <br />
              Bangladesh
            </p>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="rf-footer-bottom-bar">
          <div className="rf-footer-copyright-left">
            <span>&copy;Copyright {new Date().getFullYear()} Corelogic. All rights reserved.</span>
            <button 
              className="rf-legal-btn" 
              onClick={() => onSelectTab && onSelectTab('privacy')}
            >
              Privacy Policy
            </button>
          </div>

          <div className="rf-footer-legal-right">
            <button 
              className="rf-legal-btn" 
              onClick={() => onSelectTab && onSelectTab('terms')}
            >
              Term &amp; Conditions
            </button>
            <button 
              className="rf-legal-btn" 
              onClick={() => onSelectTab && onSelectTab('partner')}
            >
              Partner Agreement
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
