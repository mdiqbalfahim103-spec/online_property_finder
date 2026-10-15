import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Share2,
  Check,
  ChevronRight,
  Sparkles,
  BookOpen,
  ArrowRight,
  Quote,
  Tag
} from 'lucide-react';
import { api } from '../api/client';

const FALLBACK_BLOGS = [
  {
    id: 1,
    title: 'The Urban Renaissance: How 2026 Architectural Shifts Are Reshaping Luxury Living',
    excerpt: 'Explore how sustainable biomaterials, smart climate control grids, and integrated community wellness zones are setting the new benchmark for modern metropolitan luxury residences.',
    content: `Urban architecture has entered a profound evolutionary phase. No longer defined solely by monolithic steel and reflective curtain glass, luxury residential development is actively recalibrating around biophilic harmony, energetic autonomy, and human-first spatial ergonomics.

### The Rise of Engineered Biomaterials

Across prime metropolitan corridors, leading architects are swapping carbon-intensive structural concrete for cross-laminated timber (CLT), volcanic basalt rebar, and carbon-negative hemp-lime envelopes. These advanced materials provide exceptional seismic ductility while offering passive thermal dampening that drastically lowers building HVAC load.

> "True modern luxury in 2026 is measured not merely by ceiling height or marble finishes, but by the pristine purity of indoor air, acoustic stillness, and the seamless integration of natural greenery into daily urban routine."

### Autonomous Micro-Grids and Kinetic Shading

New high-rise residences incorporate kinetic photovoltaic louvers that track the sun's trajectory throughout the day. These automated architectural skins reduce incident solar gain by up to 68% during peak solar midday, whilst generating localized power stored directly in decentralized solid-state building batteries.

### Key Takeaways for Discerning Buyers & Investors:
- **Resilience Valuation:** Properties engineered with passive heating and localized solar capture trade at a 14-18% premium over non-efficient units.
- **Biophilic Well-being:** Integrated vertical gardens and circadian-aligned smart illumination have emerged as non-negotiable buyer requirements.
- **Long-term Value Preservation:** Green-certified architectural estates consistently outperform broader regional price indices during monetary tightening cycles.`,
    category: 'Market Trends',
    date: 'October 8, 2026',
    read_time: '6 min read',
    author: 'Alexander Wright',
    author_role: 'Chief Executive Officer & Founder',
    author_bio: 'Former senior real estate director with 16+ years pioneering urban living developments in New York and London.',
    author_image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    tags: ['Architecture', 'Urban Living', 'Sustainability']
  },
  {
    id: 2,
    title: 'Maximizing Rental Yields in Emerging Metropolitan Corridors',
    excerpt: 'Comprehensive quantitative analysis on rental yield dynamics, tenant retention factors, and high-growth transit-oriented developments.',
    content: `Navigating secondary and tertiary submarkets requires balancing yield capitalization against tenant liquidity. As central business districts saturate, outer transit-oriented rings are capturing exponential demand from hybrid professionals seeking expansive living spaces without forfeiting rapid arterial transit access.

### Identifying High-Velocity Arteries

The strongest yield performances in 2026 emerge along multi-modal commuter lines where municipal transit improvements have reduced travel times to core business hubs under 35 minutes. These corridors display up to 8.4% net capitalization rates compared to 3.8% in legacy downtown cores.

### Tenant Retention Dynamics

Frequent turnover remains the primary destroyer of aggregate portfolio yield. By equipping residential units with turnkey acoustic isolation, ultrafast fiber optic junctions, and energy-efficient appliances, landlords achieve lease renewal probabilities above 82%.

### Strategic Investor Takeaways:
- **Focus on Mobility Corridors:** Prioritize developments situated within a 7-minute walk of regional high-speed transit.
- **Smart Lease Structuring:** Pair multi-year digital lease locks with tiered inflation caps to minimize vacancy voids.
- **Proactive Maintenance:** Timely service responses safeguard asset conditions and ensure high tenant goodwill.`,
    category: 'Smart Investing',
    date: 'October 4, 2026',
    read_time: '5 min read',
    author: 'Marcus Sterling',
    author_role: 'Head of Architecture & Design',
    author_bio: 'Award-winning architectural designer championing biophilic spaces, luxury minimalism, and energy-neutral residences.',
    author_image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=700&q=80',
    tags: ['Investing', 'ROI', 'Leasing']
  },
  {
    id: 3,
    title: 'Biophilic Interior Design: Bringing Nature Into High-Rise Condos',
    excerpt: 'How living walls, natural sunlight channeling, and organic stone textures transform high-density city living into serene private sanctuaries.',
    content: `Urban density often isolates occupants from sensory contact with the natural world. Biophilic architectural philosophy counters this psychological strain by weaving living flora, organic tactility, and sunlight geometry into high-rise condo footprints.

### The Living Wall Revolution

Contemporary vertical green walls utilize recirculating hydroponic misting systems integrated into the residence plumbing framework. Plant selections like Nephrolepis exaltata actively scrub volatile organic compounds (VOCs) while stabilizing interior humidity.

### Natural Light Channelling

Strategically angled clerestory mirrors and full-height low-iron acoustic glazing maximize natural daylight penetration into central living chambers, syncing occupant circadian rhythms without thermal glare.

### Architectural Takeaways:
- **Material Authenticity:** Unpolished travertine, fluted oak, and tactile linen create calming acoustic insulation.
- **Microclimate Harmony:** Indoor cascading foliage elevates air quality and reduces psychological fatigue.
- **Smart Lighting Integration:** Pair natural daylight pathways with 2700K warm twilight lighting for soothing evenings.`,
    category: 'Architecture & Design',
    date: 'September 28, 2026',
    read_time: '4 min read',
    author: 'Elena Rostova',
    author_role: 'Chief Operations & Leasing Officer',
    author_bio: 'Oversees asset governance and our digital tenant-experience platform with deep legal and leasing expertise.',
    author_image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80',
    tags: ['Interior', 'Biophilic', 'Wellness']
  },
  {
    id: 4,
    title: 'Digital Leases & Escrow Protection: The Future of Tenant Security',
    excerpt: 'Understanding smart contract verification, instantaneous deposit safeguards, and friction-free renewal protocols.',
    content: `Traditional leasing remains fraught with paperwork friction, insecure security deposit management, and disputes over move-out conditions. Next-generation property platforms are transforming tenancy via automated digital leases and cryptographic escrow protection.

### Trustless Security Deposit Escrow

Instead of commingling security deposits in unregulated personal bank accounts, modern platforms lock tenancy collateral in neutral, regulated digital escrow. Funds are automatically reimbursed upon mutual digital inspection sign-off, eliminating months of arbitrary deduction disputes.

### Instantaneous Identity & Document Verification

Prospective tenants no longer submit paper bank statements or pay stubs. Direct banking integration and verified identity protocols ensure sub-minute approvals without exposing sensitive financial credentials.

### Key Benefits:
- **Dispute-Free Move-Outs:** Cryptographically timestamped move-in inspection photos protect both tenants and landlords.
- **Instant Lease Renewals:** One-tap renewals streamline continuous occupancy without repetitive paperwork.
- **Transparent Ledger:** Complete payment auditing ensures effortless financial reconciliation.`,
    category: 'Tenant Guide',
    date: 'September 22, 2026',
    read_time: '7 min read',
    author: 'David Chen',
    author_role: 'VP of Technology & Product',
    author_bio: 'Pioneered AI-driven valuation systems and frictionless lease contracts for over 150,000 real estate transactions.',
    author_image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=700&q=80',
    tags: ['Legal', 'Security', 'Fintech']
  },
  {
    id: 5,
    title: 'The Rise of Acoustic Isolation in Luxury Home Workspaces',
    excerpt: 'As hybrid work solidifies, ultra-quiet studio chambers and acoustic glass walls are dominating high-end architectural demands.',
    content: `The executive home office is no longer a converted spare bedroom. In 2026 luxury homes, acoustic isolation chambers with STC ratings exceeding 60 are considered essential infrastructure for global business leaders and creative visionaries.

### Multi-Layer Acoustic Wall Assemblies

Constructed using double-stud walls decoupled with resilient acoustic clips, mineral wool insulation, and damped drywall layers, these workspaces eliminate exterior street noise and household commotion.

### Precision Audio Integration

Integrated ceiling micro-perforated wood diffusers and hidden bass traps deliver broadcast-grade acoustics for international video conferences, board meetings, and private recording sessions.`,
    category: 'Home Renovation',
    date: 'September 15, 2026',
    read_time: '5 min read',
    author: 'Marcus Sterling',
    author_role: 'Head of Architecture & Design',
    author_bio: 'Award-winning architectural designer championing biophilic spaces, luxury minimalism, and energy-neutral residences.',
    author_image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=700&q=80',
    tags: ['Home Office', 'Acoustics', 'Design']
  },
  {
    id: 6,
    title: 'Navigating Interest Rate Fluctuations When Buying Your First Estate',
    excerpt: 'Practical strategies for securing competitive mortgages, timing asset acquisition, and structuring rate buy-downs with developers.',
    content: `Macroeconomic monetary shifts present both headwinds and strategic buying windows for high-net-worth acquisitions. Understanding how rate changes compress developer pricing power enables savvy buyers to negotiate advantageous entry terms.

### Developer Buydowns vs Cash Discounts

In volatile interest environments, negotiating permanent interest rate buydowns often yields superior 10-year cash-flow advantages compared to a lump-sum purchase discount of equivalent nominal dollar value.

### Fixed-Term Refinance Clauses

Incorporate flexible refinancing windows and early repayment terms to secure low-rate refinancing as broader central bank cycles soften.`,
    category: 'Smart Investing',
    date: 'September 10, 2026',
    read_time: '8 min read',
    author: 'Alexander Wright',
    author_role: 'Chief Executive Officer & Founder',
    author_bio: 'Former senior real estate director with 16+ years pioneering urban living developments in New York and London.',
    author_image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=700&q=80',
    tags: ['Mortgage', 'Finance', 'Strategy']
  },
  {
    id: 7,
    title: 'Sustainable HVAC & Passive Cooling: Cutting Building Carbon Footprints',
    excerpt: 'How modern architects utilize geothermal heat pumps and automated solar louvers to slash building energy usage by over 45%.',
    content: `Cooling high-end residences in warming climates without incurring massive electrical overhead is one of modern building science's triumphant achievements. Geothermal loops combined with passive solar shading transform residential energy profiles.

### Ground-Source Heat Exchange

By exchanging thermal energy with sub-surface earth maintained at a constant 12-14°C year-round, geothermal systems deliver seasonal COP ratings above 4.5, outperforming conventional rooftop condenser units by more than 300% in efficiency.`,
    category: 'Architecture & Design',
    date: 'September 02, 2026',
    read_time: '6 min read',
    author: 'Elena Rostova',
    author_role: 'Chief Operations & Leasing Officer',
    author_bio: 'Oversees asset governance and our digital tenant-experience platform with deep legal and leasing expertise.',
    author_image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=700&q=80',
    tags: ['Green Living', 'HVAC', 'Efficiency']
  }
];

export default function BlogDetailPage({
  blogId,
  onBack,
  onSelectBlog,
  onSelectTab
}) {
  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    let isMounted = true;
    setLoading(true);

    const targetId = Number(blogId) || 1;

    api.getBlog(targetId)
      .then((data) => {
        if (!isMounted) return;
        setBlog(data);
      })
      .catch(() => {
        if (!isMounted) return;
        const found = FALLBACK_BLOGS.find((b) => b.id === targetId) || FALLBACK_BLOGS[0];
        setBlog(found);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    // Also fetch all blogs for related articles
    api.getBlogs()
      .then((all) => {
        if (!isMounted) return;
        const filtered = (all || FALLBACK_BLOGS).filter((b) => b.id !== targetId).slice(0, 3);
        setRelatedBlogs(filtered);
      })
      .catch(() => {
        if (!isMounted) return;
        const filtered = FALLBACK_BLOGS.filter((b) => b.id !== targetId).slice(0, 3);
        setRelatedBlogs(filtered);
      });

    return () => {
      isMounted = false;
    };
  }, [blogId]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  if (loading && !blog) {
    return (
      <div className="rf-hero-container" style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
        <div className="rf-detail-spinner" />
        <p style={{ marginTop: '1.25rem', color: '#71717A', fontSize: '1.05rem', fontWeight: 500 }}>
          Loading blog article...
        </p>
      </div>
    );
  }

  const currentBlog = blog || FALLBACK_BLOGS[0];
  const readTimeStr = currentBlog.read_time || currentBlog.readTime || '5 min read';

  // Render article body text with structured markdown-like headings, quotes, and takeaways
  const renderStructuredContent = (contentStr) => {
    if (!contentStr) return null;
    const paragraphs = contentStr.split('\n\n');

    return paragraphs.map((para, idx) => {
      const trimmed = para.trim();

      // Heading 3
      if (trimmed.startsWith('### ')) {
        return (
          <h3 key={idx} className="rf-blog-body-h3">
            {trimmed.replace('### ', '')}
          </h3>
        );
      }

      // Blockquote
      if (trimmed.startsWith('> ')) {
        const quoteText = trimmed.replace(/^>\s*"?/, '').replace(/"?\s*$/, '');
        return (
          <blockquote key={idx} className="rf-blog-blockquote">
            <Quote size={28} className="rf-blog-quote-icon" />
            <p className="rf-blog-quote-text">{quoteText}</p>
          </blockquote>
        );
      }

      // Bullet lists
      if (trimmed.startsWith('- ') || trimmed.includes('\n- ')) {
        const lines = trimmed.split('\n').filter((l) => l.trim().startsWith('- '));
        return (
          <div key={idx} className="rf-blog-takeaways-box">
            <h4 className="rf-blog-takeaways-title">
              <Sparkles size={16} className="text-terracotta" />
              <span>Key Article Highlights</span>
            </h4>
            <ul className="rf-blog-bullet-list">
              {lines.map((l, lIdx) => {
                const bulletContent = l.replace(/^- \*\*(.*?)\*\*:\s*/, '');
                const bulletLabel = l.match(/^- \*\*(.*?)\*\*:/)?.[1];
                return (
                  <li key={lIdx} className="rf-blog-bullet-item">
                    {bulletLabel && <strong>{bulletLabel}: </strong>}
                    <span>{bulletContent || l.replace(/^- /, '')}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      }

      // Regular paragraph
      return (
        <p key={idx} className="rf-blog-body-p">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <div className="rf-hero-container rf-blog-detail-container">
      {/* Editorial Top Navigation & Action Pills */}
      <div className="rf-detail-top-nav-row" style={{ marginBottom: '1.5rem' }}>
        <button className="rf-nav-pill" onClick={onBack} aria-label="Go back to blogs">
          <ArrowLeft size={14} />
          <span>Back to Articles</span>
        </button>

        <div className="rf-detail-action-pills">
          <button className="rf-nav-pill" onClick={handleShare}>
            {copiedLink ? <Check size={14} color="#10B981" /> : <Share2 size={14} />}
            <span>{copiedLink ? 'Link Copied!' : 'Share Article'}</span>
          </button>
        </div>
      </div>

      {/* Editorial Breadcrumbs */}
      <nav className="rf-blog-breadcrumbs" aria-label="Breadcrumb">
        <span
          className="rf-crumb-link"
          onClick={() => {
            if (onSelectTab) onSelectTab('blogs');
            else if (onBack) onBack();
          }}
        >
          Blogs
        </span>
        <ChevronRight size={13} className="rf-crumb-sep" />
        <span className="rf-crumb-category">{currentBlog.category}</span>
        <ChevronRight size={13} className="rf-crumb-sep" />
        <span className="rf-crumb-current">{currentBlog.title}</span>
      </nav>

      {/* Editorial Row (Exact match to Home page editorial title & lead summary) */}
      <div className="rf-hero-editorial-row" style={{ marginTop: '0.8rem', marginBottom: '2.5rem' }}>
        <div className="rf-hero-title-col" style={{ flex: '1 1 65%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <span className="rf-badge-type">{currentBlog.category}</span>
            <span className="rf-meta-item" style={{ fontSize: '0.85rem', color: '#71717A' }}>
              <Calendar size={13} /> {currentBlog.date}
            </span>
          </div>
          <h1 className="rf-hero-main-title" style={{ fontSize: 'clamp(2rem, 3.8vw, 3.2rem)', lineHeight: 1.15 }}>
            {currentBlog.title}
          </h1>
        </div>

        <div className="rf-hero-subtitle-col" style={{ flex: '1 1 35%' }}>
          <p className="rf-hero-lead-text">
            {currentBlog.excerpt}
          </p>
          <div className="rf-blog-author-mini">
            <img
              src={currentBlog.author_image || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
              alt={currentBlog.author}
              className="rf-author-mini-img"
            />
            <div>
              <span className="rf-author-mini-name">{currentBlog.author}</span>
              <span className="rf-author-mini-role">{currentBlog.author_role || 'Corelogic Contributor'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Visual Card with 28px Radius & Floating Pill Bar */}
      <div className="rf-hero-visual-card" style={{ height: '520px', marginBottom: '5.5rem' }}>
        <div className="rf-hero-image-wrap">
          <img
            src={currentBlog.image || currentBlog.image_url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80'}
            alt={currentBlog.title}
            className="rf-hero-image"
          />
        </div>

        {/* Floating Pill Bar with Author, Read Time, Category, and Share link */}
        <div className="rf-search-pill-wrapper">
          <div className="rf-search-pill-form" style={{ padding: '0.85rem 1.75rem', justifyContent: 'space-between' }}>
            {/* Author */}
            <div className="rf-pill-group">
              <label className="rf-pill-label">Author</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                {currentBlog.author}
              </div>
            </div>

            <div className="rf-pill-divider"></div>

            {/* Read Time */}
            <div className="rf-pill-group">
              <label className="rf-pill-label">Reading Time</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Clock size={14} className="text-terracotta" />
                <span>{readTimeStr}</span>
              </div>
            </div>

            <div className="rf-pill-divider"></div>

            {/* Category */}
            <div className="rf-pill-group">
              <label className="rf-pill-label">Category</label>
              <div className="rf-pill-control" style={{ fontWeight: 600, color: '#18181B' }}>
                {currentBlog.category}
              </div>
            </div>

            <div className="rf-pill-divider"></div>

            {/* Share Link Button */}
            <button
              type="button"
              className="rf-btn-registration"
              onClick={handleShare}
              style={{ padding: '0.6rem 1.4rem', cursor: 'pointer' }}
            >
              <Share2 size={14} />
              <span>{copiedLink ? 'Copied' : 'Share'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Article Content & Sidebar Grid */}
      <div className="rf-blog-detail-content-layout">
        {/* Rich Article Body */}
        <article className="rf-blog-article-body">
          {renderStructuredContent(currentBlog.content)}

          {/* Tags */}
          {Array.isArray(currentBlog.tags) && currentBlog.tags.length > 0 && (
            <div className="rf-blog-tags-footer">
              <div className="rf-blog-tags-label">
                <Tag size={15} />
                <span>Related Topics:</span>
              </div>
              <div className="rf-article-tags-wrap">
                {currentBlog.tags.map((t) => (
                  <span key={t} className="rf-tag-pill">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Author Profile Box */}
          <div className="rf-blog-author-box">
            <div className="rf-author-box-img-wrap">
              <img
                src={currentBlog.author_image || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80'}
                alt={currentBlog.author}
                className="rf-author-box-img"
              />
            </div>
            <div className="rf-author-box-content">
              <span className="rf-author-box-eyebrow">Written by</span>
              <h3 className="rf-author-box-name">{currentBlog.author}</h3>
              <p className="rf-author-box-role">{currentBlog.author_role || 'Corelogic Contributor & Real Estate Strategist'}</p>
              <p className="rf-author-box-bio">
                {currentBlog.author_bio || 'Experienced real estate director with deep expertise pioneering urban living, modern architecture, and forward-looking property investments.'}
              </p>
            </div>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="rf-blog-detail-sidebar">
          {/* Quick Summary Card */}
          <div className="rf-sidebar-card">
            <h3 className="rf-sidebar-card-title">Article Summary</h3>
            <p className="rf-sidebar-card-text">
              {currentBlog.excerpt}
            </p>
            <div className="rf-sidebar-stat-row">
              <span className="rf-sidebar-stat-label">Published</span>
              <span className="rf-sidebar-stat-value">{currentBlog.date}</span>
            </div>
            <div className="rf-sidebar-stat-row">
              <span className="rf-sidebar-stat-label">Topic</span>
              <span className="rf-sidebar-stat-value">{currentBlog.category}</span>
            </div>
            <div className="rf-sidebar-stat-row">
              <span className="rf-sidebar-stat-label">Estimated Read</span>
              <span className="rf-sidebar-stat-value">{readTimeStr}</span>
            </div>
          </div>

          {/* Newsletter Box in Sidebar */}
          <div className="rf-sidebar-card terracotta-accent">
            <Sparkles size={24} style={{ color: '#D95A32', marginBottom: '0.75rem' }} />
            <h3 className="rf-sidebar-card-title">Stay Informed</h3>
            <p className="rf-sidebar-card-text">
              Subscribe to get curated market intelligence and investment analyses delivered bi-weekly.
            </p>
            <button
              className="rf-btn-terracotta"
              style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
              onClick={() => alert('Subscribed to Corelogic Market Intelligence!')}
            >
              Join 60,000+ Readers
            </button>
          </div>
        </aside>
      </div>

      {/* Related Articles Cards at Bottom */}
      {relatedBlogs.length > 0 && (
        <section className="rf-related-articles-section">
          <div className="rf-articles-grid-header">
            <div>
              <div className="rf-pill-tag" style={{ marginBottom: '0.5rem' }}>
                <BookOpen size={13} className="rf-tag-sparkle" />
                <span>Editorial Recommendations</span>
              </div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#18181B' }}>
                Related Articles & Perspectives
              </h2>
            </div>
            <button
              className="rf-nav-pill"
              onClick={() => {
                if (onSelectTab) onSelectTab('blogs');
                else if (onBack) onBack();
              }}
            >
              <span>View All Articles</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="rf-articles-cards-grid">
            {relatedBlogs.map((art) => (
              <article
                key={art.id}
                className="rf-article-card"
                onClick={() => {
                  if (onSelectBlog) onSelectBlog(art.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                style={{ cursor: 'pointer' }}
              >
                <div className="rf-card-image-wrap">
                  <img src={art.image} alt={art.title} className="rf-card-img" />
                  <span className="rf-card-category-badge">{art.category}</span>
                </div>
                <div className="rf-article-card-body">
                  <div className="rf-article-meta-row small">
                    <span className="rf-meta-item">
                      <Calendar size={12} /> {art.date}
                    </span>
                    <span className="rf-meta-dot">•</span>
                    <span className="rf-meta-item">
                      <Clock size={12} /> {art.read_time || art.readTime || '5 min read'}
                    </span>
                  </div>

                  <h3 className="rf-article-title">{art.title}</h3>
                  <p className="rf-article-summary">{art.excerpt}</p>

                  <div className="rf-card-footer-row">
                    <span className="rf-card-author">{art.author}</span>
                    <button
                      className="rf-card-read-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onSelectBlog) onSelectBlog(art.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      aria-label={`Read article: ${art.title}`}
                    >
                      <span>Read Article</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
