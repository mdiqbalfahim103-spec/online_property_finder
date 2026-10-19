import React from 'react';
import { 
  Handshake, 
  Briefcase, 
  Award, 
  CheckCircle2, 
  TrendingUp, 
  ShieldAlert, 
  Clock, 
  ArrowLeft, 
  Users 
} from 'lucide-react';

export default function PartnerAgreementPage({ onBack, onNavigateLegal }) {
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
            <span className="rf-breadcrumb-current">Partnership &amp; Syndication</span>
          </div>
          <h1 className="rf-hero-main-title">
            Partner &amp; Agent Network Agreement.
          </h1>
        </div>
        <div className="rf-hero-subtitle-col">
          <p className="rf-hero-lead-text">
            Establishing standards of excellence, transparent commission splits, listing syndication rights, and verified seller representation across Bangladesh.
          </p>
          <div className="rf-hero-discover-link" style={{ cursor: 'default' }}>
            <Handshake size={16} style={{ color: '#D95A32', display: 'inline', marginRight: '6px' }} />
            Accredited Partner Program • BDT Currency
          </div>
        </div>
      </div>

      {/* Hero Visual Card with 28px Radius & Floating Info Pill Bar */}
      <div className="rf-hero-visual-card" style={{ height: '380px', marginBottom: '40px' }}>
        <div className="rf-hero-image-wrap">
          <img
            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1920&q=80"
            alt="Real estate partners shaking hands in modern conference room"
            className="rf-hero-image"
          />
        </div>

        {/* Floating Spec Pill Bar */}
        <div className="rf-search-pill-wrapper">
          <div className="rf-search-pill-form" style={{ padding: '0.65rem 1.25rem' }}>
            <div className="rf-pill-group">
              <label className="rf-pill-label">Commission Split</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                Up to 85% Partner Share
              </div>
            </div>

            <div className="rf-pill-divider"></div>

            <div className="rf-pill-group">
              <label className="rf-pill-label">Payout Currency</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                Bangladeshi Taka (৳ BDT)
              </div>
            </div>

            <div className="rf-pill-divider"></div>

            <div className="rf-pill-group">
              <label className="rf-pill-label">Syndication</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                Instant Multi-Portal Sync
              </div>
            </div>

            <div className="rf-pill-divider"></div>

            <div className="rf-pill-group">
              <label className="rf-pill-label">Verification</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                REHAB Certified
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
                <a href="#partner-accreditation" className="rf-toc-link">1. Partner Accreditation &amp; Licensing</a>
                <a href="#listing-exclusivity" className="rf-toc-link">2. Listing Representation &amp; Syndication</a>
                <a href="#commission-payouts" className="rf-toc-link">3. Commission Splits &amp; Payouts</a>
                <a href="#code-of-conduct" className="rf-toc-link">4. Code of Professional Conduct</a>
                <a href="#performance-metrics" className="rf-toc-link">5. Quality SLAs &amp; Response Times</a>
                <a href="#term-and-exit" className="rf-toc-link">6. Term, Inactivation &amp; Portability</a>
              </nav>

              <div className="rf-legal-help-box">
                <Users size={16} className="rf-help-icon" />
                <div>
                  <div className="rf-help-title">Partner Relations</div>
                  <div className="rf-help-email">partners@corelogic.com</div>
                </div>
              </div>
            </div>
          </aside>

          {/* Core Content */}
          <main className="rf-legal-content">
            
            {/* Section 1 */}
            <article id="partner-accreditation" className="rf-legal-article">
              <div className="rf-article-header">
                <div className="rf-icon-pill">
                  <Award size={18} />
                </div>
                <h2>1. Partner Accreditation &amp; Licensing Verification</h2>
              </div>
              <p>
                To qualify as a verified Corelogic Partner or Listing Agent, applicants must submit current government-issued 
                real estate broker licenses, active corporate registration filings, and professional liability insurance credentials (E&amp;O coverage).
              </p>
              <div className="rf-legal-grid-cards">
                <div className="rf-legal-subcard">
                  <h4>Verification Milestone</h4>
                  <p>All partners undergo digital identity verification and jurisdictional license checks prior to receiving badge verification.</p>
                </div>
                <div className="rf-legal-subcard">
                  <h4>Annual Re-certification</h4>
                  <p>Licenses and municipal good-standing status are reviewed annually to maintain platform listing syndication privileges.</p>
                </div>
              </div>
            </article>

            {/* Section 2 */}
            <article id="listing-exclusivity" className="rf-legal-article">
              <div className="rf-article-header">
                <div className="rf-icon-pill">
                  <Briefcase size={18} />
                </div>
                <h2>2. Listing Representation &amp; Syndication Rights</h2>
              </div>
              <p>
                Partners represent and warrant that they possess exclusive agency agreements or lawful listing authority 
                signed by the property owner before uploading residential or commercial units to the Corelogic registry.
              </p>
              <ul className="rf-legal-list">
                <li><strong>Non-Circumvention:</strong> Partners pledge not to execute offline shadow contracts aimed at circumventing client lead tracking initiated through the Corelogic platform.</li>
                <li><strong>Syndication Accuracy:</strong> Partners must ensure that descriptions, 3D tours, and pricing comply with fair housing laws and Corelogic editorial guidelines.</li>
                <li><strong>Duplicate Prevention:</strong> If multiple agents claim the same property, precedence is awarded to the verified exclusive listing contract on file.</li>
              </ul>
            </article>

            {/* Section 3 */}
            <article id="commission-payouts" className="rf-legal-article">
              <div className="rf-article-header">
                <div className="rf-icon-pill">
                  <TrendingUp size={18} />
                </div>
                <h2>3. Commission Structures &amp; Automated Payouts</h2>
              </div>
              <p>
                Corelogic delivers transparent, streamlined settlement pipelines for partner brokerage commissions:
              </p>
              <div className="rf-security-highlights">
                <div className="rf-security-row">
                  <div className="rf-check-dot" />
                  <div>
                    <strong>Clear Commission Splits:</strong> Agreed platform referral percentages or monthly subscription tiers are locked upon onboarding with zero concealed surcharges.
                  </div>
                </div>
                <div className="rf-security-row">
                  <div className="rf-check-dot" />
                  <div>
                    <strong>Escrow Release Protocol:</strong> Tenant deposits and agency broker fees are disbursed directly to partner accounts within 48 business hours of lease countersignature and move-in clearance.
                  </div>
                </div>
                <div className="rf-security-row">
                  <div className="rf-check-dot" />
                  <div>
                    <strong>Automated Tax Documentation:</strong> Year-end transaction ledgers and 1099/relevant tax records are prepared automatically via the Partner Financial Portal.
                  </div>
                </div>
              </div>
            </article>

            {/* Section 4 */}
            <article id="code-of-conduct" className="rf-legal-article">
              <div className="rf-article-header">
                <div className="rf-icon-pill">
                  <CheckCircle2 size={18} />
                </div>
                <h2>4. Code of Professional Conduct &amp; Fair Housing</h2>
              </div>
              <p>
                All Corelogic partners are held to the highest standard of fiduciary duty and professional integrity. 
                Partners must strictly observe the following principles:
              </p>
              <ul className="rf-legal-list">
                <li><strong>Strict Non-Discrimination:</strong> Complete compliance with the Fair Housing Act and equivalent regional civil rights legislation. No discrimination on race, color, religion, sex, handicap, familial status, or national origin.</li>
                <li><strong>Timely Disclosures:</strong> Known structural defects, environmental hazards, or pending HOA assessments must be proactively disclosed in the listing data package.</li>
                <li><strong>Transparent Negotiations:</strong> All received tenancy applications and purchase offers must be presented impartially to the owner.</li>
              </ul>
            </article>

            {/* Section 5 */}
            <article id="performance-metrics" className="rf-legal-article">
              <div className="rf-article-header">
                <div className="rf-icon-pill">
                  <Clock size={18} />
                </div>
                <h2>5. Quality SLAs &amp; Inbound Inquiry Response Times</h2>
              </div>
              <p>
                To provide a modern, high-touch experience for property seekers and tenants, partners commit to the following operational standards:
              </p>
              <ul className="rf-legal-list">
                <li>Respond to verified viewing requests and tenant inquiries within <strong>4 hours</strong> during standard business hours.</li>
                <li>Acknowledge submitted maintenance work orders within <strong>24 hours</strong> and dispatch vetted contractors promptly for emergency items.</li>
                <li>Maintain a platform client satisfaction score above <strong>4.2 out of 5.0 stars</strong>.</li>
              </ul>
            </article>

            {/* Section 6 */}
            <article id="term-and-exit" className="rf-legal-article rf-contact-legal-card">
              <div className="rf-article-header" style={{ marginBottom: '0.75rem' }}>
                <div className="rf-icon-pill">
                  <ShieldAlert size={18} />
                </div>
                <h2>6. Partner Support &amp; Onboarding Team</h2>
              </div>
              <p>
                Interested in upgrading your partnership tier, onboarding a brokerage team, or reviewing multi-unit syndication feeds?
              </p>
              <div className="rf-contact-legal-actions">
                <a href="mailto:partners@corelogic.com" className="rf-btn-terracotta">
                  Contact Partner Relations
                </a>
                {onNavigateLegal && (
                  <button 
                    onClick={() => onNavigateLegal('privacy')} 
                    className="rf-btn-secondary"
                  >
                    View Privacy Policy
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
