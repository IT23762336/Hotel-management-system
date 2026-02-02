import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './UserDashboard.css';

function UserDashboard() {
  const navigate = useNavigate();
  const [userData] = useState({
    name: localStorage.getItem('userName') || 'Guest',
    email: localStorage.getItem('userEmail') || '',
    memberSince: '2026-01-23',
    totalBookings: 0,
    upcomingBookings: []
  });

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('userRole');
    navigate('/');
  };

  const handleBookRoom = () => {
    navigate('/rooms');
  };

  return (
    <div className="user-dashboard-page">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Welcome, {userData.name}!</h1>
          <p>Your hotel booking dashboard</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-container">
        {/* Profile Section */}
        <div className="profile-section">
          <div className="profile-card">
            <div className="profile-icon">👤</div>
            <h2>Profile Information</h2>
            <div className="profile-info">
              <div className="info-item">
                <label>Name</label>
                <p>{userData.name}</p>
              </div>
              <div className="info-item">
                <label>Email</label>
                <p>{userData.email}</p>
              </div>
              <div className="info-item">
                <label>Member Since</label>
                <p>{new Date(userData.memberSince).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <h3>Total Bookings</h3>
            <p className="stat-value">{userData.totalBookings}</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🏨</div>
            <h3>Upcoming Stays</h3>
            <p className="stat-value">{userData.upcomingBookings.length}</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💳</div>
            <h3>Payment Method</h3>
            <p className="stat-value">Active</p>
          </div>
        </div>

        {/* Quick Actions Section */}
        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <button className="action-btn primary-btn" onClick={handleBookRoom}>
              <span className="action-icon">🔍</span>
              <span>Browse Rooms</span>
            </button>

            <button className="action-btn" onClick={() => navigate('/contact')}>
              <span className="action-icon">📞</span>
              <span>Contact Hotel</span>
            </button>

            <button className="action-btn" onClick={() => navigate('/rooms')}>
              <span className="action-icon">📋</span>
              <span>My Bookings</span>
            </button>

            <button className="action-btn" onClick={handleLogout}>
              <span className="action-icon">🚪</span>
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Bookings History */}
        <div className="bookings-section">
          <h2>Recent Bookings</h2>
          {userData.upcomingBookings.length === 0 ? (
            <div className="empty-state">
              <p className="empty-icon">📭</p>
              <p className="empty-text">No bookings yet</p>
              <button className="empty-action-btn" onClick={handleBookRoom}>
                Book Your First Room
              </button>
            </div>
          ) : (
            <div className="bookings-list">
              {userData.upcomingBookings.map(booking => (
                <div key={booking.id} className="booking-item">
                  <div className="booking-info">
                    <h4>{booking.roomName}</h4>
                    <p>{booking.checkIn} to {booking.checkOut}</p>
                  </div>
                  <div className="booking-status">
                    <span className={`status-badge ${booking.status}`}>
                      {booking.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Help Section */}
        <div className="help-section">
          <h2>Need Help?</h2>
          <div className="help-cards">
            <div className="help-card">
              <h4>📚 How to Book</h4>
              <p>Learn how to browse and book rooms at Ella Mount Heaven</p>
            </div>
            <div className="help-card">
              <h4>❓ FAQ</h4>
              <p>Find answers to common questions about our services</p>
            </div>
            <div className="help-card">
              <h4>📧 Contact Support</h4>
              <p>Get in touch with our customer support team</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
