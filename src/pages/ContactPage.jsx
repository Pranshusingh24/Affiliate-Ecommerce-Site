import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Footer from '../components/Footer';

const CONTACT_INFO = [
  { ic: '📍', label: 'Address', val: 'Plot 42, Rajiv Gandhi,\nPune, Maharashtra — 411057' },

  { ic: '🕐', label: 'Hours', val: 'Mon – Sat: 9:00 AM – 6:00 PM IST' },

  {
    ic: '📍',
    label: 'Map',
    val: (
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.5840168144114!2d73.73008917465378!3d18.59278366696555!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bbc385aeab8f%3A0x8774f135932372c5!2s42%2C%20Rajiv%20Gandhi%20MIDC%20Rd%2C%20Phase%201%2C%20Hinjawadi%20Rajiv%20Gandhi%20Infotech%20Park%2C%20Hinjawadi%2C%20Hinjavadi%2C%20Maharashtra%20411057!5e0!3m2!1sen!2sin!4v1773396324769!5m2!1sen!2sin"
        width="100%"
        height="250"
        style={{ border: 0, borderRadius: "8px" }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    )
  }
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const [result, setResult] = useState("");

    const onSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    formData.append("access_key", "3c7eb726-d5de-44c2-bdc2-cb02cc289e1f");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setSent(true);
      setResult("Message sent successfully!");
      event.target.reset();
    } else {
      setResult("Something went wrong!");
    }
  };

  return (
    <div className="fade-in">
      <PageHeader
        tag="Get In Touch"
        tagColor="blue"
        title="Contact Ignis"
        sub="We'd love to hear from you. Our team responds within 24 hours."
      />

      <section className="section section-bg-white">
        <div className="section-inner">
          <div className="contact-grid">

            {/* Info */}
            <div>
              <h2 style={{fontSize: 26, marginBottom: 10, color: 'var(--ink)' }}>Let's Talk</h2>
              <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.8, marginBottom: 32 }}>
                Whether you need help choosing the right cooker, have a warranty query,
                or just want to say hello — we're always here.
              </p>
              {CONTACT_INFO.map(({ ic, label, val }) => (
                <div key={label} className='contact-page-info'>
                  <div className="ci-icon">{ic}</div>
                  <div>
                    <div className="ci-label">{label}</div>
                    <div className="ci-val">{val}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="form-card">
              {sent ? (
                <div className="success-msg">
                  <div className="success-msg-icon">✅</div>
                  <div className="success-msg-title">Message Received!</div>
                  <div className="success-msg-text">Our team will respond within 24 hours.</div>
                </div>
              ) : (
                <>
        <form onSubmit={onSubmit}>

            {/* Email Subject */}
              <input type="hidden" name="subject" value="Ecommerce Induction Cooktops for  " />
          <h3 style={{fontSize: 20, marginBottom: 22 }}>
            Send Us a Message
          </h3>

          <div className="form-row">
            <div className="fg">
              <label>First Name</label>
              <input name="first_name" type="text" placeholder="Rahul" required />
            </div>

            <div className="fg">
              <label>Last Name</label>
              <input name="last_name" type="text" placeholder="Sharma" required />
            </div>
          </div>

          <div className="fg">
            <label>Email</label>
            <input name="email" type="email" placeholder="rahul@email.com" required />
          </div>

          <div className="fg">
            <label>Phone (Optional)</label>
            <input name="phone" type="tel" placeholder="+91 98765 43210" />
          </div>

          <div className="fg">
            <label>Subject</label>
            <select name="subject">
              <option>Product Enquiry</option>
              <option>Warranty Claim</option>
              <option>Technical Support</option>
              <option>Feedback</option>
              <option>Other</option>
            </select>
          </div>

          <div className="fg">
            <label>Message</label>
            <textarea name="message" placeholder="Tell us how we can help..." required />
          </div>

          <button className="submit-btn" type="submit">
            Send Message →
          </button>

          {result && (
            <p style={{ marginTop: 10 }}>{result}</p>
          )}

        </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
