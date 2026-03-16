import Footer from '../components/Footer';

const SECTIONS = [
  ['1. Acceptance',
    'By accessing this website and using any services provided by Ignis Appliances Pvt. Ltd., you agree to be bound by these Terms and Conditions.',
    null],
  ['2. Use of Website', 'This website is for informational and product enquiry purposes only. You agree not to:',
    ['Use the site for any unlawful purpose',
     'Attempt unauthorised access to any part of the website',
     'Transmit spam, malware, or harmful code',
     'Reproduce content without written permission']],
  ['3. Product Information',
    'We strive to display accurate product details, specifications and prices. We reserve the right to correct errors without prior notice. Product images are illustrative — actual products may vary.',
    null],
  ['4. Affiliate Links',
    'Our website links to third-party platforms (Amazon, Flipkart) for purchases. Ignis is not party to any transaction made through these platforms. We may receive a commission on qualifying purchases.',
    null],
  ['5. Warranty', 'All Ignis products come with a manufacturer\'s warranty. Warranty does not cover:',
    ['Physical damage from misuse or accidents',
     'Damage outside rated specifications',
     'Products modified by unauthorised persons',
     'Normal wear and tear']],
  ['6. Limitation of Liability',
    'To the maximum extent permitted by law, Ignis shall not be liable for any indirect, incidental, or consequential damages. Our aggregate liability shall not exceed the product\'s purchase price.',
    null],
  ['7. Intellectual Property',
    'All content — including the Ignis brand, logo, designs, text, and code — is the intellectual property of Ignis Appliances Pvt. Ltd. and is protected under Indian copyright and trademark law.',
    null],
  ['8. Amendments',
    'Ignis reserves the right to modify these Terms at any time. Continued use of the website after changes constitutes acceptance of the revised Terms.',
    null],
  ['9. Governing Law',
    'These Terms shall be governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Pune, Maharashtra.',
    null],
];

export default function TermsPage() {
  return (
    <div className="fade-in">
      <div className="policy-page">
        <h1 className="policy-title">Terms & Conditions</h1>
        <p className="policy-date">Last updated: 1 January 2025 · Governing Law: India</p>
        {SECTIONS.map(([title, para, list]) => (
          <div key={title} className="policy-section">
            <h2 className="policy-h2">{title}</h2>
            {para && <p className="policy-p">{para}</p>}
            {list && (
              <ul className="policy-ul">
                {list.map(item => <li key={item}>{item}</li>)}
              </ul>
            )}
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}
