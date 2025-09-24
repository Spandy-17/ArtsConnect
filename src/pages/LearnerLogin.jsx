import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../App';
import './Login.css'; // Shared styles for login pages

const LearnerLogin = () => {
  const { setUser } = useUser();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    const learners = JSON.parse(localStorage.getItem('learners')) || [];

    const matchedLearner = learners.find(
      (learner) => learner.email === email && learner.password === password
    );

    if (matchedLearner) {
      const loggedInUser = { ...matchedLearner, type: 'learner' };
      setUser(loggedInUser);
      localStorage.setItem('user', JSON.stringify(loggedInUser));
      navigate('/learner-dashboard');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-left">
          <h2>Login as Learner</h2>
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
              <Link to="/register/learner">Register now</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LearnerLogin;
