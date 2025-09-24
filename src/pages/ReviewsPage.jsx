import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { FaStar, FaUser, FaSpinner } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useUser } from '../App';
import './ReviewsPage.css';

const ReviewsPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, teachers, bookings, setBookings, reviews, setReviews } = useUser();
  
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [teacher, setTeacher] = useState(null);
  const [booking, setBooking] = useState(null);

  const teacherId = searchParams.get('teacherId');
  const bookingId = searchParams.get('bookingId');

  useEffect(() => {
    if (teacherId) {
      const foundTeacher = teachers.find(t => t.id === parseInt(teacherId));
      setTeacher(foundTeacher);
    }

    if (bookingId) {
      const foundBooking = bookings.find(b => b.id === parseInt(bookingId));
      setBooking(foundBooking);
    }
  }, [teacherId, bookingId, teachers, bookings]);

  const handleStarClick = (starRating) => {
    setRating(starRating);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user || user.type !== 'learner') {
      alert('Please log in as a learner to submit reviews');
      navigate('/register/learner');
      return;
    }

    if (rating === 0) {
      alert('Please select a rating');
      return;
    }

    setIsSubmitting(true);

    // Create new review
    const newReview = {
      id: Date.now(),
      teacherId: parseInt(teacherId),
      bookingId: bookingId ? parseInt(bookingId) : null,
      studentName: user.name,
      rating,
      comment,
      date: new Date().toLocaleDateString()
    };

    // Simulate API call
    setTimeout(() => {
      setReviews([...reviews, newReview]);
      
      // Mark booking as reviewed if bookingId exists
      if (bookingId) {
        setBookings(prev => prev.map(b => 
          b.id === parseInt(bookingId) 
            ? { ...b, reviewed: true }
            : b
        ));
      }

      setIsSubmitting(false);
      navigate('/learner-dashboard');
    }, 2000);
  };

  if (!teacher) {
    return (
      <div className="reviews-error">
        <div className="container">
          <h2>Teacher Not Found</h2>
          <p>Unable to find the teacher you want to review.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="reviews-page">
      <div className="container">
        <motion.div 
          className="reviews-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Write a Review</h1>
          <p>Share your experience with {teacher.name}</p>
        </motion.div>

        <div className="reviews-content">
          <motion.div 
            className="teacher-summary"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="teacher-card">
              <img src={teacher.photo || 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'} alt={teacher.name} />
              <div className="teacher-info">
                <h3>{teacher.name}</h3>
                <p>{teacher.skill} - {teacher.subcategory}</p>
                <div className="teacher-details">
                  <span>{teacher.city}</span>
                  <span>{teacher.experience} years experience</span>
                </div>
              </div>
            </div>
            
            {booking && (
              <div className="session-summary">
                <h4>Session Details</h4>
                <div className="session-info">
                  <div className="info-item">
                    <span>Date:</span>
                    <span>{booking.date}</span>
                  </div>
                  <div className="info-item">
                    <span>Duration:</span>
                    <span>{booking.duration} minutes</span>
                  </div>
                  <div className="info-item">
                    <span>Amount:</span>
                    <span>₹{booking.totalAmount}</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          <motion.form 
            className="review-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2>Your Review</h2>
            
            <div className="form-group">
              <label className="form-label">Rating *</label>
              <div className="star-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`star ${star <= rating ? 'active' : ''}`}
                    onClick={() => handleStarClick(star)}
                  >
                    <FaStar />
                  </button>
                ))}
              </div>
              <div className="rating-labels">
                <span className={rating === 1 ? 'active' : ''}>Poor</span>
                <span className={rating === 2 ? 'active' : ''}>Fair</span>
                <span className={rating === 3 ? 'active' : ''}>Good</span>
                <span className={rating === 4 ? 'active' : ''}>Very Good</span>
                <span className={rating === 5 ? 'active' : ''}>Excellent</span>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Your Review</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="form-control"
                rows="6"
                placeholder="Share your experience with this teacher. What did you like? How was the teaching style? Would you recommend them to others?"
                required
              ></textarea>
            </div>

            <div className="review-guidelines">
              <h4>Review Guidelines</h4>
              <ul>
                <li>Be honest and constructive in your feedback</li>
                <li>Focus on the teaching quality and experience</li>
                <li>Avoid personal attacks or inappropriate language</li>
                <li>Help other learners make informed decisions</li>
              </ul>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary btn-lg"
              disabled={isSubmitting || rating === 0}
            >
              {isSubmitting ? (
                <>
                  <FaSpinner className="spinner" />
                  Submitting Review...
                </>
              ) : (
                <>
                  <FaStar />
                  Submit Review
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </div>
  );
};

export default ReviewsPage;