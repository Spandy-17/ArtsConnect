import React from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaDollarSign } from 'react-icons/fa';
import './BrowseTeachers.css';

const teachers = [
  {
    id: 1,
    name: 'Priya Sharma',
    skill: 'Dance',
    subcategory: 'Bharatanatyam',
    hourlyRate: 800,
    photo: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
  },
  {
    id: 2,
    name: 'Rahul Kumar',
    skill: 'Music',
    subcategory: 'Guitar',
    hourlyRate: 600,
    photo: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
  },
  // Add more teacher profiles here if needed
];

const BrowseTeachers = () => {
  return (
    <div className="browse-teachers">
      <h2>Find and Hire Teachers</h2>
      <div className="teacher-grid">
        {teachers.map((teacher) => (
          <div key={teacher.id} className="teacher-card-complete">
            {/* Teacher Header (Photo + Name/Category) */}
            <div className="teacher-header">
              <img src={teacher.photo} alt={teacher.name} className="teacher-photo" />
              <div className="teacher-info">
                <h3>{teacher.name}</h3>
                <p>{teacher.skill} - {teacher.subcategory}</p>
              </div>
            </div>

            {/* Divider */}
            <hr />

            {/* Rate Info */}
            <div className="teacher-details">
              <div className="detail-item">
                <FaDollarSign className="icon" /> ₹{teacher.hourlyRate}/hour
              </div>
            </div>

            {/* Action Buttons */}
            <div className="teacher-actions">
              <Link to={`/book/${teacher.id}`} className="btn btn-primary">
                Book Session
              </Link>
              <Link to={`/teacher/${teacher.id}`} className="btn btn-outline">
                <FaUser className="icon" /> View Profile
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BrowseTeachers;
