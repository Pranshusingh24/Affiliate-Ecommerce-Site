import { useRouter } from "../router/AppRouter";
import Footer from '../components/Footer';

export default function AboutPage() {
  const { navigate } = useRouter();

  return (
    <div className="fade-in">

      {/* Hero */}
      <div className="about-hero">
        <div className="hero-dots" style={{ opacity: 0.5 }} />
        <div className="about-hero-inner">
          <div className="about-grid">
            <div>
              {/* <span className="section-tag red">Est. 2018</span> */}
              <h1 style={{ fontSize: 'clamp(30px,5vw,45px)', fontWeight: 600, color: 'var(--ink)', margin: '8px 0 18px', lineHeight: 1.15 }}>
                Empowering Your Kitchen,<br /><em style={{ color: 'var(--red)', fontStyle: 'italic' }}>One Smart Appliance at a Time</em>
              </h1>
              <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 30, maxWidth: 460 }}>
                Ignis was born from a simple frustration: no induction brand truly understood how Indians cook.
                So we built one — from the ground up, in India, for India.
              </p>
              <div className="about-btn">
                <button className="btn-red"          onClick={() => navigate('products')}>Our Products</button>
                <button className="btn-outline-blue" onClick={() => navigate('contact')}>Get In Touch</button>
              </div>
              <div className="about-stat-grid">
                {[['50,000+','Happy Customers'],['6','Flagship Products'],['500+','Service Centers'],['4.8★','Average Rating']].map(([n, l]) => (
                  <div key={l} className="about-stat">
                    <div className="about-stat-num">{n}</div>
                    <div className="about-stat-label">{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <div className="about-vis-card">
                <span style={{ fontSize: 90 }}>🏭</span>
                <div style={{ marginTop: 20, fontSize: 13, color: 'var(--blue-dark)', fontWeight: 700, letterSpacing: 0.4, textTransform: 'uppercase' }}>Made in India</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>Designed, Engineered & Assembled in India</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <section className="section section-bg-white">
        <div className="section-inner">
          <div className="section-head center">
            <span className="section-tag blue">Our Values</span>
            <h2 className="section-title">What Drives Us</h2>
            <div className="section-divider blue" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 20 }}>
            {[
              ['🔬','Research-First','3 years of field research with real Indian families before our first product launch.'],
              ['🇮🇳','Made in India','100% designed, engineered and assembled at our Pune facility — creating 800+ jobs.'],
              ['🌱','Sustainable','Eco-materials, recycled packaging, and carbon neutrality commitment by 2030.'],
              ['🏆','Award-Winning','National Excellence in Manufacturing Award 2024 and BIS Quality Leader certification.'],
            ].map(([ic, t, d]) => (
              <div key={t} style={{ background: 'white', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-md)', padding: 28, transition: 'var(--t)' }}>
                <div style={{ fontSize: 40, marginBottom: 14 }}>{ic}</div>
                <div style={{ fontFamily: "'Lora',serif", fontSize: 18, fontWeight: 600, marginBottom: 8, color: 'var(--ink)' }}>{t}</div>
                <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.65 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <div className="specs-strip">
        <div className="specs-strip-inner">
          {[['2018','','Year Founded'],['800','+','Jobs Created'],['19,000','+','Pincodes Served'],['98','%','Customer Satisfaction']].map(([n, u, l]) => (
            <div key={l} className="spec-item">
              <div className="spec-num">{n}<span className="spec-unit"> {u}</span></div>
              <div className="spec-label">{l}</div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
