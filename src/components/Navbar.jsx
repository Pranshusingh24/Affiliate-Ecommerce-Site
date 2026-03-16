import { useState } from 'react';
import { useRouter } from '../router/AppRouter';

const LINKS = [
  ['home', 'Home'],
  ['products', 'Products'],
  ['about', 'About'],
  // ['blog', 'Blog'],
  ['contact', 'Contact'],
];

export default function Navbar() {

  const { navigate, page } = useRouter();

  const [mob, setMob] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="topbar">
        <span className="topbar-text">
          ⚡ India's Most Advanced Induction Brand · Free Delivery on All Orders
        </span>

        <div className="topbar-links">
          <span className="topbar-link" onClick={() => navigate('contact')}>Support</span>
          <span className="topbar-link" onClick={() => navigate('privacy')}>Privacy</span>
          <span className="topbar-link" onClick={() => navigate('terms')}>Terms</span>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="navbar">
        <div className="navbar-main">

          <div className="logo" onClick={() => navigate('home')}>
            <div className="logo-mark">IG</div>
            <div className="logo-text">Ign<em>is</em></div>
          </div>

          <div className="nav-links">
            {LINKS.map(([p, l]) => (
              <span
                key={p}
                className={`nav-link ${page === p ? 'active' : ''}`}
                onClick={() => navigate(p)}
              >
                {l}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button className="nav-cta" onClick={() => navigate('products')}>
              Explore Range
            </button>

            <div className="hamburger" onClick={() => setMob(v => !v)}>
              <span /><span /><span />
            </div>
          </div>

        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mob-menu ${mob ? 'open' : ''}`}>
        {LINKS.map(([p, l]) => (
          <span
            key={p}
            className={`mob-link ${page === p ? 'active' : ''}`}
            onClick={() => { navigate(p); setMob(false); }}
          >
            {l}
          </span>
        ))}

        {/* <span className="mob-link" onClick={() => { navigate('privacy'); setMob(false); }}>
          Privacy Policy
        </span>

        <span className="mob-link" onClick={() => { navigate('terms'); setMob(false); }}>
          Terms & Conditions
        </span> */}
      </div>
    </>
  );
}