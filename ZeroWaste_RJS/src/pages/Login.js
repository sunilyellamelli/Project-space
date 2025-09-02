import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Auth.css';

const Login = ({ login }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'donor'
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.role) {
      newErrors.role = 'Please select your role';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data - in real app, this would come from API
      const mockUsers = [
        { id: 1, name: 'John Donor', email: 'donor@example.com', password: 'password123', role: 'donor' },
        { id: 2, name: 'Jane Receiver', email: 'receiver@example.com', password: 'password123', role: 'receiver' },
        { id: 3, name: 'Admin User', email: 'admin@example.com', password: 'password123', role: 'admin' }
      ];

      const user = mockUsers.find(u => u.email === formData.email && u.password === formData.password && u.role === formData.role);
      
      if (user) {
        const userData = { id: user.id, name: user.name, email: user.email, role: user.role };
        login(userData);
        
        // Redirect based on role
        switch (user.role) {
          case 'donor':
            navigate('/donor-dashboard');
            break;
          case 'receiver':
            navigate('/receiver-dashboard');
            break;
          case 'admin':
            navigate('/admin-dashboard');
            break;
          default:
            navigate('/');
        }
      } else {
        setErrors({ general: 'Invalid credentials or role mismatch' });
      }
    } catch (error) {
      setErrors({ general: 'Login failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const quickLogin = (email, role) => {
    setFormData({ email, password: 'password123', role });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Sign in to your ZeroWaste Connect account</p>
        </div>

        {errors.general && (
          <div className="error-message">
            {errors.general}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="role" className="form-label">I am a:</label>
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              className={`form-select ${errors.role ? 'error' : ''}`}
            >
              <option value="donor">Donor</option>
              <option value="receiver">Receiver</option>
              <option value="admin">Admin</option>
            </select>
            {errors.role && <span className="error-text">{errors.role}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="Enter your email"
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`form-input ${errors.password ? 'error' : ''}`}
              placeholder="Enter your password"
            />
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          <button 
            type="submit" 
            className="btn btn-primary auth-btn"
            disabled={isLoading}
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account? <Link to="/register">Sign up here</Link>
          </p>
          <p>
            <Link to="/">Back to Home</Link>
          </p>
        </div>

        <div className="demo-accounts">
          <h4>Quick Login (Demo Accounts):</h4>
          <div className="demo-buttons">
            <button 
              className="btn btn-outline demo-btn" 
              onClick={() => quickLogin('donor@example.com', 'donor')}
            >
              Donor Login
            </button>
            <button 
              className="btn btn-outline demo-btn" 
              onClick={() => quickLogin('receiver@example.com', 'receiver')}
            >
              Receiver Login
            </button>
            <button 
              className="btn btn-outline demo-btn" 
              onClick={() => quickLogin('admin@example.com', 'admin')}
            >
              Admin Login
            </button>
          </div>
          <div className="demo-credentials">
            <p><strong>All demo accounts use password:</strong> password123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login; 