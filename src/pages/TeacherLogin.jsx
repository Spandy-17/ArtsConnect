import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useUser } from '../App';
import './Login.css'; // Reuse common login styles

const TeacherLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { setUser } = useUser();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedTeachers = JSON.parse(localStorage.getItem('teachers')) || [];

    const matchedTeacher = storedTeachers.find(
      (t) => t.email === email && t.password === password
    );

    if (matchedTeacher) {
      const userData = { ...matchedTeacher, type: 'teacher' };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      navigate('/teacher-dashboard');
    } else {
      setError('Invalid email or password.');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-left">
          <h2>Login as Teacher</h2>
        </div>

        <div className="login-right">
          <form onSubmit={handleSubmit} className="login-form">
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
              Don’t have an account? <Link to="/register/teacher">Register now</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TeacherLogin;
