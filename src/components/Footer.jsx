import { useRouter } from "../router/AppRouter";
import { IconFacebook, IconTwitter, IconInstagram, IconYoutube, IconLinkedin } from './SocialIcons';

export default function Footer() {
  const { navigate } = useRouter();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">

          {/* Brand */}
          <div>
            <div className="footer-brand-logo">
              <div className="footer-logo-mark">IG</div>
              <div className="footer-logo-text">Ign<em>is</em></div>
            </div>
            <p className="footer-brand-desc">
              Ignis is India's premier induction cooking brand, engineering performance,
              safety and elegance into every product since 2018.
            </p>
            <div className="social-row">
              {[IconFacebook, IconTwitter, IconInstagram, IconYoutube, IconLinkedin].map((Icon, i) => (
                <span key={i} className="social-btn"><Icon /></span>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4>Products</h4>
            <div className="footer-links">
              {['Essential Range', 'Smart Cookers', 'Premium Series', 'Professional Grade'].map(l => (
                <span key={l} className="footer-link" onClick={() => navigate('products')}>{l}</span>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4>Company</h4>
            <div className="footer-links">
              <span className="footer-link" onClick={() => navigate('about')}>About Ignis</span>
              {/* <span className="footer-link" onClick={() => navigate('blog')}>Blog</span> */}
              <span className="footer-link" onClick={() => navigate('contact')}>Contact Us</span>
              <span className="footer-link" onClick={() => navigate('privacy')}>Privacy Policy</span>
              <span className="footer-link" onClick={() => navigate('terms')}>Terms & Conditions</span>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4>Support</h4>
            <div className="footer-links">
              {/* {['User Manuals', 'FAQ', 'Service Centers'].map(l => (
                <span key={l} className="footer-link">{l}</span>
              ))} */}

              <span className="footer-link" >User Manuals</span>
              <span className="footer-link" >FAQ</span>
              <span className="footer-link" >Contact Us</span>
              <span className="footer-link" >Privacy Policy</span>

            </div>
            {/* <div className="footer-helpline">
              <div className="footer-helpline-label">Customer Helpline</div>
              <div className="footer-helpline-num">1800-103-5678</div>
              <div className="footer-helpline-hours">Mon–Sat · 9 AM – 6 PM IST</div>
            </div> */}
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">© 2026 Ignis Appliances. All rights reserved.</div>
          <div className="footer-creator">Created with  by <span>Pranshu Singh Baghel</span></div>
        </div>
      </div>
    </footer>
  );
}
