import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaCalendar, FaClock, FaMapMarkerAlt, FaDollarSign } from 'react-icons/fa';
import { motion } from 'framer-motion';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useUser } from '../App';
import './BookingPage.css';

const BookingPage = () => {
  const { teacherId } = useParams();
  const navigate = useNavigate();
  const { user, teachers, bookings, setBookings } = useUser();

  const [teacher, setTeacher] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [duration, setDuration] = useState(0);
  const [amount, setAmount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
    '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'
  ];

  useEffect(() => {
    const foundTeacher = teachers.find(t => t.id === parseInt(teacherId));
    setTeacher(foundTeacher || null);
  }, [teacherId, teachers]);

  useEffect(() => {
    if (startTime && endTime && selectedDate) {
      const start = new Date(`${selectedDate.toDateString()} ${startTime}`);
      const end = new Date(`${selectedDate.toDateString()} ${endTime}`);
      const diff = (end - start) / (1000 * 60); // in minutes
      if (diff > 0) {
        setDuration(diff);
        const calculatedAmount = Math.ceil((diff / 60) * teacher.hourlyRate);
        setAmount(calculatedAmount);
      } else {
        setDuration(0);
        setAmount(0);
      }
    }
  }, [startTime, endTime, selectedDate, teacher]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user || user.type !== 'learner') {
      alert('Please register as a learner to book sessions');
      navigate('/register/learner');
      return;
    }

    if (!selectedDate || !startTime || !endTime || !location || duration <= 0 || amount <= 0) {
      alert('Please fill all fields with valid session timing.');
      return;
    }

    setIsSubmitting(true);

    const newBooking = {
      id: Date.now(),
      teacherId: parseInt(teacherId),
      teacherName: teacher.name,
      teacherPhoto: teacher.photo,
      skill: teacher.skill,
      subcategory: teacher.subcategory,
      hourlyRate: teacher.hourlyRate,
      date: selectedDate.toLocaleDateString(),
      time: `${startTime} - ${endTime}`,
      location,
      notes,
      startTime: new Date(`${selectedDate.toDateString()} ${startTime}`).toISOString(),
      endTime: new Date(`${selectedDate.toDateString()} ${endTime}`).toISOString(),
      duration,
      totalAmount: amount,
      status: 'confirmed',
      paid: false,
      reviewed: false
    };

    setTimeout(() => {
      setBookings(prev => [...prev, newBooking]);
      setIsSubmitting(false);
      navigate(`/payment?bookingId=${newBooking.id}&amount=${amount}&duration=${duration}`);
    }, 1000);
  };

  if (!teacher) {
    return (
      <div className="booking-error">
        <div className="container">
          <h2>Teacher Not Found</h2>
          <p>The teacher you're trying to book doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="container">
        <motion.div className="booking-header" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1>Book a Session</h1>
          <p>Schedule your learning session with {teacher.name}</p>
        </motion.div>

        <div className="booking-content">
          {/* Teacher Card */}
          <motion.div className="teacher-summary" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <div className="teacher-card">
              <img src={teacher.photo} alt={teacher.name} />
              <div className="teacher-info">
                <h3>{teacher.name}</h3>
                <p>{teacher.skill} - {teacher.subcategory}</p>
                <div className="teacher-details">
                  <div className="detail-item"><FaMapMarkerAlt /><span>{teacher.city || 'N/A'}</span></div>
                  <div className="detail-item"><FaClock /><span>{teacher.experience || 1} years</span></div>
                  <div className="detail-item"><FaDollarSign /><span>₹{teacher.hourlyRate}/hour</span></div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Booking Form */}
          <motion.form className="booking-form" onSubmit={handleSubmit} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
            <h2>Session Details</h2>

            <div className="form-group">
              <label><FaCalendar /> Select Date *</label>
              <DatePicker
                selected={selectedDate}
                onChange={setSelectedDate}
                className="form-control"
                placeholderText="Choose a date"
                minDate={new Date()}
                dateFormat="dd/MM/yyyy"
                required
              />
            </div>

            <div className="form-group">
              <label><FaClock /> Start Time *</label>
              <select value={startTime} onChange={(e) => setStartTime(e.target.value)} className="form-control" required>
                <option value="">Select start time</option>
                {timeSlots.map(time => <option key={time} value={time}>{time}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label><FaClock /> End Time *</label>
              <select value={endTime} onChange={(e) => setEndTime(e.target.value)} className="form-control" required>
                <option value="">Select end time</option>
                {timeSlots.map(time => <option key={time} value={time}>{time}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label><FaMapMarkerAlt /> Session Location *</label>
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="form-control"
                placeholder="Enter address or venue"
                required
              />
            </div>

            <div className="form-group">
              <label>Additional Notes</label>
              <textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                className="form-control"
                rows="4"
                placeholder="Any special requests or goals?"
              ></textarea>
            </div>

            <div className="booking-summary">
              <h3>Booking Summary</h3>
              <div className="summary-item"><span>Teacher:</span><span>{teacher.name}</span></div>
              <div className="summary-item"><span>Skill:</span><span>{teacher.skill} - {teacher.subcategory}</span></div>
              <div className="summary-item"><span>Rate:</span><span>₹{teacher.hourlyRate}/hour</span></div>
              {selectedDate && <div className="summary-item"><span>Date:</span><span>{selectedDate.toLocaleDateString()}</span></div>}
              {startTime && endTime && (
                <>
                  <div className="summary-item"><span>Time:</span><span>{startTime} - {endTime}</span></div>
                  <div className="summary-item"><span>Duration:</span><span>{duration} minutes</span></div>
                  <div className="summary-item"><span>Amount:</span><span>₹{amount}</span></div>
                </>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-lg" disabled={isSubmitting}>
              {isSubmitting ? 'Booking...' : 'Confirm Booking & Pay'}
            </button>
          </motion.form>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
