import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaMapMarkerAlt, FaMusic, FaSpinner, FaLock } from 'react-icons/fa';
import { useUser } from '../App';
import { motion } from 'framer-motion';
import './RegisterLearner.css';

const RegisterLearner = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    password: '', // ✅ Added password field
    interests: [],
    learningGoals: '',
    experience: 'beginner',
    preferredTimeSlots: [],
    budget: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const { setUser } = useUser();
  const navigate = useNavigate();

  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Surat', 'Pune', 'Jaipur', 'Lucknow', 'Kanpur'];
  const skillOptions = ['Dance', 'Music', 'Yoga', 'Art', 'Fitness', 'Photography', 'Acting', 'Writing', 'Cooking', 'Crafts'];
  const timeSlots = ['Morning (6 AM - 12 PM)', 'Afternoon (12 PM - 6 PM)', 'Evening (6 PM - 10 PM)', 'Weekend Only', 'Flexible'];
  const experienceLevels = [
    { value: 'beginner', label: 'Beginner - Just starting out' },
    { value: 'intermediate', label: 'Intermediate - Some experience' },
    { value: 'advanced', label: 'Advanced - Looking to refine skills' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleInterestChange = (interest, checked) => {
    setFormData(prev => ({
      ...prev,
      interests: checked
        ? [...prev.interests, interest]
        : prev.interests.filter(i => i !== interest)
    }));
  };

  const handleTimeSlotChange = (timeSlot, checked) => {
    setFormData(prev => ({
      ...prev,
      preferredTimeSlots: checked
        ? [...prev.preferredTimeSlots, timeSlot]
        : prev.preferredTimeSlots.filter(t => t !== timeSlot)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const newLearner = {
      id: Date.now(),
      ...formData,
      joinedDate: new Date().toISOString(),
      status: 'active',
      bookings: [],
      reviews: []
    };

    const existing = JSON.parse(localStorage.getItem('learners')) || [];
    existing.push(newLearner);
    localStorage.setItem('learners', JSON.stringify(existing));

    setUser({ ...newLearner, type: 'learner' });
    setIsSubmitting(false);
    navigate('/learner-dashboard');
  };

  return (
    <div className="register-learner">
      <div className="container">
        <motion.div className="register-header" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1>Join as a Learner</h1>
          <p>Start your arts learning journey with passionate local teachers</p>
        </motion.div>

        <motion.form className="register-form" onSubmit={handleSubmit} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
          <div className="form-sections">
            {/* Personal Information */}
            <div className="form-section">
              <h2><FaUser /> Personal Information</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="form-control" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="form-control" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number *</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="form-control" required />
                </div>
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <select name="city" value={formData.city} onChange={handleInputChange} className="form-control form-select" required>
                    <option value="">Select City</option>
                    {cities.map(city => <option key={city} value={city}>{city}</option>)}
                  </select>
                </div>

                {/* ✅ Password Field */}
                <div className="form-group">
                  <label className="form-label">Password *</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="form-control"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Learning Interests */}
            <div className="form-section">
              <h2><FaMusic /> Learning Interests</h2>
              <div className="form-group">
                <label className="form-label">What would you like to learn? (Select all that apply)</label>
                <div className="interests-grid">
                  {skillOptions.map(skill => (
                    <label key={skill} className="interest-checkbox">
                      <input type="checkbox" checked={formData.interests.includes(skill)} onChange={(e) => handleInterestChange(skill, e.target.checked)} />
                      <span className="checkmark"></span>
                      <span className="interest-label">{skill}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Experience Level</label>
                <div className="experience-options">
                  {experienceLevels.map(level => (
                    <label key={level.value} className="experience-option">
                      <input type="radio" name="experience" value={level.value} checked={formData.experience === level.value} onChange={handleInputChange} />
                      <span className="radio-mark"></span>
                      <div className="experience-content">
                        <div className="experience-title">{level.label}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Learning Goals</label>
                <textarea name="learningGoals" value={formData.learningGoals} onChange={handleInputChange} className="form-control" rows="4" placeholder="What do you hope to achieve? Any specific goals or areas you'd like to focus on?" />
              </div>
            </div>

            {/* Preferences */}
            <div className="form-section">
              <h2><FaMapMarkerAlt /> Learning Preferences</h2>
              <div className="form-group">
                <label className="form-label">Preferred Time Slots</label>
                <div className="time-slots-grid">
                  {timeSlots.map(slot => (
                    <label key={slot} className="time-slot-checkbox">
                      <input type="checkbox" checked={formData.preferredTimeSlots.includes(slot)} onChange={(e) => handleTimeSlotChange(slot, e.target.checked)} />
                      <span className="checkmark"></span>
                      <span className="slot-label">{slot}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Budget Range (per hour)</label>
                <select name="budget" value={formData.budget} onChange={handleInputChange} className="form-control form-select">
                  <option value="">Select Budget Range</option>
                  <option value="under-500">Under ₹500</option>
                  <option value="500-1000">₹500 - ₹1000</option>
                  <option value="1000-2000">₹1000 - ₹2000</option>
                  <option value="2000-3000">₹2000 - ₹3000</option>
                  <option value="above-3000">Above ₹3000</option>
                  <option value="flexible">Flexible</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-lg" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <FaSpinner className="spinner" />
                  Creating Account...
                </>
              ) : (
                <>
                  <FaUser />
                  Create Learner Account
                </>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </div>
  );
};

export default RegisterLearner;
