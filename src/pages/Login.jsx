import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useUser } from '../App';
import './Login.css';

const Login = () => {
  const { setUser } = useUser();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const type = searchParams.get('type'); // 'learner' or 'teacher'

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    const storageKey = type === 'teacher' ? 'teachers' : 'learners';
    const users = JSON.parse(localStorage.getItem(storageKey)) || [];

    const matchedUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (matchedUser) {
      const userObj = { ...matchedUser, type };
      setUser(userObj);
      localStorage.setItem('user', JSON.stringify(userObj));

      navigate(type === 'teacher' ? '/teacher-dashboard' : '/learner-dashboard');
    } else {
      setError('Invalid email or password');
    }
  };

  // Show error if type is missing or invalid
  if (!['learner', 'teacher'].includes(type)) {
    return (
      <div className="login-page">
        <div className="login-container">
          <div className="login-left">
            <h2>Error</h2>
          </div>
          <div className="login-right">
            <p>Invalid user type specified in URL. Please go back and try again.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-left">
          <h2>Login as {type === 'teacher' ? 'Teacher' : 'Learner'}</h2>
        </div>
        <div className="login-right">
          <form onSubmit={handleLogin} className="login-form">
            <label>Email:</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password:</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <p className="error-text">{error}</p>}

            <button type="submit">Login</button>

            <p className="login-link">
              Don’t have an account?{' '}
              <Link to={`/register/${type}`}>Register now</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
