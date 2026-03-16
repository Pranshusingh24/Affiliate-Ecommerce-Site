import Footer from '../components/Footer';

const SECTIONS = [
  ['1. About This Policy',
    'Ignis Appliances Pvt. Ltd. ("Ignis", "we", "us") is committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and protect your information when you visit our website or interact with our services.',
    null],
  ['2. Information We Collect', 'We may collect the following categories of personal information:',
    ['Full name, email address, and phone number when you contact us',
     'Location data (city/state) for service center referrals',
     'Device information and browsing data (cookies, IP address, browser type)',
     'Product enquiry details and purchase preferences',
     'Feedback and survey responses']],
  ['3. How We Use Your Information', 'We use collected information for the following purposes:',
    ['To respond to enquiries and provide customer support',
     'To process warranty registrations and service requests',
     'To send product updates and newsletters (with your consent)',
     'To improve website performance and user experience',
     'To comply with legal obligations and resolve disputes']],
  ['4. Information Sharing', 'We do not sell or rent your personal data. We may share information with:',
    ['Authorised service centres for warranty and repair',
     'Logistics partners for delivery tracking',
     'Analytics providers (Google Analytics, anonymised)',
     'Legal authorities if required by law']],
  ['5. Data Security',
    'We implement industry-standard security measures including SSL encryption, access controls, and regular security audits. While we take all reasonable steps, no internet transmission is 100% secure.',
    null],
  ['6. Cookies',
    'Our website uses session, persistent, and analytics cookies. You can disable cookies via browser settings, though some website features may not function correctly.',
    null],
  ['7. Your Rights', 'You have the right to:',
    ['Access the personal data we hold about you',
     'Request correction of inaccurate data',
     'Request deletion of your personal data',
     'Withdraw consent for marketing communications',
     'Lodge a complaint with relevant authorities']],
  ['8. Retention',
    'We retain personal data as long as necessary to fulfil stated purposes or as required by law. Warranty records are retained for the warranty period plus 2 years.',
    null],
  ['9. Contact',
    'For privacy-related queries, contact our Data Protection Officer at: privacy@ignis.in or Plot 42, Rajiv Gandhi IT Park, Pune — 411057.',
    null],
];

export default function PrivacyPage() {
  return (
    <div className="fade-in">
      <div className="policy-page">
        <h1 className="policy-title">Privacy Policy</h1>
        <p className="policy-date">Last updated: 1 January 2025 · Effective: 1 January 2025</p>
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
