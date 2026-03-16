import { useState } from 'react';
import { useRouter } from "../router/AppRouter";
import ProductCard from '../components/ProductCard.jsx';
import BlogCard from '../components/BlogCard.jsx';
import Footer from '../components/Footer.jsx';
import Stars from '../components/Stars.jsx';
import products from '../data/products';
import blogPosts from '../data/blogPosts';
import reviews from '../data/reviews';

const categories = [
  { name: 'All',          icon: '🍽️', count: products.length },
  { name: 'Essential',    icon: '🏠', count: products.filter(p => p.category === 'Essential').length },
  { name: 'Smart',        icon: '💡', count: products.filter(p => p.category === 'Smart').length },
  { name: 'Premium',      icon: '💎', count: products.filter(p => p.category === 'Premium').length },
  { name: 'Professional', icon: '👨‍🍳', count: products.filter(p => p.category === 'Professional').length },
];

const FEATURES = [
  { icon: '⚡', title: 'Rapid Boil Technology',  desc: 'Patented coil design delivers heat 60% faster than conventional induction cookers.' },
  { icon: '🛡️', title: '8-Layer Safety System',  desc: 'Child lock, auto shut-off, overheat protection, voltage guard — all built in.' },
  { icon: '🎯', title: 'Precision Temperature',  desc: '±1°C accuracy for everything from tempering chocolate to deep frying.' },
  { icon: '🔇', title: 'Silent Operation',        desc: 'Acoustic dampening operates at under 38dB — quieter than a library.' },
];

export default function HomePage() {
  const { navigate } = useRouter();
  const [activeCat, setActiveCat] = useState('All');

  const filtered = activeCat === 'All'
    ? products
    : products.filter(p => p.category === activeCat);

  return (
    <div className="fade-in">

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-dots" />
        <div className="hero-circle1" />
        <div className="hero-circle2" />
        <div className="hero-inner">
          <div>
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" />
              <span className="hero-eyebrow-text">Engineered for India · 2026 Collection</span>
            </div>
            <h1 className="hero-title">Smart <b>Induction Cooking</b> for Modern Kitchens</h1>
            <p className="hero-desc">
             Discover the benefits of modern induction cooking with Ignis. 
            Our advanced induction cookers deliver faster heating, precise 
            temperature control, and energy-efficient performance designed 
            for Indian kitchens.
            </p>
            <div className="hero-btns">
              <button className="btn-red"          onClick={() => navigate('products')}>Explore Collection</button>
              <button className="btn-outline-blue" onClick={() => navigate('about')}>Our Technology</button>
            </div>
            <div className="hero-chips">
              {[['⚡','Up to 2200W'],['🛡️','3-Year Warranty'],['🚚','Free Delivery'],['⭐','4.8 / 5 Rating']].map(([ic, t]) => (
                <div key={t} className="hero-chip">
                  <span className="hero-chip-icon">{ic}</span>
                  <span className="hero-chip-text">{t}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-product-card">
              <img src="../src/assets/image/ignis-home-banner.png" alt="" />
              {/* <div className="hero-product-badge">NEW 2026</div>
              <span className="hero-product-emoji">🍳</span>
              <div className="hero-product-label">⚡ Corvell 2200 — ₹4,499</div> */}
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section className="section section-bg-white">
        <div className="section-inner">
          <div className="section-head">
            {/* <span className="section-tag red">2026 Range</span> */}
            <h2 className="section-title">Our Induction Cooker Collection</h2>
            <p className="section-desc">From compact essentials to professional dual-zone hobs — engineered for every kitchen.</p>
            <div className="section-divider red" />
          </div>
          <div className="cat-grid" style={{ marginBottom: 36 }}>
            {categories.map(c => (
              <div key={c.name} className={`cat-card ${activeCat === c.name ? 'active' : ''}`} onClick={() => setActiveCat(c.name)}>
                <div className="cat-icon">{c.icon}</div>
                <div className="cat-name">{c.name}</div>
                <div className="cat-count">{c.count} model{c.count !== 1 ? 's' : ''}</div>
              </div>
            ))}
          </div>
          <div className="product-grid">
            {filtered.slice(0, activeCat === 'All' ? 6 : filtered.length).map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {activeCat === 'All' && (
            <div style={{ textAlign: 'center', marginTop: 36 }}>
              <button className="btn-red" onClick={() => navigate('products')}>
                View All Products →
              </button>
              {/* {products.length} */}
            </div>
          )}
        </div>
      </section>

      {/* ── HIGHLIGHT ── */}
      <section className="section section-bg-blue">
        <div className="section-inner">
          <div className="highlight-grid">
            <div className="highlight-visual">
              <span style={{ position: 'relative', zIndex: 1 }}>
                <img src="../src/assets/image/shop.png" alt="" />
              </span>
            </div>
            <div>
              <span className="section-tag red" style={{ marginBottom: 18, display: 'inline-block' }}>Why Ignis</span>
              <h2 className="section-title">Technology That Understands the Indian Kitchen</h2>
              <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.8 }}>
                Developed after 3 years of research with 500+ Indian families across 12 states —
                purpose-built for Indian cooking styles and cookware.
              </p>
              <div className="highlight-features">
                {FEATURES.map(f => (
                  <div key={f.title} className="hf-item">
                    <div className="hf-icon">{f.icon}</div>
                    <div>
                      <div className="hf-title">{f.title}</div>
                      <div className="hf-desc">{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="btn-blue" style={{ marginTop: 28 }} onClick={() => navigate('about')}>
                Learn More About Ignis
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── SPECS ── */}
      <div className="specs-strip">
        <div className="specs-strip-inner">
          {[['2200','W','Max Power Output'],['99','min','Precision Timer'],['38','dB','Silent Operation'],['84','%','Energy Efficiency']].map(([n, u, l]) => (
            <div key={l} className="spec-item">
              <div className="spec-num">{n}<span className="spec-unit"> {u}</span></div>
              <div className="spec-label">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── REVIEWS ── */}
      <section className="section section-bg-white">
        <div className="section-inner">
          <div className="section-head center">
            <span className="section-tag blue">Testimonials</span>
            <h2 className="section-title">What Our Customers Say</h2>
            <p className="section-desc">Over 50,000 happy Ignis customers across India share their experience.</p>
            <div className="section-divider blue" />
          </div>
          <div className="reviews-grid">
            {reviews.map(r => (
              <div key={r.id} className="review-card">
                <Stars n={r.rating} />
                <p className="review-quote">"{r.text}"</p>
                <div className="review-author">
                  <div className="review-av">{r.av}</div>
                  <div>
                    <div className="review-name">{r.name}</div>
                    <div className="review-loc">📍 {r.loc}</div>
                    <div className="review-product">{r.product}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOG PREVIEW ── */}
      <section className="section section-bg-soft">
        <div className="section-inner">
          <div className="section-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 14 }}>
            <div>
              <span className="section-tag blue">Ignis Blog</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Cooking Insights & Guides</h2>
            </div>
            {/* <button className="btn-blue" onClick={() => navigate('blog')}>View All Articles</button> */}
            <button className="btn-blue">View All Articles</button>
          </div>
          <div className="blog-grid">
            {blogPosts.slice(0, 3).map(p => <BlogCard key={p.id} post={p} />)}
          </div>
        </div>
      </section>

         {/* ── TRUST BAR ── */}
      <div className="trust-bar">
        <div className="trust-bar-inner">
          {[
            ['🏭','BIS & ISI Certified','All products tested & certified'],
            ['🌐','Pan-India Delivery','Shipping to 19,000+ pincodes'],
            ['🔧','500+ Service Centers','Nationwide support network'],
            ['♻️','5-Year Guarantee','On Schott Ceran glass surfaces'],
          ].map(([ic, l, s]) => (
            <div key={l} className="trust-item">
              <span className="trust-icon">{ic}</span>
              <div><div className="trust-label">{l}</div><div className="trust-sub">{s}</div></div>
            </div>
          ))}
        </div>
      </div>

      {/* ── NEWSLETTER ── */}
      <div className="newsletter-band">
        <div className="newsletter-inner">
          <div>
            <h2 className="nl-title">Stay Ahead of the Curve</h2>
            <p className="nl-desc">Get exclusive product launches, cooking tips, and subscriber-only offers delivered straight to your inbox.</p>
          </div>
          <div>
            <div className="nl-form">
              <input className="nl-input" type="email" placeholder="Enter your email address" />
              <button className="nl-btn">Subscribe</button>
            </div>
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,.55)', marginTop: 10 }}>
              No spam. Unsubscribe at any time. We respect your privacy.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
