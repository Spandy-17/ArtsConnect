import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaCalendar, FaUser, FaSearch, FaDollarSign } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useUser } from '../App';
import './LearnerDashboard.css';

const LearnerDashboard = () => {
  const { user, bookings, setBookings } = useUser();

  const upcomingBookings = bookings.filter(b => b.status === 'confirmed');
  const completedBookings = bookings.filter(b => b.status === 'completed');

  const markSessionCompleted = (booking) => {
    const updatedBooking = {
      ...booking,
      status: 'completed',
      completedAt: new Date().toISOString()
    };

    setBookings(prev =>
      prev.map(b => b.id === booking.id ? updatedBooking : b)
    );
  };

  if (!user || user.type !== 'learner') {
    return (
      <div className="dashboard-error">
        <h2>Access Denied</h2>
        <p>Please log in as a learner to access this dashboard.</p>
        <Link to="/register/learner" className="btn btn-primary">Register as Learner</Link>
      </div>
    );
  }

  return (
    <div className="learner-dashboard">
      <div className="container">
        <motion.div className="dashboard-header" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="header-content">
            <h1>Welcome back, {user.name}!</h1>
            <p>Manage your learning sessions and track your progress</p>
            <Link to="/browse" className="btn btn-find-teachers">
              <FaSearch /> Find & Hire Teachers
            </Link>
          </div>
          <div className="header-stats">
            <div className="stat-card"><div className="stat-number">{bookings.length}</div><div className="stat-label">Total Sessions</div></div>
            <div className="stat-card"><div className="stat-number">{completedBookings.length}</div><div className="stat-label">Completed</div></div>
            <div className="stat-card"><div className="stat-number">{upcomingBookings.length}</div><div className="stat-label">Upcoming</div></div>
          </div>
        </motion.div>

        {/* Upcoming */}
        {upcomingBookings.length > 0 && (
          <motion.div className="dashboard-section" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <h2>Upcoming Sessions</h2>
            <div className="bookings-grid">
              {upcomingBookings.map((booking, index) => (
                <motion.div key={booking.id} className="booking-card upcoming" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }}>
                  <div className="booking-header">
                    <div className="teacher-info">
                      <img src={booking.teacherPhoto} alt={booking.teacherName} />
                      <div><h3>{booking.teacherName}</h3><p>{booking.skill} - {booking.subcategory}</p></div>
                    </div>
                    <div className="booking-status confirmed">Confirmed</div>
                  </div>
                  <div className="booking-details">
                    <div className="detail-item"><FaCalendar /> {booking.date} at {booking.time}</div>
                    <div className="detail-item"><FaDollarSign /> ₹{booking.hourlyRate}/hour</div>
                  </div>
                  <div className="booking-actions">
                    <button className="btn btn-success" onClick={() => markSessionCompleted(booking)}>Mark as Completed</button>
                    <Link to={`/teacher/${booking.teacherId}`} className="btn btn-outline"><FaUser /> View Teacher</Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Completed */}
        {completedBookings.length > 0 && (
          <motion.div className="dashboard-section" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
            <h2>Completed Sessions</h2>
            <div className="bookings-grid">
              {completedBookings.map((booking, index) => (
                <motion.div key={booking.id} className="booking-card completed" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }}>
                  <div className="booking-header">
                    <div className="teacher-info">
                      <img src={booking.teacherPhoto} alt={booking.teacherName} />
                      <div><h3>{booking.teacherName}</h3><p>{booking.skill} - {booking.subcategory}</p></div>
                    </div>
                    <div className="booking-status completed">Completed</div>
                  </div>
                  <div className="booking-details">
                    <div className="detail-item"><FaCalendar /> {booking.date} at {booking.time}</div>
                    <div className="detail-item"><FaDollarSign /> ₹{booking.hourlyRate} paid</div>
                  </div>
                  <div className="booking-actions">
                    {!booking.reviewed && (
                      <Link to={`/reviews?teacherId=${booking.teacherId}&bookingId=${booking.id}`} className="btn btn-primary">
                        <FaStar /> Write Review
                      </Link>
                    )}
                    <Link to={`/teacher/${booking.teacherId}`} className="btn btn-outline"><FaUser /> View Teacher</Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default LearnerDashboard;
