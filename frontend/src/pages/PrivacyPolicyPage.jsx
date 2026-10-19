import React from 'react';
import { 
  ShieldCheck, 
  Database, 
  Cookie, 
  Lock, 
  UserCheck, 
  Mail, 
  Clock, 
  FileText, 
  ArrowLeft 
} from 'lucide-react';

export default function PrivacyPolicyPage({ onBack, onNavigateLegal }) {
  return (
    <div className="rf-hero-container">
      {/* Top Editorial Row (Matching Home layout) */}
      <div className="rf-hero-editorial-row">
        <div className="rf-hero-title-col">
          <div className="rf-legal-breadcrumb" style={{ marginBottom: '16px' }}>
            <button className="rf-back-link-btn" onClick={onBack}>
              <ArrowLeft size={16} /> Back to Listings
            </button>
            <span className="rf-breadcrumb-sep">/</span>
            <span className="rf-breadcrumb-current">Legal &amp; Compliance</span>
          </div>
          <h1 className="rf-hero-main-title">
            Privacy Policy &amp; Digital Governance.
          </h1>
        </div>
        <div className="rf-hero-subtitle-col">
          <p className="rf-hero-lead-text">
            We safeguard your identity, confidential lease agreements, financial records, and platform interactions with enterprise-grade encryption.
          </p>
          <div className="rf-hero-discover-link" style={{ cursor: 'default' }}>
            <ShieldCheck size={16} style={{ color: '#D95A32', display: 'inline', marginRight: '6px' }} />
            Effective: November 2026 • TLS 1.3 Certified
          </div>
        </div>
      </div>

      {/* Hero Visual Card with 28px Radius & Floating Info Pill Bar */}
      <div className="rf-hero-visual-card" style={{ height: '380px', marginBottom: '40px' }}>
        <div className="rf-hero-image-wrap">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80"
            alt="Corporate security and governance tower"
            className="rf-hero-image"
          />
        </div>

        {/* Floating Spec Pill Bar */}
        <div className="rf-search-pill-wrapper">
          <div className="rf-search-pill-form" style={{ padding: '0.65rem 1.25rem' }}>
            <div className="rf-pill-group">
              <label className="rf-pill-label">Standard</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                GDPR &amp; BDT Compliant
              </div>
            </div>

            <div className="rf-pill-divider"></div>

            <div className="rf-pill-group">
              <label className="rf-pill-label">Encryption</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                256-Bit SSL/TLS 1.3
              </div>
            </div>

            <div className="rf-pill-divider"></div>

            <div className="rf-pill-group">
              <label className="rf-pill-label">Access Control</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                Strict Django RBAC
              </div>
            </div>

            <div className="rf-pill-divider"></div>

            <div className="rf-pill-group">
              <label className="rf-pill-label">Data Retention</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                Audit Escrow Mandate
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Legal Content Container */}
      <section className="rf-legal-body-section">
        <div className="rf-legal-container rf-legal-layout">
          
          {/* Quick Sticky Table of Contents */}
          <aside className="rf-legal-sidebar">
            <div className="rf-legal-toc-card">
              <h3 className="rf-toc-heading">Table of Contents</h3>
              <nav className="rf-toc-nav">
                <a href="#data-collection" className="rf-toc-link">1. Data Collection</a>
                <a href="#cookie-policy" className="rf-toc-link">2. Cookie Policy</a>
                <a href="#security" className="rf-toc-link">3. Information Security</a>
                <a href="#user-rights" className="rf-toc-link">4. User Rights & Choices</a>
                <a href="#third-party" className="rf-toc-link">5. Third-Party Disclosures</a>
                <a href="#contact" className="rf-toc-link">6. Contact Data Protection</a>
              </nav>

              <div className="rf-legal-help-box">
                <Mail size={16} className="rf-help-icon" />
                <div>
                  <div className="rf-help-title">Data Privacy Office</div>
                  <div className="rf-help-email">privacy@corelogic.com</div>
                </div>
              </div>
            </div>
          </aside>

          {/* Detailed Content */}
          <main className="rf-legal-content">
            
            {/* Section 1 */}
            <article id="data-collection" className="rf-legal-article">
              <div className="rf-article-header">
                <div className="rf-icon-pill">
                  <Database size={18} />
                </div>
                <h2>1. Data Collection & Information We Gather</h2>
              </div>
              <p>
                When you access or use the Corelogic web platform, create an account, list a property, apply for leases, 
                or submit tenant maintenance tickets, we collect information necessary to deliver our services with integrity:
              </p>
              
              <div className="rf-legal-grid-cards">
                <div className="rf-legal-subcard">
                  <h4>A. Account & Profile Data</h4>
                  <p>
                    Your full name, verified email address, phone number, designated user role 
                    (<em>Seeker</em>, <em>Owner</em>, or <em>Agent</em>), company affiliations, and official profile credentials.
                  </p>
                </div>
                <div className="rf-legal-subcard">
                  <h4>B. Property & Listing Data</h4>
                  <p>
                    Addresses, geographical coordinates, high-resolution media, interior features, square footage, 
                    pricing points, and municipal compliance documentation submitted by owners and agents.
                  </p>
                </div>
                <div className="rf-legal-subcard">
                  <h4>C. Lease & Financial Records</h4>
                  <p>
                    Lease contract dates, security deposit thresholds, transaction reference identifiers, 
                    and operational invoice metadata (sensitive payment details are processed via PCI-DSS compliant gateways).
                  </p>
                </div>
                <div className="rf-legal-subcard">
                  <h4>D. Diagnostic & Technical Metadata</h4>
                  <p>
                    IP addresses, browser client fingerprints, session duration, referral URLs, 
                    and operational event logs used strictly to ensure platform availability and detect fraud.
                  </p>
                </div>
              </div>
            </article>

            {/* Section 2 */}
            <article id="cookie-policy" className="rf-legal-article">
              <div className="rf-article-header">
                <div className="rf-icon-pill">
                  <Cookie size={18} />
                </div>
                <h2>2. Cookie Policy & Tracking Technologies</h2>
              </div>
              <p>
                Corelogic utilizes first-party cookies, session storage, and security tokens to maintain authenticated state, 
                streamline your property browsing experience, and remember search preferences across sessions.
              </p>
              <ul className="rf-legal-list">
                <li>
                  <strong>Essential Authentication Cookies:</strong> Required to authenticate sessions and preserve CSRF tokens 
                  across stateful API requests between React and our Django REST endpoints.
                </li>
                <li>
                  <strong>Preference & Filter State:</strong> Store location filters, pricing thresholds, and display toggles 
                  so returning users seamlessly resume their real estate research.
                </li>
                <li>
                  <strong>Zero Third-Party Advertising Trackers:</strong> Corelogic does not deploy invasive third-party ad networks 
                  or sell your browsing profile to speculative data brokers.
                </li>
              </ul>
            </article>

            {/* Section 3 */}
            <article id="security" className="rf-legal-article">
              <div className="rf-article-header">
                <div className="rf-icon-pill">
                  <Lock size={18} />
                </div>
                <h2>3. Security Infrastructure & Data Protection</h2>
              </div>
              <p>
                We implement comprehensive technical, administrative, and physical safeguards designed to shield your data against unauthorized access, loss, or disclosure:
              </p>
              <div className="rf-security-highlights">
                <div className="rf-security-row">
                  <div className="rf-check-dot" />
                  <div>
                    <strong>End-to-End Encryption:</strong> All client-server communications are encrypted in transit using TLS 1.3 cryptographic protocols.
                  </div>
                </div>
                <div className="rf-security-row">
                  <div className="rf-check-dot" />
                  <div>
                    <strong>Role-Based Access Control (RBAC):</strong> Strict Django permission tiers ensure property owners, agents, and tenants access only authorized data records.
                  </div>
                </div>
                <div className="rf-security-row">
                  <div className="rf-check-dot" />
                  <div>
                    <strong>Immutable Audit Logs:</strong> Critical actions, such as lease contract signing, payment recording, and maintenance status transitions, are systematically journaled.
                  </div>
                </div>
              </div>
            </article>

            {/* Section 4 */}
            <article id="user-rights" className="rf-legal-article">
              <div className="rf-article-header">
                <div className="rf-icon-pill">
                  <UserCheck size={18} />
                </div>
                <h2>4. Your Legal Rights & Data Portability</h2>
              </div>
              <p>
                Regardless of your geographic location, Corelogic guarantees transparent control over your digital footprint:
              </p>
              <ul className="rf-legal-list">
                <li><strong>Right of Access & Portability:</strong> You may request an export of all listings, lease records, and communication logs connected with your profile.</li>
                <li><strong>Right to Rectification:</strong> Edit or correct any inaccurate personal details directly within your Account Settings dashboard.</li>
                <li><strong>Right to Erasure ("Right to be Forgotten"):</strong> Request full account deactivation and removal of unencumbered personal records, subject to statutory tax and real estate escrow retention mandates.</li>
                <li><strong>Opt-Out of Communications:</strong> One-click unsubscribe options are standard across all transactional property alerts and newsletter distributions.</li>
              </ul>
            </article>

            {/* Section 5 */}
            <article id="third-party" className="rf-legal-article">
              <div className="rf-article-header">
                <div className="rf-icon-pill">
                  <FileText size={18} />
                </div>
                <h2>5. Third-Party Integrations & Disclosures</h2>
              </div>
              <p>
                We partner with vetted industry providers solely to fulfill core real estate operations:
              </p>
              <p>
                - Banking & Payment Processors: To reconcile earnest money, monthly rent, and agent fees.<br />
                - Cloud Infrastructure & Hosting: Secure database storage and multi-zone asset distribution.<br />
                - Licensed Partner Brokers: When you explicitly request on-site showings or property acquisition consultations.
              </p>
            </article>

            {/* Section 6 */}
            <article id="contact" className="rf-legal-article rf-contact-legal-card">
              <h3>Have questions regarding your privacy?</h3>
              <p>
                Our Data Governance team is available to assist you with inquiries, GDPR/CCPA requests, or security disclosures.
              </p>
              <div className="rf-contact-legal-actions">
                <a href="mailto:privacy@corelogic.com" className="rf-btn-terracotta">
                  Email Data Protection Officer
                </a>
                {onNavigateLegal && (
                  <button 
                    onClick={() => onNavigateLegal('terms')} 
                    className="rf-btn-secondary"
                  >
                    View Terms of Service
                  </button>
                )}
              </div>
            </article>

          </main>
        </div>
      </section>
    </div>
  );
}
