import { useState } from 'react';
import './AdminLayout.css';

function AdminLayout({ children, currentPage = 'dashboard' }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    window.location.href = '/admin/login';
  };

  return (
    <div className="admin-layout">
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h2>Admin Panel</h2>
          <button 
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>
        </div>

        <nav className="sidebar-nav">
          <ul>
            <li>
              <a 
                href="/admin/dashboard" 
                className={`nav-link ${currentPage === 'dashboard' ? 'active' : ''}`}
              >
                <span className="nav-icon">📊</span>
                <span className="nav-label">Dashboard</span>
              </a>
            </li>
            <li>
              <a 
                href="/admin/rooms" 
                className={`nav-link ${currentPage === 'rooms' ? 'active' : ''}`}
              >
                <span className="nav-icon">🏨</span>
                <span className="nav-label">Rooms</span>
              </a>
            </li>
            <li>
              <a 
                href="/admin/bookings" 
                className={`nav-link ${currentPage === 'bookings' ? 'active' : ''}`}
              >
                <span className="nav-icon">📅</span>
                <span className="nav-label">Bookings</span>
              </a>
            </li>
          </ul>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          <span>🚪</span>
          <span>Logout</span>
        </button>
      </aside>

      <main className="admin-main">
        <div className="admin-content">
          {children}
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;
