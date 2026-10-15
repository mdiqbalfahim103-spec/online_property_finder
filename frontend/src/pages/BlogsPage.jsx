import React, { useState, useEffect } from 'react';
import { BookOpen, Calendar, Clock, ArrowRight, User, Sparkles, Search, ChevronRight } from 'lucide-react';
import { api } from '../api/client';

const INITIAL_ARTICLES = [
  {
    id: 1,
    title: 'The Urban Renaissance: How 2026 Architectural Shifts Are Reshaping Luxury Living',
    excerpt: 'Explore how sustainable biomaterials, smart climate control grids, and integrated community wellness zones are setting the new benchmark for modern metropolitan luxury residences.',
    category: 'Market Trends',
    date: 'October 8, 2026',
    read_time: '6 min read',
    author: 'Alexander Wright',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    tags: ['Architecture', 'Urban Living', 'Sustainability']
  },
  {
    id: 2,
    title: 'Maximizing Rental Yields in Emerging Metropolitan Corridors',
    excerpt: 'Comprehensive quantitative analysis on rental yield dynamics, tenant retention factors, and high-growth transit-oriented developments.',
    category: 'Smart Investing',
    date: 'October 4, 2026',
    read_time: '5 min read',
    author: 'Marcus Sterling',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=700&q=80',
    tags: ['Investing', 'ROI', 'Leasing']
  },
  {
    id: 3,
    title: 'Biophilic Interior Design: Bringing Nature Into High-Rise Condos',
    excerpt: 'How living walls, natural sunlight channeling, and organic stone textures transform high-density city living into serene private sanctuaries.',
    category: 'Architecture & Design',
    date: 'September 28, 2026',
    read_time: '4 min read',
    author: 'Elena Rostova',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80',
    tags: ['Interior', 'Biophilic', 'Wellness']
  },
  {
    id: 4,
    title: 'Digital Leases & Escrow Protection: The Future of Tenant Security',
    excerpt: 'Understanding smart contract verification, instantaneous deposit safeguards, and friction-free renewal protocols.',
    category: 'Tenant Guide',
    date: 'September 22, 2026',
    read_time: '7 min read',
    author: 'David Chen',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=700&q=80',
    tags: ['Legal', 'Security', 'Fintech']
  },
  {
    id: 5,
    title: 'The Rise of Acoustic Isolation in Luxury Home Workspaces',
    excerpt: 'As hybrid work solidifies, ultra-quiet studio chambers and acoustic glass walls are dominating high-end architectural demands.',
    category: 'Home Renovation',
    date: 'September 15, 2026',
    read_time: '5 min read',
    author: 'Marcus Sterling',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=700&q=80',
    tags: ['Home Office', 'Acoustics', 'Design']
  },
  {
    id: 6,
    title: 'Navigating Interest Rate Fluctuations When Buying Your First Estate',
    excerpt: 'Practical strategies for securing competitive mortgages, timing asset acquisition, and structuring rate buy-downs with developers.',
    category: 'Smart Investing',
    date: 'September 10, 2026',
    read_time: '8 min read',
    author: 'Alexander Wright',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=700&q=80',
    tags: ['Mortgage', 'Finance', 'Strategy']
  },
  {
    id: 7,
    title: 'Sustainable HVAC & Passive Cooling: Cutting Building Carbon Footprints',
    excerpt: 'How modern architects utilize geothermal heat pumps and automated solar louvers to slash building energy usage by over 45%.',
    category: 'Architecture & Design',
    date: 'September 02, 2026',
    read_time: '6 min read',
    author: 'Elena Rostova',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=700&q=80',
    tags: ['Green Living', 'HVAC', 'Efficiency']
  }
];

export default function BlogsPage({ onSelectTab, onSelectBlog }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [articles, setArticles] = useState(INITIAL_ARTICLES);
  const [loading, setLoading] = useState(false);

  const categories = ['All', 'Market Trends', 'Architecture & Design', 'Smart Investing', 'Tenant Guide', 'Home Renovation'];

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    api.getBlogs({ category: selectedCategory, search: searchQuery })
      .then((data) => {
        if (!isMounted) return;
        if (Array.isArray(data) && data.length > 0) {
          setArticles(data);
        } else if (Array.isArray(data) && data.length === 0) {
          setArticles([]);
        }
      })
      .catch((err) => {
        console.warn('Falling back to local blog articles:', err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedCategory, searchQuery]);

  const featuredArticle = articles.find((a) => a.id === 1) || articles[0] || INITIAL_ARTICLES[0];
  const gridArticles = articles.filter((a) => a.id !== featuredArticle?.id);

  const handleCardClick = (id) => {
    if (onSelectBlog) {
      onSelectBlog(id);
    } else if (onSelectTab) {
      onSelectTab('blog-detail');
    }
  };

  return (
    <div className="rf-hero-container">
      {/* Editorial Row (Exact match to Home Page) */}
      <div className="rf-hero-editorial-row" style={{ marginTop: '0.5rem', marginBottom: '2.5rem' }}>
        <div className="rf-hero-title-col">
          <h1 className="rf-hero-main-title">
            Real estate insights and market trends.
          </h1>
        </div>
        <div className="rf-hero-subtitle-col">
          <p className="rf-hero-lead-text">
            Authoritative perspectives on architectural innovation, market forecasts, and fine living curated by our research team.
          </p>
          <a href="#featured" className="rf-hero-discover-link">
            Explore featured articles <span className="rf-arrow-indicator">→</span>
          </a>
        </div>
      </div>

      {/* Hero Visual Card with 28px Radius & Floating Category Search Pill Bar */}
      <div className="rf-hero-visual-card" style={{ height: '520px', marginBottom: '5.5rem' }}>
        <div className="rf-hero-image-wrap">
          <img
            src={featuredArticle.image}
            alt={featuredArticle.title}
            className="rf-hero-image"
          />
        </div>

        {/* Floating Horizontal Search & Category Pill Bar */}
        <div className="rf-search-pill-wrapper">
          <div className="rf-search-pill-form" style={{ padding: '0.65rem 1.25rem', gap: '0.75rem' }}>
            <div className="rf-pill-group" style={{ flex: '1 1 auto' }}>
              <label className="rf-pill-label">Search Articles</label>
              <div className="rf-pill-control" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Search size={16} style={{ color: '#71717A' }} />
                <input
                  type="text"
                  placeholder="Keywords, trends, topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '0.9rem', color: '#18181B' }}
                />
              </div>
            </div>

            <div className="rf-pill-divider"></div>

            <div className="rf-pill-group">
              <label className="rf-pill-label">Category</label>
              <div className="rf-pill-control">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="rf-pill-select"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="button"
              className="rf-btn-registration"
              style={{ padding: '0.6rem 1.4rem' }}
              onClick={() => {
                if (featuredArticle) handleCardClick(featuredArticle.id);
              }}
            >
              <span>Explore</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Featured Article */}
      {featuredArticle && (
        <section id="featured" className="rf-featured-article-section">
          <div
            className="rf-featured-card"
            onClick={() => handleCardClick(featuredArticle.id)}
            style={{ cursor: 'pointer' }}
          >
            <div className="rf-featured-img-col">
              <img src={featuredArticle.image} alt={featuredArticle.title} className="rf-featured-img" />
              <span className="rf-featured-badge">Featured Story</span>
            </div>
            <div className="rf-featured-content-col">
              <div className="rf-article-meta-row">
                <span className="rf-meta-category">{featuredArticle.category}</span>
                <span className="rf-meta-dot">•</span>
                <span className="rf-meta-item">
                  <Calendar size={13} /> {featuredArticle.date}
                </span>
                <span className="rf-meta-dot">•</span>
                <span className="rf-meta-item">
                  <Clock size={13} /> {featuredArticle.read_time || featuredArticle.readTime || '6 min read'}
                </span>
              </div>

              <h2 className="rf-featured-title">{featuredArticle.title}</h2>
              <p className="rf-featured-desc">{featuredArticle.excerpt}</p>

              {Array.isArray(featuredArticle.tags) && (
                <div className="rf-article-tags-wrap">
                  {featuredArticle.tags.map((tag) => (
                    <span key={tag} className="rf-tag-pill">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="rf-featured-author-row">
                <div className="rf-author-info">
                  <div className="rf-author-avatar">
                    <User size={15} />
                  </div>
                  <span>By {featuredArticle.author}</span>
                </div>
                <button
                  className="rf-read-more-link"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick(featuredArticle.id);
                  }}
                >
                  <span>Read Full Article</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="rf-articles-grid-section">
        <div className="rf-articles-grid-header">
          <h2>Latest Insights & Market Analyses</h2>
          <span className="rf-articles-count">Showing {articles.length} publications</span>
        </div>

        {articles.length === 0 ? (
          <div className="rf-blogs-empty">
            <BookOpen size={48} className="rf-empty-icon" />
            <h3>No articles found</h3>
            <p>Try searching for a different keyword or selecting another topic category.</p>
            <button
              className="rf-btn-terracotta"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="rf-articles-cards-grid">
            {gridArticles.map((art) => (
              <article
                key={art.id}
                className="rf-article-card"
                onClick={() => handleCardClick(art.id)}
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

                  {Array.isArray(art.tags) && (
                    <div className="rf-article-tags-wrap mini">
                      {art.tags.map((t) => (
                        <span key={t} className="rf-tag-pill mini">
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="rf-card-footer-row">
                    <span className="rf-card-author">{art.author}</span>
                    <button
                      className="rf-card-read-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCardClick(art.id);
                      }}
                      aria-label={`Read article: ${art.title}`}
                    >
                      <span>Read More</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Newsletter Signup Banner */}
      <section className="rf-newsletter-banner">
        <div className="rf-newsletter-inner">
          <div className="rf-newsletter-text">
            <h3>Subscribe to Corelogic Market Intelligence</h3>
            <p>Receive bi-weekly property intelligence, high-yield investment spotlights, and exclusive off-market listings directly in your inbox.</p>
          </div>
          <form
            className="rf-newsletter-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thank you for subscribing to Corelogic Market Intelligence!');
            }}
          >
            <input
              type="email"
              placeholder="Enter your email address..."
              required
              className="rf-newsletter-input"
            />
            <button type="submit" className="rf-btn-terracotta">
              Subscribe Free
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
