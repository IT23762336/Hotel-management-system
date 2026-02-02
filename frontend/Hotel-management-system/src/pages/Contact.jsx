import Layout from '../components/Layout/Layout';
import './Contact.css';

function Contact() {
  return (
    <Layout>
      <div className="contact-page">
        <div className="contact-header">
          <h1>Contact Us</h1>
          <p>Get in touch with Ella Mount Heaven</p>
        </div>

        <div className="contact-container">
          <div className="contact-info-section">
            <h2>Hotel Information</h2>

            <div className="contact-info-cards">
              <div className="info-card">
                <div className="info-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </div>
                <h3>Address</h3>
                <p>16th Mile Post, Wellawaya Road, Ella</p>
                <p className="code">V345+RC Ella</p>
              </div>

              <div className="info-card">
                <div className="info-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2.25 6.75c0 7.87 6.38 14.25 14.25 14.25h2.25a2.25 2.25 0 002.25-2.25v-2.25a2.25 2.25 0 00-1.944-2.223l-2.406-.401a2.25 2.25 0 00-2.385 1.347l-.6 1.4a12.06 12.06 0 01-5.32-5.32l1.4-.6a2.25 2.25 0 001.347-2.385l-.401-2.406A2.25 2.25 0 008.25 3H6A3.75 3.75 0 002.25 6.75z" />
                  </svg>
                </div>
                <h3>Phone</h3>
                <a href="tel:0574933200" className="phone-link">
                  0574 933 200
                </a>
                <p className="subtitle">Available 24/7</p>
              </div>

              <div className="info-card">
                <div className="info-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </div>
                <h3>Email</h3>
                <a href="mailto:info@ellamountheaven.com">
                  info@ellamountheaven.com
                </a>
                <p className="subtitle">Response within 24 hours</p>
              </div>

              <div className="info-card">
                <div className="info-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="8" />
                    <path d="M12 8v4l3 2" />
                  </svg>
                </div>
                <h3>Business Hours</h3>
                <p>Check-in: 2:00 PM</p>
                <p>Check-out: 11:00 AM</p>
              </div>
            </div>
          </div>

          <div className="contact-lower-grid">
            <div className="map-section">
              <h2>Find Us on the Map</h2>
              <div className="map-container">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.5639050000003!2d81.04916!3d6.89489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae1f6c9c9c9c9c9%3A0x0!2sElla%2C%20Sri%20Lanka!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="400"
                  style={{ border: 0, borderRadius: '8px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Hotel Location"
                ></iframe>
                <p className="map-note">
                  Location: We're located in the scenic Ella region of Sri Lanka,
                  surrounded by beautiful tea plantations and mountain views.
                </p>
              </div>
            </div>

            <div className="quick-contact-section">
              <h2>Quick Message</h2>
              <form className="quick-contact-form">
                <div className="form-group">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    type="email"
                    id="contact-email"
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    placeholder="Your message..."
                    rows="5"
                    required
                  ></textarea>
                </div>
                <button type="submit" className="submit-btn">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Contact;
