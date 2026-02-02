import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-grid">
            <div className="footer-section">
              <h4>Facilities & Services</h4>
              <ul>
                <li>Deluxe & Family Rooms with Mountain Views</li>
                <li>Indoor Swimming Pool</li>
                <li>Free High-Speed Wi-Fi</li>
                <li>Complimentary Breakfast</li>
                <li>Free Parking</li>
                <li>24/7 Front Desk Support</li>
                <li>Guided Tours & Local Experiences</li>
                <li>Airport & City Transport Assistance</li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Location</h4>
              <address>
                Ella Mount Heaven Hotel
                <br />
                16th Mile Post, Passara Road
                <br />
                Ella, Badulla District
                <br />
                Sri Lanka
              </address>
              <p className="footer-note">
                Minutes away from Ella Rock, Little Adam's Peak, and Nine Arch Bridge.
              </p>
            </div>

            <div className="footer-section">
              <h4>Contact Us</h4>
              <ul className="footer-links">
                <li>
                  <span>Email:</span> info@ellamountheaven.com
                </li>
                <li>
                  <span>Phone:</span> +94 77 123 4567
                </li>
                <li>
                  <span>Landline:</span> +94 55 222 3344
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Check-In & Check-Out</h4>
              <ul>
                <li>Check-In: 2:00 PM</li>
                <li>Check-Out: 11:00 AM</li>
              </ul>
              <p className="footer-note">
                Early check-in and late check-out are subject to availability.
              </p>
            </div>

            <div className="footer-section">
              <h4>Guest Promise</h4>
              <ul>
                <li>Exceptional cleanliness</li>
                <li>Friendly, professional service</li>
                <li>Comfortable and secure stays</li>
                <li>Authentic local experiences</li>
              </ul>
              <p className="footer-note">Your comfort is our highest priority.</p>
            </div>

            <div className="footer-section">
              <h4>Follow Us</h4>
              <ul className="footer-links">
                <li>
                  <a href="#" rel="noreferrer">Facebook</a>
                </li>
                <li>
                  <a href="#" rel="noreferrer">Instagram</a>
                </li>
                <li>
                  <a href="#" rel="noreferrer">Google Maps</a>
                </li>
              </ul>
              <p className="footer-note">
                Stay connected for offers, travel tips, and updates.
              </p>
            </div>

            <div className="footer-section">
              <h4>Legal</h4>
              <ul className="footer-links">
                <li>
                  <a href="#" rel="noreferrer">Privacy Policy</a>
                </li>
                <li>
                  <a href="#" rel="noreferrer">Terms & Conditions</a>
                </li>
                <li>
                  <a href="#" rel="noreferrer">Cancellation Policy</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Ella Mount Heaven Hotel. All Rights Reserved.</p>
          <p>Designed &amp; Developed as part of a Hotel Management System.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
