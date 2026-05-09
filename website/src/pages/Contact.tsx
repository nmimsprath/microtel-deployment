import { useSearchParams } from 'react-router-dom';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const inquiryProduct = searchParams.get('inquiry') || '';

  return (
    <div className="animate-in">
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>Get in touch for quotes, site surveys, or technical support.</p>
      </div>

      <div className="section">
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-info-card">
              <h4>📍 Corporate Office</h4>
              <p>Mumbai, Maharashtra, India<br/>Serving clients nationwide.</p>
            </div>
            <div className="contact-info-card">
              <h4>📞 Phone & Email</h4>
              <p>Sales: +91 98XXXXXX00<br/>Support: +91 98XXXXXX01<br/>Email: sales@microtel.co.in</p>
            </div>
            <div className="contact-info-card">
              <h4>🕒 Business Hours</h4>
              <p>Monday - Saturday: 9:30 AM - 6:30 PM<br/>Sunday: Closed</p>
            </div>
          </div>

          <div className="contact-form">
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontFamily: 'Space Grotesk' }}>Send an Inquiry</h3>
            <form onSubmit={(e) => { e.preventDefault(); alert('Inquiry sent successfully!'); }}>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="john@company.com" required />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" placeholder="+91 XXXXXXXXXX" required />
              </div>
              <div className="form-group">
                <label>Interested In</label>
                <input type="text" defaultValue={inquiryProduct} placeholder="e.g. CCTV, EPABX, Attendance" />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea placeholder="Tell us about your requirements..." required></textarea>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>Submit Inquiry</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
