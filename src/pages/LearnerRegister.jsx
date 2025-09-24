// src/pages/LearnerRegister.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../App';
import './Login.css'; // Reuse the same styles for consistent design

const LearnerRegister = () => {
  const { setUser } = useUser();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const learners = JSON.parse(localStorage.getItem('learners')) || [];

    const alreadyExists = learners.some((learner) => learner.email === formData.email);

    if (alreadyExists) {
      setError('An account with this email already exists');
      return;
    }

    const newLearner = {
      id: Date.now(),
      ...formData,
      type: 'learner',
      bookings: [],
      reviews: [],
      joinedDate: new Date().toISOString(),
      status: 'active'
    };

    const updatedLearners = [...learners, newLearner];
    localStorage.setItem('learners', JSON.stringify(updatedLearners));
    localStorage.setItem('user', JSON.stringify(newLearner));
    setUser(newLearner);
    navigate('/learner-dashboard');
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-left">
          <h2>Create Learner Account</h2>
        </div>

        <div className="login-right">
          <form onSubmit={handleSubmit} className="login-form">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              placeholder="Full name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email:</label>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Password:</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <label>Phone:</label>
            <input
              type="tel"
              name="phone"
              placeholder="Phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            {error && <p className="error-text">{error}</p>}

            <button type="submit">Register</button>

            <p className="login-link">
              Already have an account? <Link to="/login/learner">Login here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LearnerRegister;
