import { useState } from 'react';
import apiClient from '../../api/apiClient';
import './AdminLogin.css';

function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await apiClient.adminLogin(email, password);
      const role = response.role || 'GUEST';

      if (role !== 'ADMIN' && role !== 'STAFF') {
        throw new Error('This account does not have admin access.');
      }

      if (!response.token) {
        throw new Error('Login succeeded, but no token was returned.');
      }

      localStorage.removeItem('userToken');
      localStorage.setItem('adminToken', response.token);
      localStorage.setItem('adminEmail', email);
      localStorage.setItem('userRole', role.toLowerCase());
      window.location.href = '/admin/dashboard';
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <h1>🏨 Ella Mount Heaven</h1>
            <p>Admin Panel</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@ella.com"
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                disabled={loading}
              />
            </div>

            {error && <div className="error-message">{error}</div>}

            <button 
              type="submit" 
              className="login-btn"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="login-footer">
            <p className="demo-credentials">
              <strong>Note:</strong><br />
              Use an account with ADMIN or STAFF role in the database.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
