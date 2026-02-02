import { useState, useEffect } from 'react';
import AdminLayout from '../../components/Admin/AdminLayout';
import apiClient from '../../api/apiClient';
import './Dashboard.css';

function Dashboard() {
  const [stats, setStats] = useState([
    {
      id: 1,
      title: 'Total Bookings',
      value: '0',
      icon: 'BOOK',
      color: '#3498db',
      trend: 'Live count'
    },
    {
      id: 2,
      title: 'Total Rooms',
      value: '0',
      icon: 'ROOM',
      color: '#27ae60',
      trend: 'Live count'
    },
    {
      id: 3,
      title: 'Pending Bookings',
      value: '0',
      icon: 'PEND',
      color: '#e74c3c',
      trend: 'Needs attention'
    }
  ]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const data = await apiClient.getDashboardStats();
      setStats([
        {
          id: 1,
          title: 'Total Bookings',
          value: String(data.totalBookings ?? 0),
          icon: 'BOOK',
          color: '#3498db',
          trend: 'Live count'
        },
        {
          id: 2,
          title: 'Total Rooms',
          value: String(data.totalRooms ?? 0),
          icon: 'ROOM',
          color: '#27ae60',
          trend: 'Live count'
        },
        {
          id: 3,
          title: 'Pending Bookings',
          value: String(data.pendingBookings ?? 0),
          icon: 'PEND',
          color: '#e74c3c',
          trend: 'Needs attention'
        }
      ]);
    } catch (error) {
      console.log('Using default stats. Backend not available.');
    }
  };

  return (
    <AdminLayout currentPage="dashboard">
      <div className="dashboard-page">
        <div className="page-header">
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your hotel overview.</p>
        </div>

        <div className="stats-grid">
          {stats.map(stat => (
            <div key={stat.id} className="stat-card" style={{ borderTopColor: stat.color }}>
              <div className="stat-icon" style={{ backgroundColor: stat.color + '20' }}>
                {stat.icon}
              </div>
              <div className="stat-content">
                <h3 className="stat-title">{stat.title}</h3>
                <p className="stat-value">{stat.value}</p>
                <p className="stat-trend">{stat.trend}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="dashboard-grid">
          <div className="card">
            <h2>Recent Activity</h2>
            <div className="activity-list">
              <div className="activity-item">
                <span className="activity-icon">✅</span>
                <div className="activity-details">
                  <p className="activity-title">Booking Confirmed</p>
                  <p className="activity-time">2 hours ago</p>
                </div>
              </div>
              <div className="activity-item">
                <span className="activity-icon">📩</span>
                <div className="activity-details">
                  <p className="activity-title">New Inquiry Received</p>
                  <p className="activity-time">5 hours ago</p>
                </div>
              </div>
              <div className="activity-item">
                <span className="activity-icon">👤</span>
                <div className="activity-details">
                  <p className="activity-title">New Guest Registered</p>
                  <p className="activity-time">Yesterday</p>
                </div>
              </div>
              <div className="activity-item">
                <span className="activity-icon">🏨</span>
                <div className="activity-details">
                  <p className="activity-title">Room Maintenance Done</p>
                  <p className="activity-time">2 days ago</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h2>Quick Stats</h2>
            <div className="quick-stats">
              <div className="quick-stat-item">
                <span className="label">Occupancy Rate</span>
                <span className="value">75%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '75%' }}></div>
              </div>

              <div className="quick-stat-item" style={{ marginTop: '1.5rem' }}>
                <span className="label">Guest Satisfaction</span>
                <span className="value">4.8/5</span>
              </div>
              <div className="rating">
                <span>⭐⭐⭐⭐⭐</span>
              </div>

              <div className="quick-stat-item" style={{ marginTop: '1.5rem' }}>
                <span className="label">Avg. Room Rate</span>
                <span className="value">Rs. 180</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card full-width">
          <h2>Monthly Overview</h2>
          <div className="chart-placeholder">
            <p>📊 Revenue Chart Placeholder</p>
            <p style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>Coming soon...</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default Dashboard;
