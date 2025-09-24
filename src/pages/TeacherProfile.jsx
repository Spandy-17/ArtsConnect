import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaStar, FaMapMarkerAlt, FaClock, FaDollarSign, FaUser, FaCalendar } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useUser } from '../App';
import './TeacherProfile.css';

const TeacherProfile = () => {
  const { id } = useParams();
  const { teachers, reviews } = useUser();
  const [teacher, setTeacher] = useState(null);
  const [teacherReviews, setTeacherReviews] = useState([]);

  // Sample reviews data
  const sampleReviews = [
    {
      id: 1,
      teacherId: parseInt(id),
      studentName: 'Sarah Johnson',
      rating: 5,
      comment: 'Excellent teacher! Very patient and knowledgeable.',
      date: '2024-01-10'
    },
    {
      id: 2,
      teacherId: parseInt(id),
      studentName: 'Mike Chen',
      rating: 4,
      comment: 'Great learning experience. Highly recommended!',
      date: '2024-01-05'
    }
  ];

  useEffect(() => {
    const foundTeacher = teachers.find(t => t.id === parseInt(id));
    if (foundTeacher) {
      setTeacher(foundTeacher);
    }
    
    // Set sample reviews if no reviews exist
    if (reviews.length === 0) {
      setTeacherReviews(sampleReviews);
    } else {
      setTeacherReviews(reviews.filter(r => r.teacherId === parseInt(id)));
    }
  }, [id, teachers, reviews]);

  if (!teacher) {
    return (
      <div className="teacher-profile-error">
        <div className="container">
          <h2>Teacher Not Found</h2>
          <p>The teacher you're looking for doesn't exist.</p>
          <Link to="/browse" className="btn btn-primary">
            Browse Teachers
          </Link>
        </div>
      </div>
    );
  }

  const averageRating = teacherReviews.length > 0 
    ? (teacherReviews.reduce((sum, review) => sum + review.rating, 0) / teacherReviews.length).toFixed(1)
    : 0;

  return (
    <div className="teacher-profile">
      <div className="container">
        <motion.div 
          className="profile-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="profile-photo">
            <img src={teacher.photo || 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'} alt={teacher.name} />
            <div className="rating-badge">
              <FaStar />
              <span>{averageRating}</span>
            </div>
          </div>
          <div className="profile-info">
            <h1>{teacher.name}</h1>
            <p className="skill-category">{teacher.skill} - {teacher.subcategory}</p>
            <div className="profile-details">
              <div className="detail-item">
                <FaMapMarkerAlt />
                <span>{teacher.city}</span>
              </div>
              <div className="detail-item">
                <FaClock />
                <span>{teacher.experience} years experience</span>
              </div>
              <div className="detail-item">
                <FaDollarSign />
                <span>₹{teacher.hourlyRate}/hour</span>
              </div>
              <div className="detail-item">
                <FaStar />
                <span>{teacherReviews.length} reviews</span>
              </div>
            </div>
            <div className="profile-actions">
              <Link 
                to={`/book/${teacher.id}`} 
                className="btn btn-primary btn-lg"
              >
                <FaCalendar />
                Book Session
              </Link>
            </div>
          </div>
        </motion.div>

        <div className="profile-content">
          <motion.div 
            className="profile-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2>About</h2>
            <p>{teacher.bio || 'Passionate teacher dedicated to sharing knowledge and helping students achieve their goals.'}</p>
          </motion.div>

          <motion.div 
            className="profile-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2>Qualifications</h2>
            <p>{teacher.qualifications || 'Certified instructor with extensive training and experience in the field.'}</p>
          </motion.div>

          <motion.div 
            className="profile-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2>Reviews ({teacherReviews.length})</h2>
            <div className="reviews-grid">
              {teacherReviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  className="review-card"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="review-header">
                    <div className="reviewer-info">
                      <FaUser />
                      <span>{review.studentName}</span>
                    </div>
                    <div className="review-rating">
                      {[...Array(review.rating)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                  </div>
                  <p className="review-comment">{review.comment}</p>
                  <span className="review-date">{review.date}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TeacherProfile;