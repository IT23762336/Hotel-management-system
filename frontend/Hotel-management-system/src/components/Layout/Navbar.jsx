import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <h2>𝓔𝓵𝓵𝓪 𝓜𝓸𝓾𝓷𝓽 𝓗𝓮𝓪𝓿𝓮𝓷</h2>
        </div>

        <ul className="navbar-menu">
          <li><a href="/">Home</a></li>
          <li><a href="/#rooms">Rooms</a></li>
          <li><a href="/#reviews">Reviews</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>

        <div className="navbar-actions">
          <button className="login-btn" onClick={() => window.location.href = '/login'}>
            Login
          </button>
          <button className="book-btn" onClick={() => window.location.href = '/#rooms'}>
            Book Now
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
