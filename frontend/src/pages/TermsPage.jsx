import React from 'react';
import { 
  FileCheck2, 
  Building2, 
  BadgeCheck, 
  CreditCard, 
  AlertTriangle, 
  Scale, 
  Clock, 
  ArrowLeft, 
  HelpCircle 
} from 'lucide-react';

export default function TermsPage({ onBack, onNavigateLegal }) {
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
            <span className="rf-breadcrumb-current">Legal &amp; Terms</span>
          </div>
          <h1 className="rf-hero-main-title">
            Terms of Service &amp; User Agreement.
          </h1>
        </div>
        <div className="rf-hero-subtitle-col">
          <p className="rf-hero-lead-text">
            Transparent ground rules establishing mutual rights, fair dealing, verified Bangladeshi deed representations, and escrow obligations.
          </p>
          <div className="rf-hero-discover-link" style={{ cursor: 'default' }}>
            <FileCheck2 size={16} style={{ color: '#D95A32', display: 'inline', marginRight: '6px' }} />
            Revision 2.4 • Applicable to All Users
          </div>
        </div>
      </div>

      {/* Hero Visual Card with 28px Radius & Floating Info Pill Bar */}
      <div className="rf-hero-visual-card" style={{ height: '380px', marginBottom: '40px' }}>
        <div className="rf-hero-image-wrap">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80"
            alt="Corporate law and real estate advisory office"
            className="rf-hero-image"
          />
        </div>

        {/* Floating Spec Pill Bar */}
        <div className="rf-search-pill-wrapper">
          <div className="rf-search-pill-form" style={{ padding: '0.65rem 1.25rem' }}>
            <div className="rf-pill-group">
              <label className="rf-pill-label">Governing Law</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                Transfer of Property Act
              </div>
            </div>

            <div className="rf-pill-divider"></div>

            <div className="rf-pill-group">
              <label className="rf-pill-label">Currency Standard</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                Bangladeshi Taka (BDT ৳)
              </div>
            </div>

            <div className="rf-pill-divider"></div>

            <div className="rf-pill-group">
              <label className="rf-pill-label">Listing Guarantee</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                100% Verified Deeds
              </div>
            </div>

            <div className="rf-pill-divider"></div>

            <div className="rf-pill-group">
              <label className="rf-pill-label">Dispute Resolution</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                Arbitration First
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Legal Content */}
      <section className="rf-legal-body-section">
        <div className="rf-legal-container rf-legal-layout">
          
          {/* Quick TOC Sidebar */}
          <aside className="rf-legal-sidebar">
            <div className="rf-legal-toc-card">
              <h3 className="rf-toc-heading">Table of Contents</h3>
              <nav className="rf-toc-nav">
                <a href="#platform-usage" className="rf-toc-link">1. Platform Usage &amp; Eligibility</a>
                <a href="#listing-accuracy" className="rf-toc-link">2. Listing Accuracy &amp; Standards</a>
                <a href="#leases-payments" className="rf-toc-link">3. Leases, Bookings &amp; Payments</a>
                <a href="#disclaimers" className="rf-toc-link">4. Disclaimers &amp; Liability</a>
                <a href="#termination" className="rf-toc-link">5. Account Termination &amp; Suspension</a>
                <a href="#governing-law" className="rf-toc-link">6. Governing Law &amp; Arbitration</a>
              </nav>

              <div className="rf-legal-help-box">
                <HelpCircle size={16} className="rf-help-icon" />
                <div>
                  <div className="rf-help-title">Legal Operations</div>
                  <div className="rf-help-email">legal@corelogic.com</div>
                </div>
              </div>
            </div>
          </aside>

          {/* Core Content */}
          <main className="rf-legal-content">
            
            {/* Section 1 */}
            <article id="platform-usage" className="rf-legal-article">
              <div className="rf-article-header">
                <div className="rf-icon-pill">
                  <Building2 size={18} />
                </div>
                <h2>1. Platform Usage &amp; Eligibility</h2>
              </div>
              <p>
                By accessing, registering with, or interacting on Corelogic ("the Platform"), you agree to be bound by these Terms and Conditions. 
                You must be at least 18 years of age and legally competent to enter into enforceable real estate agreements.
              </p>
              <div className="rf-legal-note-box">
                <strong>Permitted Use:</strong> Users are granted a revocable, non-exclusive license to discover properties, 
                communicate with accredited owners and agents, apply for vetted tenancies, and submit maintenance management tasks.
              </div>
              <ul className="rf-legal-list">
                <li>Automated scraping, bulk querying, or data harvesting without written authorization is strictly prohibited.</li>
                <li>Users may not impersonate licensed real estate brokers or misrepresent property ownership rights.</li>
                <li>Each registered account is individual and cannot be transferred or shared across non-authorized parties.</li>
              </ul>
            </article>

            {/* Section 2 */}
            <article id="listing-accuracy" className="rf-legal-article">
              <div className="rf-article-header">
                <div className="rf-icon-pill">
                  <BadgeCheck size={18} />
                </div>
                <h2>2. Listing Accuracy &amp; Property Representations</h2>
              </div>
              <p>
                Corelogic enforces stringent authenticity requirements for all residential and commercial property listings:
              </p>
              <div className="rf-legal-grid-cards">
                <div className="rf-legal-subcard">
                  <h4>A. Verifiable Information</h4>
                  <p>
                    All listed specifications, price quotations, square footage calculations, and amenity inventories 
                    must accurately reflect physical property conditions at the moment of publishing.
                  </p>
                </div>
                <div className="rf-legal-subcard">
                  <h4>B. Genuine Media Assets</h4>
                  <p>
                    Uploaded photographs, architectural layouts, and video walkthroughs must be authentic representations 
                    without misleading digital alterations or deceptive retouching.
                  </p>
                </div>
                <div className="rf-legal-subcard">
                  <h4>C. Prompt Status Updates</h4>
                  <p>
                    Owners and agents must immediately update property availability (e.g., mark listings as Under Contract, Leased, or Sold) 
                    within 24 hours of executing a transaction.
                  </p>
                </div>
                <div className="rf-legal-subcard">
                  <h4>D. Zero Tolerance for Fraud</h4>
                  <p>
                    Phishing, bait-and-switch pricing, and phantom listing schemes will trigger immediate account termination 
                    and escalation to applicable municipal real estate licensing boards.
                  </p>
                </div>
              </div>
            </article>

            {/* Section 3 */}
            <article id="leases-payments" className="rf-legal-article">
              <div className="rf-article-header">
                <div className="rf-icon-pill">
                  <CreditCard size={18} />
                </div>
                <h2>3. Leases, Security Deposits &amp; Online Payments</h2>
              </div>
              <p>
                Corelogic facilitates standardized lease creation, electronic signing workflows, and payment tracking:
              </p>
              <ul className="rf-legal-list">
                <li>
                  <strong>Lease Contract Binding:</strong> Digital lease agreements executed between verified owners and tenants constitute legally binding contracts governed by local jurisdictional tenancy ordinances.
                </li>
                <li>
                  <strong>Security Deposit Escrow:</strong> Any deposit collected via integrated gateways is accounted for in accordance with local rental law requirements.
                </li>
                <li>
                  <strong>Payment Records:</strong> Corelogic maintains transaction logs for rent receipts, processing fees, and utility disbursements. Users can review invoices through their unified dashboard.
                </li>
              </ul>
            </article>

            {/* Section 4 */}
            <article id="disclaimers" className="rf-legal-article">
              <div className="rf-article-header">
                <div className="rf-icon-pill">
                  <AlertTriangle size={18} />
                </div>
                <h2>4. Disclaimers &amp; Limitation of Liability</h2>
              </div>
              <p>
                Corelogic functions as an innovative digital marketplace and property operations management software. Except where expressly documented:
              </p>
              <ul className="rf-legal-list">
                <li>Corelogic is not an insurer, appraiser, or guarantor of property structural safety or physical habitability.</li>
                <li>Users are strongly advised to perform independent physical inspections and review title deeds before issuing capital payments.</li>
                <li>To the maximum extent permitted under applicable law, Corelogic shall not be liable for indirect, incidental, punitive, or consequential damages resulting from transaction disputes between independent parties.</li>
              </ul>
            </article>

            {/* Section 5 */}
            <article id="termination" className="rf-legal-article">
              <div className="rf-article-header">
                <div className="rf-icon-pill">
                  <Scale size={18} />
                </div>
                <h2>5. Account Suspension &amp; Termination</h2>
              </div>
              <p>
                We reserve the right to suspend or permanently terminate access to any account found violating platform terms, engaging in fraudulent communications, or displaying repeated compliance failures, without prior notice.
              </p>
            </article>

            {/* Section 6 */}
            <article id="governing-law" className="rf-legal-article rf-contact-legal-card">
              <h3>Questions Regarding Legal Terms?</h3>
              <p>
                Our compliance counsel is available for clarification regarding platform policies, partner covenants, or lease templates.
              </p>
              <div className="rf-contact-legal-actions">
                <a href="mailto:legal@corelogic.com" className="rf-btn-terracotta">
                  Contact Legal Counsel
                </a>
                {onNavigateLegal && (
                  <button 
                    onClick={() => onNavigateLegal('partner')} 
                    className="rf-btn-secondary"
                  >
                    View Partner Agreement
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
