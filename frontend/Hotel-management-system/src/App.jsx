import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Hero from './components/Home/Hero'
import RoomCard from './components/Home/RoomCard'
import BookingForm from './components/Booking/BookingForm'
import { ROOMS } from './data/mockData'
import Rooms from './pages/Rooms'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Signup from './pages/Signup'
import AdminLogin from './pages/admin/AdminLogin'
import Dashboard from './pages/admin/Dashboard'
import BookingManager from './pages/admin/BookingManager'
import UserDashboard from './pages/UserDashboard'
import './App.css'

// Protected Route Component for Admin
function AdminProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem('adminToken');
  return isAuthenticated ? children : <Navigate to="/login" />;
}

// Protected Route Component for User
function UserProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem('userToken');
  return isAuthenticated ? children : <Navigate to="/login" />;
}

function HomePage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [isReviewOpen, setIsReviewOpen] = useState(false)
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewText, setReviewText] = useState('')
  const [reviewName, setReviewName] = useState('')
  const featureTabs = [
    {
      key: 'exterior',
      label: 'Exterior',
      image: '/ExteriorH.jpg',
      alt: 'Ella Mount Heaven exterior',
    },
    {
      key: 'interior',
      label: 'Interior',
      image: '/interiorH.jpg',
      alt: 'Ella Mount Heaven interior',
    },
    {
      key: 'rooms',
      label: 'Rooms',
      image: '/roomsH.jpg',
      alt: 'Ella Mount Heaven rooms',
    },
  ]
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0)
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: 'Amara Senanayake',
      date: 'March 2026',
      rating: 5,
      text: 'The mountain view was breathtaking and the staff were incredibly kind.',
    },
    {
      id: 2,
      name: 'Anonymous Guest',
      date: 'January 2026',
      rating: 4,
      text: 'Peaceful stay with cozy rooms and a warm welcome at every step.',
    },
    {
      id: 3,
      name: 'Kavindu Perera',
      date: 'December 2025',
      rating: 5,
      text: 'Exceptional service and a serene atmosphere. We will return soon.',
    },
  ])

  const handleViewDetails = (room) => {
    setSelectedRoom(room)
    setIsBookingOpen(true)
  }

  const handleCloseBooking = () => {
    setIsBookingOpen(false)
    setSelectedRoom(null)
  }

  const handleFeatureSelect = (index) => {
    setActiveFeatureIndex(index)
  }

  const handleFeaturePrev = () => {
    setActiveFeatureIndex((prev) =>
      prev === 0 ? featureTabs.length - 1 : prev - 1
    )
  }

  const handleFeatureNext = () => {
    setActiveFeatureIndex((prev) =>
      prev === featureTabs.length - 1 ? 0 : prev + 1
    )
  }

  const handleReviewOpen = () => {
    const savedName = localStorage.getItem('userName') || ''
    setReviewName(savedName)
    setIsReviewOpen(true)
  }

  const handleReviewClose = () => {
    setIsReviewOpen(false)
  }

  const handleReviewSubmit = (event) => {
    event.preventDefault()
    const trimmedText = reviewText.trim()
    if (!trimmedText) {
      return
    }

    const displayName = reviewName.trim() || 'Anonymous Guest'
    const reviewDate = new Date().toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    })

    const newReview = {
      id: Date.now(),
      name: displayName,
      date: reviewDate,
      rating: reviewRating,
      text: trimmedText,
    }

    setReviews((prev) => [newReview, ...prev])
    setIsReviewOpen(false)
    setReviewText('')
    setReviewRating(5)
    setReviewName('')
  }

  const getInitials = (name) => {
    if (!name) {
      return 'AG'
    }
    const parts = name.split(' ').filter(Boolean)
    if (parts.length === 0) {
      return 'AG'
    }
    return parts
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('')
  }

  const activeFeature = featureTabs[activeFeatureIndex]

  return (
    <Layout>
      <Hero />
      <section className="about-section">
        <div className="container about-container">
          <div className="about-text">
            <p className="about-eyebrow">Welcome to Ella Mount Heaven</p>
            <h2>Peaceful mountain retreat in the heart of Ella</h2>
            <p>
              Ella Mount Heaven is a peaceful mountain retreat located in the heart of
              Ella, Sri Lanka. Surrounded by lush green hills and breathtaking views,
              our hotel offers the perfect blend of comfort, nature, and warm
              hospitality.
            </p>
            <p>
              With modern amenities, cozy rooms, and easy access to iconic attractions
              like Ella Rock and the Nine Arch Bridge, we provide an ideal stay for
              couples, families, and travelers seeking relaxation and adventure.
            </p>
            <p className="about-highlight">Wake up to nature. Stay in comfort.</p>
          </div>
          <div className="about-media">
            <div className="about-image about-image-large">
              <img src="/04.webp" alt="Ella Mount Heaven mountain retreat" />
            </div>
            <div className="about-image">
              <img src="/05.jpg" alt="Hotel dining experience" />
            </div>
            <div className="about-image">
              <img src="/06.jpg" alt="Signature hospitality moments" />
            </div>
          </div>
        </div>
      </section>
      <section className="feature-strip">
        <div className="container">
          <div
            className="feature-image"
            style={{ backgroundImage: `url(${activeFeature.image})` }}
            role="img"
            aria-label={activeFeature.alt}
          >
            <div className="feature-overlay">
              <div className="feature-tabs">
                {featureTabs.map((tab, index) => (
                  <button
                    key={tab.key}
                    type="button"
                    className={`feature-tab${
                      index === activeFeatureIndex ? ' active' : ''
                    }`}
                    onClick={() => handleFeatureSelect(index)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="feature-controls">
                <button
                  type="button"
                  className="feature-control"
                  onClick={handleFeaturePrev}
                  aria-label="Previous"
                >
                  {'<'}
                </button>
                <button
                  type="button"
                  className="feature-control"
                  onClick={handleFeatureNext}
                  aria-label="Next"
                >
                  {'>'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="rooms-section" id="rooms">
        <div className="container">
          <h2>Featured Rooms</h2>
          <div className="rooms-grid">
            {ROOMS.map(room => (
              <RoomCard 
                key={room.id} 
                room={room}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        </div>
      </section>
      <section className="reviews-section" id="reviews">
        <div className="container">
          <div className="reviews-header">
            <p className="reviews-eyebrow">Guest Experiences</p>
            <h2>Reviews from our mountain retreat</h2>
            <p className="reviews-subtitle">
              Discover how travelers describe their stays at Ella Mount Heaven.
            </p>
          </div>
          <div className="reviews-grid">
            {reviews.map((review) => (
              <article key={review.id} className="review-card">
                <div className="review-card-header">
                  <div className="review-avatar">{getInitials(review.name)}</div>
                  <div className="review-meta">
                    <h3>{review.name || 'Anonymous Guest'}</h3>
                    <p className="review-date">{review.date}</p>
                  </div>
                  <span className="review-badge">Verified Stay</span>
                </div>
                <div className="review-rating">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span
                      key={index}
                      className={`star ${index < review.rating ? 'filled' : 'empty'}`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path d="M12 17.3l-6.18 3.4 1.18-6.88-5-4.86 6.9-1 3.1-6.26 3.1 6.26 6.9 1-5 4.86 1.18 6.88L12 17.3z" />
                      </svg>
                    </span>
                  ))}
                </div>
                <p className="review-text">{review.text}</p>
              </article>
            ))}
          </div>
          <div className="reviews-cta">
            <button type="button" className="reviews-button" onClick={handleReviewOpen}>
              Share Your Experience
            </button>
          </div>
        </div>
      </section>
      <BookingForm 
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        roomData={selectedRoom}
      />
      {isReviewOpen && (
        <div className="review-modal-overlay" onClick={handleReviewClose}>
          <div
            className="review-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="review-modal-header">
              <h3 id="review-modal-title">Share Your Experience</h3>
              <button
                type="button"
                className="review-modal-close"
                onClick={handleReviewClose}
                aria-label="Close"
              >
                x
              </button>
            </div>
            <form onSubmit={handleReviewSubmit} className="review-modal-form">
              <div className="review-rating-input">
                {Array.from({ length: 5 }).map((_, index) => {
                  const value = index + 1
                  return (
                    <button
                      key={value}
                      type="button"
                      className={`star-button ${value <= reviewRating ? 'active' : ''}`}
                      onClick={() => setReviewRating(value)}
                      aria-label={`Rate ${value} stars`}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                        <path d="M12 17.3l-6.18 3.4 1.18-6.88-5-4.86 6.9-1 3.1-6.26 3.1 6.26 6.9 1-5 4.86 1.18 6.88L12 17.3z" />
                      </svg>
                    </button>
                  )
                })}
              </div>
              <div className="review-field">
                <label htmlFor="review-name">Your name</label>
                <input
                  id="review-name"
                  type="text"
                  placeholder="Your name (optional)"
                  value={reviewName}
                  onChange={(event) => setReviewName(event.target.value)}
                />
              </div>
              <div className="review-field">
                <label htmlFor="review-feedback">Your experience</label>
                <textarea
                  id="review-feedback"
                  rows="4"
                  placeholder="Share a few highlights from your stay..."
                  value={reviewText}
                  onChange={(event) => setReviewText(event.target.value)}
                  required
                />
              </div>
              <div className="review-actions">
                <button
                  type="button"
                  className="review-cancel"
                  onClick={handleReviewClose}
                >
                  Cancel
                </button>
                <button type="submit" className="review-submit">
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Guest Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/contact" element={<Contact />} />

        {/* User Routes */}
        <Route 
          path="/user/dashboard" 
          element={
            <UserProtectedRoute>
              <UserDashboard />
            </UserProtectedRoute>
          } 
        />

        {/* Admin Routes */}
        <Route 
          path="/admin/dashboard" 
          element={
            <AdminProtectedRoute>
              <Dashboard />
            </AdminProtectedRoute>
          } 
        />
        <Route 
          path="/admin/bookings" 
          element={
            <AdminProtectedRoute>
              <BookingManager />
            </AdminProtectedRoute>
          } 
        />

        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  )
}

export default App
