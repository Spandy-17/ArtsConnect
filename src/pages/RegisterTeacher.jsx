// src/pages/RegisterTeacher.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaMapMarkerAlt, FaMusic, FaClock, FaSpinner } from 'react-icons/fa';
import { useUser } from '../App';
import { motion } from 'framer-motion';
import './RegisterTeacher.css';

const RegisterTeacher = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    photo: '',
    password: '',
    city: '',
    travelRadius: 5,
    skill: '',
    subcategory: '',
    experience: 1,
    hourlyRate: 500,
    availability: {
      monday: { available: false, timeSlots: [] },
      tuesday: { available: false, timeSlots: [] },
      wednesday: { available: false, timeSlots: [] },
      thursday: { available: false, timeSlots: [] },
      friday: { available: false, timeSlots: [] },
      saturday: { available: false, timeSlots: [] },
      sunday: { available: false, timeSlots: [] }
    },
    bio: '',
    qualifications: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const { setUser, teachers, setTeachers } = useUser();
  const navigate = useNavigate();

  const skills = {
    Dance: ['Classical', 'Contemporary', 'Hip Hop', 'Salsa', 'Bharatanatyam', 'Kathak', 'Ballet'],
    Music: ['Vocal', 'Guitar', 'Piano', 'Drums', 'Violin', 'Flute', 'Tabla', 'Harmonium'],
    Yoga: ['Hatha Yoga', 'Vinyasa', 'Ashtanga', 'Yin Yoga', 'Power Yoga', 'Meditation'],
    Art: ['Painting', 'Drawing', 'Sketching', 'Watercolor', 'Digital Art', 'Calligraphy'],
    Fitness: ['Personal Training', 'Aerobics', 'Pilates', 'Zumba', 'Crossfit', 'Martial Arts']
  };

  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Surat', 'Pune', 'Jaipur', 'Lucknow', 'Kanpur'];

  const timeSlots = [
    '6:00 AM - 8:00 AM', '8:00 AM - 10:00 AM', '10:00 AM - 12:00 PM',
    '12:00 PM - 2:00 PM', '2:00 PM - 4:00 PM', '4:00 PM - 6:00 PM',
    '6:00 PM - 8:00 PM', '8:00 PM - 10:00 PM'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAvailabilityChange = (day, checked) => {
    setFormData(prev => ({
      ...prev,
      availability: {
        ...prev.availability,
        [day]: {
          ...prev.availability[day],
          available: checked,
          timeSlots: checked ? prev.availability[day].timeSlots : []
        }
      }
    }));
  };

  const handleTimeSlotChange = (day, timeSlot, checked) => {
    setFormData(prev => ({
      ...prev,
      availability: {
        ...prev.availability,
        [day]: {
          ...prev.availability[day],
          timeSlots: checked
            ? [...prev.availability[day].timeSlots, timeSlot]
            : prev.availability[day].timeSlots.filter(slot => slot !== timeSlot)
        }
      }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const newTeacher = {
        id: Date.now(),
        ...formData,
        rating: 0,
        totalReviews: 0,
        joinedDate: new Date().toISOString(),
        status: 'active'
      };

      const updatedTeachers = [...teachers, newTeacher];
      setTeachers(updatedTeachers);
      setUser({ ...newTeacher, type: 'teacher' });

      localStorage.setItem('teachers', JSON.stringify(updatedTeachers));
      localStorage.setItem('user', JSON.stringify({ ...newTeacher, type: 'teacher' }));

      setIsSubmitting(false);
      navigate('/teacher-dashboard');
    }, 1500);
  };

  return (
    <div className="register-teacher">
      <div className="container">
        <motion.div className="register-header" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1>Join as an Arts Teacher</h1>
          <p>Share your passion and skills with eager learners</p>
        </motion.div>

        <motion.form className="register-form" onSubmit={handleSubmit} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
          <div className="form-sections">

            {/* Personal Info */}
            <div className="form-section">
              <h2><FaUser /> Personal Information</h2>
              <div className="form-grid">
                <label>Full Name *
                  <input className="form-control" type="text" name="name" value={formData.name} onChange={handleInputChange} required />
                </label>
                <label>Email *
                  <input className="form-control" type="email" name="email" value={formData.email} onChange={handleInputChange} required />
                </label>
                <label>Phone Number *
                  <input className="form-control" type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required />
                </label>
                <label>Photo URL
                  <input className="form-control" type="url" name="photo" value={formData.photo} onChange={handleInputChange} />
                </label>
                <label>Password *
                  <input className="form-control" type="password" name="password" value={formData.password} onChange={handleInputChange} required />
                </label>
              </div>
            </div>

            {/* Location */}
            <div className="form-section">
              <h2><FaMapMarkerAlt /> Location & Travel</h2>
              <div className="form-grid">
                <label>City *
                  <select className="form-control form-select" name="city" value={formData.city} onChange={handleInputChange} required>
                    <option value="">Select City</option>
                    {cities.map(city => <option key={city} value={city}>{city}</option>)}
                  </select>
                </label>
                <label>Travel Radius (in km) *
                  <input className="form-control" type="number" name="travelRadius" value={formData.travelRadius} onChange={handleInputChange} min="1" max="50" required />
                </label>
              </div>
            </div>

            {/* Skills */}
            <div className="form-section">
              <h2><FaMusic /> Skills & Experience</h2>
              <div className="form-grid">
                <label>Main Skill *
                  <select className="form-control form-select" name="skill" value={formData.skill} onChange={handleInputChange} required>
                    <option value="">Select Skill</option>
                    {Object.keys(skills).map(skill => <option key={skill} value={skill}>{skill}</option>)}
                  </select>
                </label>
                <label>Subcategory *
                  <select className="form-control form-select" name="subcategory" value={formData.subcategory} onChange={handleInputChange} required disabled={!formData.skill}>
                    <option value="">Select Subcategory</option>
                    {formData.skill && skills[formData.skill].map(sub => <option key={sub} value={sub}>{sub}</option>)}
                  </select>
                </label>
                <label>Years of Experience *
                  <input className="form-control" type="number" name="experience" value={formData.experience} onChange={handleInputChange} min="1" max="50" required />
                </label>
                <label>Hourly Rate (₹) *
                  <input className="form-control" type="number" name="hourlyRate" value={formData.hourlyRate} onChange={handleInputChange} min="100" max="10000" required />
                </label>
              </div>
            </div>

            {/* Availability */}
            <div className="form-section">
              <h2><FaClock /> Availability</h2>
              <div className="availability-grid">
                {Object.keys(formData.availability).map(day => (
                  <div key={day} className="day-availability">
                    <label className="day-checkbox">
                      <input type="checkbox" checked={formData.availability[day].available} onChange={(e) => handleAvailabilityChange(day, e.target.checked)} />
                      <span className="day-name">{day.charAt(0).toUpperCase() + day.slice(1)}</span>
                    </label>
                    {formData.availability[day].available && (
                      <div className="time-slots">
                        {timeSlots.map(slot => (
                          <label key={slot} className="time-slot">
                            <input type="checkbox" checked={formData.availability[day].timeSlots.includes(slot)} onChange={(e) => handleTimeSlotChange(day, slot, e.target.checked)} />
                            <span>{slot}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Bio & Qualifications */}
            <div className="form-section">
              <h2>About You</h2>
              <label>Short Bio
                <textarea className="form-control" name="bio" value={formData.bio} onChange={handleInputChange} rows="3" />
              </label>
              <label>Qualifications
                <textarea className="form-control" name="qualifications" value={formData.qualifications} onChange={handleInputChange} rows="3" />
              </label>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-lg" disabled={isSubmitting}>
              {isSubmitting ? (<><FaSpinner className="spinner" /> Creating Profile...</>) : (<><FaUser /> Create Teacher Profile</>)}
            </button>
          </div>
        </motion.form>
      </div>
    </div>
  );
};

export default RegisterTeacher;
