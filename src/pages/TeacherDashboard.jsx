import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaCheck, FaTimes, FaCalendar, FaClock, FaDollarSign, FaUser } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useUser } from '../App';
import './TeacherDashboard.css';

const TeacherDashboard = () => {
  const { user, bookings, setBookings } = useUser();
  const [requests, setRequests] = useState([]);

  // Sample Requests
  const sampleRequests = [
    {
      id: 1,
      studentName: 'Sarah Johnson',
      studentPhoto: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      skill: user?.skill || 'Dance',
      date: '2024-01-25',
      time: '10:00 AM',
      location: 'Mumbai',
      notes: 'Looking to learn basic steps',
      status: 'pending'
    },
    {
      id: 2,
      studentName: 'Mike Chen',
      studentPhoto: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
      skill: user?.skill || 'Music',
      date: '2024-01-28',
      time: '2:00 PM',
      location: 'Delhi',
      notes: 'Intermediate level, want to improve technique',
      status: 'pending'
    }
  ];

  // Load sample requests & existing bookings on first render
  useEffect(() => {
    setRequests(sampleRequests);

    const stored = localStorage.getItem('bookings');
    if (stored) {
      setBookings(JSON.parse(stored));
    }
  }, []);

  const saveBookings = (updated) => {
    setBookings(updated);
    localStorage.setItem('bookings', JSON.stringify(updated));
  };

  const handleAcceptRequest = (requestId) => {
    const request = requests.find(r => r.id === requestId);
    if (request && user) {
      const newBooking = {
        id: Date.now(),
        teacherId: user.id,
        teacherName: user.name,
        teacherPhoto: user.photo,
        skill: request.skill,
        subcategory: user.subcategory,
        hourlyRate: user.hourlyRate,
        date: request.date,
        time: request.time,
        location: request.location,
        notes: request.notes,
        status: 'confirmed',
        studentName: request.studentName,
        startTime: null,
        endTime: null,
        duration: 0,
        totalAmount: 0,
        paid: false,
        reviewed: false
      };

      const updatedBookings = [...bookings, newBooking];
      saveBookings(updatedBookings);
      setRequests(prev => prev.filter(r => r.id !== requestId));
    }
  };

  const handleDeclineRequest = (requestId) => {
    setRequests(prev => prev.filter(r => r.id !== requestId));
  };

  const myBookings = bookings.filter(b => b.teacherId === user?.id);
  const upcomingBookings = myBookings.filter(b => b.status === 'confirmed');
  const completedBookings = myBookings.filter(b => b.status === 'completed');

  if (!user || user.type !== 'teacher') {
    return (
      <div className="dashboard-error">
        <h2>Access Denied</h2>
        <p>Please log in as a teacher to access this dashboard.</p>
        <Link to="/login/teacher" className="btn btn-primary">Login as Teacher</Link>
      </div>
    );
  }

  return (
    <div className="teacher-dashboard">
      <div className="container">
        <motion.div className="dashboard-header" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="header-content">
            <h1>Welcome back, {user.name}!</h1>
            <p>Manage your teaching sessions and student requests</p>
          </div>
          <div className="header-stats">
            <div className="stat-card"><div className="stat-number">{requests.length}</div><div className="stat-label">Pending Requests</div></div>
            <div className="stat-card"><div className="stat-number">{upcomingBookings.length}</div><div className="stat-label">Upcoming Sessions</div></div>
            <div className="stat-card"><div className="stat-number">{completedBookings.length}</div><div className="stat-label">Completed</div></div>
          </div>
        </motion.div>

        {/* Pending Requests */}
        {requests.length > 0 && (
          <motion.div className="dashboard-section" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <h2>Pending Requests</h2>
            <div className="requests-grid">
              {requests.map((request, index) => (
                <motion.div key={request.id} className="request-card" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }}>
                  <div className="request-header">
                    <div className="student-info">
                      <img src={request.studentPhoto} alt={request.studentName} />
                      <div>
                        <h3>{request.studentName}</h3>
                        <p>Wants to learn {request.skill}</p>
                      </div>
                    </div>
                    <div className="request-status pending">Pending</div>
                  </div>
                  <div className="request-details">
                    <div className="detail-item"><FaCalendar /> <span>{request.date} at {request.time}</span></div>
                    <div className="detail-item"><FaUser /> <span>{request.location}</span></div>
                    <div className="detail-item"><FaDollarSign /> <span>₹{user.hourlyRate}/hour</span></div>
                  </div>
                  {request.notes && <div className="request-notes"><strong>Notes:</strong> {request.notes}</div>}
                  <div className="request-actions">
                    <button className="btn btn-success" onClick={() => handleAcceptRequest(request.id)}><FaCheck /> Accept</button>
                    <button className="btn btn-outline" onClick={() => handleDeclineRequest(request.id)}><FaTimes /> Decline</button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Upcoming Bookings */}
        {upcomingBookings.length > 0 && (
          <motion.div className="dashboard-section" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
            <h2>Upcoming Sessions</h2>
            <div className="bookings-grid">
              {upcomingBookings.map((booking, index) => (
                <motion.div key={booking.id} className="booking-card upcoming" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }}>
                  <div className="booking-header">
                    <div className="student-info"><FaUser /><div><h3>{booking.studentName}</h3><p>{booking.skill} - {booking.subcategory}</p></div></div>
                    <div className="booking-status confirmed">Confirmed</div>
                  </div>
                  <div className="booking-details">
                    <div className="detail-item"><FaCalendar /><span>{booking.date} at {booking.time}</span></div>
                    <div className="detail-item"><FaClock /><span>{booking.location}</span></div>
                    <div className="detail-item"><FaDollarSign /><span>₹{booking.hourlyRate}/hour</span></div>
                  </div>
                  {booking.notes && <div className="booking-notes"><strong>Notes:</strong> {booking.notes}</div>}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Completed Bookings */}
        {completedBookings.length > 0 && (
          <motion.div className="dashboard-section" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
            <h2>Completed Sessions</h2>
            <div className="bookings-grid">
              {completedBookings.map((booking, index) => (
                <motion.div key={booking.id} className="booking-card completed" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }}>
                  <div className="booking-header">
                    <div className="student-info"><FaUser /><div><h3>{booking.studentName}</h3><p>{booking.skill} - {booking.subcategory}</p></div></div>
                    <div className="booking-status completed">Completed</div>
                  </div>
                  <div className="booking-details">
                    <div className="detail-item"><FaClock /><span>{booking.duration} minutes</span></div>
                    <div className="detail-item"><FaDollarSign /><span>₹{booking.totalAmount} earned</span></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Empty State */}
        {requests.length === 0 && myBookings.length === 0 && (
          <motion.div className="empty-state" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <h3>No requests or bookings yet</h3>
            <p>Students will find you through the browse page and send booking requests</p>
            <Link to="/browse" className="btn btn-primary btn-lg">View Your Profile</Link>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default TeacherDashboard;
