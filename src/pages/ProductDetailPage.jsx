import { useState, useRef } from 'react';
import { useRouter } from "../router/AppRouter";
import Stars from '../components/Stars';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import products from '../data/products';

const fmt = n =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export default function ProductDetailPage() {
  const { params, navigate } = useRouter();
  const [tab, setTab] = useState('features');
  const [activeThumb, setActiveThumb] = useState(0);

  // FIXED: params.id is string so convert to Number
  const product = products.find(p => p.id === Number(params.id));

  if (!product) return <NotFound />;

  const thumbs = [product.image, product.emoji2, product.emoji3];
  const specKeys = Object.keys(product.specifications);

  // for Product iamge zoom effect state 
  const imgRef = useRef(null);
  
    const handleZoom = (e) => {
      const img = imgRef.current;
      const { left, top, width, height } = img.getBoundingClientRect();

      const x = ((e.pageX - left) / width) * 100;
      const y = ((e.pageY - top) / height) * 100;

      img.style.transformOrigin = `${x}% ${y}%`;
      img.style.transform = "scale(2)";
    };

    const resetZoom = () => {
      const img = imgRef.current;
      img.style.transformOrigin = "center";
      img.style.transform = "scale(1)";
    };

  return (
    <div className="fade-in">
      <div className="prod-detail">

        {/* Breadcrumb */}
        <div className="breadcrumb">

          <span
            style={{ cursor: 'pointer', color: 'var(--blue)' }}
            onClick={() => navigate('home')}
          >
            Home
          </span>

          <span className="breadcrumb-sep">›</span>

          <span
            style={{ cursor: 'pointer', color: 'var(--blue)' }}
            onClick={() => navigate('products')}
          >
            {product.mainCategory}
          </span>

          <span className="breadcrumb-sep">›</span>

          <span
            style={{ cursor: 'pointer', color: 'var(--blue)' }}
            onClick={() => navigate('products')}
          >
            {product.subCategory}
          </span>

          <span className="breadcrumb-sep">›</span>

          <span className="breadcrumb-cur">
            {product.name}
          </span>

        </div>

        {/* Main Grid */}
        <div className="pd-grid">

          {/* Gallery */}
          <div className="pd-gallery">
            {/* <div className="pd-main-img"> */}
              {/* <span style={{ fontSize: 148 }}>{thumbs[activeThumb]}</span> */}
              <div
                className="pd-main-img"
                onMouseMove={handleZoom}
                onMouseLeave={resetZoom}
              >
                <img
                  src={thumbs[activeThumb]}
                  alt={product.name}
                  className="pd-main-image"
                  ref={imgRef}
                />
              </div>
            {/* </div> */}

            <div className="pd-thumbs">
              {thumbs.map((e, i) => (
                <div
                  key={i}
                  className={`pd-thumb ${activeThumb === i ? 'active' : ''}`}
                  onClick={() => setActiveThumb(i)}
                >
                  <img src={e} alt="thumb" />
                </div>
              ))}
            </div>

          </div>

          {/* Info */}
          <div>
            <div className="pd-brand">{product.brand} · {product.category}</div>
            <h1 className="pd-name">{product.name}</h1>

            <div className="pd-rating">
              <Stars n={4.7} />
              <span style={{ fontSize: 13, color: 'var(--muted)', marginLeft: 6 }}>
                4.7 · 1,240 reviews
              </span>
            </div>

            <div className="pd-price">{fmt(product.price)}</div>

            <p className="pd-price-note">
              Inclusive of all taxes · Free shipping · 15-day returns
            </p>

            <p className="pd-desc">{product.description}</p>

            <div className="pd-feature-pills">
              {product.features.slice(0, 2).map(f => (
                <span key={f} className="pd-pill">{f}</span>
              ))}
            </div>
             {/* <div className="pd-feature-pills">
              {Array.isArray(product.tag) &&
                product.tag.map((e, i) => (
                  <span key={i} className="pd-pill">
                    {e}
                  </span>
                  singhpranshu1423@gmail.com
                  SinghIgis@2026
SinghIgi@BPx4DqnfYS
Ignis
                ))}
            </div> */}

            {/* Buy Buttons */}
            <div className="pd-buy-row">

              <a href={product.amazonLink} target="_blank" rel="noopener noreferrer" className="buy-amazon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.3L19.6 8 12 11.7 4.4 8 12 4.3zm-8 5.3l7 3.5v6.6l-7-3.5V9.6zm9 9.6v-6.6l7-3.5v6.6l-7 3.5z" />
                </svg>
                {/* Buy Now on Amazon → */}
                Buy Now →
              </a>

              <a href={product.flipkartLink} target="_blank" rel="noopener noreferrer" className="buy-flipkart">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 4h-2l-1 2H2v2h2l3.6 7.6-1.4 2.4c-.2.3-.2.7 0 1 .2.3.5.5.9.5H19v-2H8.4c-.1 0-.2-.1-.1-.2L9 16h7.5c.7 0 1.3-.4 1.6-1l3-5.5A1 1 0 0021 8H6.2l-.9-2zM7 20a2 2 0 110 4 2 2 0 010-4zm10 0a2 2 0 110 4 2 2 0 010-4z" />
                </svg>
                {/* Buy Now on Flipkart → */}
                Buy Now on Flipkart →
              </a>

            </div>
              <i><p className='redirect-content'>
                For your convenience, the "Buy Now" button will take you to a trusted online store where you can securely purchase the product.
                </p></i>
            {/* Trust Row */}
            <div className="pd-trust-row">
              {[['🚚','Free Delivery'],['🔄','15-Day Returns'],['🛡️','BIS Certified'],['💬','24/7 Support']].map(([ic, label]) => (
                <div key={label} className="pd-trust-item">{ic} {label}</div>
              ))}
            </div>

          </div>
        </div>

        {/* Tabs */}
        <div className="pd-tabs">
          {/* {[['features','Features'],['specifications','Specifications'],['description','Full Description']].map(([id, l]) => (
            <div key={id} className={`pd-tab ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)}>
              {l}
            </div>
          ))} */}
            {[['features','Features'],['specifications','Specifications'],['fullDetails','Full Description']].map(([id, l]) => (
              <div
                key={id}
                className={`pd-tab ${tab === id ? 'active' : ''}`}
                onClick={() => setTab(id)}
              >
                {l}
              </div>
            ))}
        </div>

        {tab === 'features' && (
          <div className="pd-features-list">
            {product.features.map(f => (
              <div key={f} className="pdf-item">
                <span className="pdf-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="green">
              <path d="M9 16.2l-3.5-3.5L4 14.2l5 5 11-11-1.5-1.5z"/>
            </svg></span>
                <span className="pdf-text">{f}</span>
              </div>
            ))}
          </div>
        )}

        {tab === 'specifications' && (
          <div style={{ border: '1.5px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
            {specKeys.map((k, i) => (
              <div key={k} className="pd-spec-row" style={{ background: i % 2 === 0 ? 'var(--off-white)' : 'white' }}>
                <div className="pd-spec-key">{k}</div>
                <div className="pd-spec-val">{product.specifications[k]}</div>
              </div>
            ))}
          </div>
        )}

      {tab === 'fullDetails' && (
  <div
    style={{
      background: 'var(--blue-pale)',
      border: '1.5px solid var(--blue-pale2)',
      borderRadius: 8,
      padding: 28
    }}
  >

    <p style={{
      fontSize: 14,
      color: 'var(--slate)',
      lineHeight: 1.85,
      marginBottom: 20
    }}>
      {product.fullDetails.details}
    </p>

    <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
      {/* <li><strong>Sales Package:</strong> {product.fullDetails.Sales_Package}</li>
      <li><strong>Control:</strong> {product.fullDetails.Control}</li>
      <li><strong>Display:</strong> {product.fullDetails.Display}</li>
      <li><strong>Timer:</strong> {product.fullDetails.Timer}</li>
      <li><strong>Fast Heating:</strong> {product.fullDetails.Fast_Heating}</li>
      <li><strong>Spill Proof:</strong> {product.fullDetails.Spill_Proof}</li> */}
    </ul>

  </div>
)}

        {/* Related */}
        <div style={{ marginTop: 60 }}>
          <h2 style={{ fontFamily: "'Lora',serif", fontSize: 26, marginBottom: 24, color: 'var(--ink)' }}>
            You May Also Like
          </h2>

          <div className="product-grid">
            {products.filter(p => p.id !== product.id).slice(0, 3).map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

      </div>
      <Footer />
    </div>
  );
}

function NotFound() {
  const { navigate } = useRouter();

  return (
    <div className="fade-in">
      <div className="not-found">
        <div>
          <span className="nf-num">404</span>
          <h2 className="nf-title">Product Not Found</h2>
          <p className="nf-desc">This product doesn't exist or has been removed.</p>
          <button className="btn-red" onClick={() => navigate('products')}>
            ← Browse Products
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
}