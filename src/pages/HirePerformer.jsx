import { useState } from 'react';
import { FaMusic, FaCalendar, FaMapMarkerAlt, FaSpinner } from 'react-icons/fa';
import { motion } from 'framer-motion';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './HirePerformer.css';

const HirePerformer = () => {
  const [formData, setFormData] = useState({
    eventType: '',
    skill: '',
    subcategory: '',
    eventDate: null,
    eventTime: '',
    duration: '',
    location: '',
    city: '',
    budget: '',
    guestCount: '',
    description: '',
    contactName: '',
    contactEmail: '',
    contactPhone: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const eventTypes = ['Wedding', 'Birthday Party', 'Corporate Event', 'Festival', 'Anniversary', 'Engagement', 'Cultural Event', 'Private Party'];

  const skills = {
    'Dance': ['Classical', 'Contemporary', 'Hip Hop', 'Salsa', 'Bharatanatyam', 'Kathak', 'Folk Dance'],
    'Music': ['Live Band', 'Solo Singer', 'DJ', 'Classical Music', 'Folk Music', 'Instrumental'],
    'Entertainment': ['Stand-up Comedy', 'Magic Show', 'Puppet Show', 'Mime Artist', 'Storytelling'],
    'Art': ['Live Painting', 'Caricature', 'Henna Artist', 'Face Painting', 'Sculpture Demo']
  };

  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Surat', 'Pune', 'Jaipur', 'Lucknow', 'Kanpur'];

  const budgetRanges = ['Under ₹5,000', '₹5,000 - ₹10,000', '₹10,000 - ₹25,000', '₹25,000 - ₹50,000', '₹50,000 - ₹1,00,000', 'Above ₹1,00,000'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDateChange = (date) => {
    setFormData(prev => ({
      ...prev,
      eventDate: date
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="hire-success">
        <div className="container">
          <motion.div className="success-content" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
            <div className="success-icon">🎉</div>
            <h1>Request Submitted Successfully!</h1>
            <p>Your performer hiring request has been sent to relevant artists in your area.</p>
            <div className="success-details">
              <div className="detail-item"><strong>Event:</strong> {formData.eventType}</div>
              <div className="detail-item"><strong>Performance:</strong> {formData.skill} - {formData.subcategory}</div>
              <div className="detail-item"><strong>Date:</strong> {formData.eventDate?.toLocaleDateString()}</div>
              <div className="detail-item"><strong>Location:</strong> {formData.city}</div>
            </div>
            <p className="next-steps">
              Performers will contact you directly within 24 hours with their availability and quotes.
            </p>
            <button className="btn btn-primary btn-lg" onClick={() => window.location.href = '/'}>
              Back to Home
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="hire-performer">
      <div className="container">
        <motion.div className="hire-header" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1>Hire a Performer</h1>
          <p>Book talented artists for your special events and celebrations</p>
        </motion.div>

        <motion.form className="hire-form" onSubmit={handleSubmit} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
          <div className="form-sections">
            <div className="form-section">
              <h2><FaCalendar /> Event Details</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Event Type *</label>
                  <select name="eventType" value={formData.eventType} onChange={handleInputChange} className="form-control form-select" required>
                    <option value="">Select Event Type</option>
                    {eventTypes.map(type => <option key={type} value={type}>{type}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Guest Count</label>
                  <input type="number" name="guestCount" value={formData.guestCount} onChange={handleInputChange} className="form-control" placeholder="e.g., 100" />
                </div>
                <div className="form-group">
                  <label className="form-label">Event Date *</label>
                  <DatePicker selected={formData.eventDate} onChange={handleDateChange} className="form-control" placeholderText="Select date" minDate={new Date()} dateFormat="dd/MM/yyyy" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Event Time *</label>
                  <input type="time" name="eventTime" value={formData.eventTime} onChange={handleInputChange} className="form-control" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Performance Duration *</label>
                  <select name="duration" value={formData.duration} onChange={handleInputChange} className="form-control form-select" required>
                    <option value="">Select Duration</option>
                    <option value="30-minutes">30 minutes</option>
                    <option value="1-hour">1 hour</option>
                    <option value="1.5-hours">1.5 hours</option>
                    <option value="2-hours">2 hours</option>
                    <option value="3-hours">3 hours</option>
                    <option value="4-hours">4+ hours</option>
                    <option value="full-day">Full day</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2><FaMusic /> Performance Requirements</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Performance Category *</label>
                  <select name="skill" value={formData.skill} onChange={handleInputChange} className="form-control form-select" required>
                    <option value="">Select Category</option>
                    {Object.keys(skills).map(skill => <option key={skill} value={skill}>{skill}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Specific Performance Type *</label>
                  <select
                    name="subcategory"
                    value={formData.subcategory}
                    onChange={handleInputChange}
                    className="form-control form-select"
                    required
                    disabled={!formData.skill}
                  >
                    <option value="">Select Performance Type</option>
                    {formData.skill && skills[formData.skill].map(sub => (
                      <option key={sub} value={sub}>{sub}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Budget Range *</label>
                  <select name="budget" value={formData.budget} onChange={handleInputChange} className="form-control form-select" required>
                    <option value="">Select Budget Range</option>
                    {budgetRanges.map(range => <option key={range} value={range}>{range}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Additional Requirements</label>
                <textarea name="description" value={formData.description} onChange={handleInputChange} className="form-control" rows="4" placeholder="Describe specific needs or preferences..." />
              </div>
            </div>

            <div className="form-section">
              <h2><FaMapMarkerAlt /> Event Location</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <select name="city" value={formData.city} onChange={handleInputChange} className="form-control form-select" required>
                    <option value="">Select City</option>
                    {cities.map(city => <option key={city} value={city}>{city}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Venue/Address *</label>
                  <input type="text" name="location" value={formData.location} onChange={handleInputChange} className="form-control" placeholder="Enter venue name or address" required />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2>Contact Information</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Contact Name *</label>
                  <input type="text" name="contactName" value={formData.contactName} onChange={handleInputChange} className="form-control" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input type="email" name="contactEmail" value={formData.contactEmail} onChange={handleInputChange} className="form-control" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number *</label>
                  <input type="tel" name="contactPhone" value={formData.contactPhone} onChange={handleInputChange} className="form-control" required />
                </div>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-lg" disabled={isSubmitting}>
              {isSubmitting ? <><FaSpinner className="spinner" /> Submitting...</> : <>Submit Performer Request</>}
            </button>
          </div>
        </motion.form>
      </div>
    </div>
  );
};

export default HirePerformer;
