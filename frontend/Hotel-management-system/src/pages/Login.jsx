import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/apiClient';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await apiClient.userLogin(email, password);
      const role = response.role || 'GUEST';
      const token = response.token;

      if (!token) {
        throw new Error('Login succeeded, but no token was returned.');
      }

      if (role === 'ADMIN' || role === 'STAFF') {
        localStorage.removeItem('userToken');
        localStorage.setItem('adminToken', token);
        localStorage.setItem('adminEmail', email);
        localStorage.setItem('userRole', role.toLowerCase());
        navigate('/admin/dashboard');
      } else {
        localStorage.removeItem('adminToken');
        localStorage.setItem('userToken', token);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userRole', 'user');
        localStorage.setItem('userName', email.split('@')[0]);
        navigate('/user/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-wrapper">
        <div className="login-image-section">
          <img src="/02.jpg" alt="Ella Mount Heaven Hotel" />
        </div>

        <div className="login-form-section">
          <div className="login-container">
            <div className="login-card">
              <div className="login-header">
                <h1>Ella Mount Heaven</h1>
                <p>Welcome Back</p>
              </div>

              {error && <div className="error-message">{error}</div>}

              <form onSubmit={handleSubmit} className="login-form">
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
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

                <button 
                  type="submit" 
                  className="login-button"
                  disabled={loading}
                >
                  {loading ? 'Logging in...' : 'Login Now'}
                </button>
              </form>

              <div className="login-footer">
                <p>Don't have an account? <a href="/signup">Sign up here</a></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
