import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect, createContext, useContext } from 'react';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import RegisterTeacher from './pages/RegisterTeacher';
import RegisterLearner from './pages/RegisterLearner';
import Login from './pages/Login';
import TeacherProfile from './pages/TeacherProfile';
import BookingPage from './pages/BookingPage';
import TeacherDashboard from './pages/TeacherDashboard';
import LearnerDashboard from './pages/LearnerDashboard';
import PaymentPage from './pages/PaymentPage';
import ReviewsPage from './pages/ReviewsPage';
import HirePerformer from './pages/HirePerformer';
import BrowseTeachers from './pages/BrowseTeachers';

import './App.css';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

function App() {
  const [user, setUser] = useState(null);
  const [teachers, setTeachers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    const storedTeachers = JSON.parse(localStorage.getItem('teachers')) || [];

    // Add fallback sample data if teachers list is empty
    if (!storedTeachers.length) {
      const sampleTeachers = [
        {
          id: 1,
          name: 'Priya Sharma',
          skill: 'Dance',
          subcategory: 'Bharatanatyam',
          hourlyRate: 800,
          city: 'Hyderabad',
          experience: 4,
          photo: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
        },
        {
          id: 2,
          name: 'Rahul Kumar',
          skill: 'Music',
          subcategory: 'Guitar',
          hourlyRate: 600,
          city: 'Delhi',
          experience: 3,
          photo: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
        },
      ];
      localStorage.setItem('teachers', JSON.stringify(sampleTeachers));
      setTeachers(sampleTeachers);
    } else {
      setTeachers(storedTeachers);
    }

    const storedBookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const storedReviews = JSON.parse(localStorage.getItem('reviews')) || [];

    if (storedUser) setUser(storedUser);
    setBookings(storedBookings);
    setReviews(storedReviews);
  }, []);

  useEffect(() => {
    localStorage.setItem('teachers', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    localStorage.setItem('bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('reviews', JSON.stringify(reviews));
  }, [reviews]);

  const userContextValue = {
    user,
    setUser,
    teachers,
    setTeachers,
    bookings,
    setBookings,
    reviews,
    setReviews,
  };

  return (
    <UserContext.Provider value={userContextValue}>
      <Router>
        <div className="App">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/register/teacher" element={<RegisterTeacher />} />
              <Route path="/register/learner" element={<RegisterLearner />} />
              <Route path="/login" element={<Login />} />
              <Route path="/teacher/:id" element={<TeacherProfile />} />
              <Route path="/book/:teacherId" element={<BookingPage />} />
              <Route path="/payment" element={<PaymentPage />} />
              <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
              <Route path="/learner-dashboard" element={<LearnerDashboard />} />
              <Route path="/reviews" element={<ReviewsPage />} />
              <Route path="/hire-performer" element={<HirePerformer />} />
              <Route path="/browse" element={<BrowseTeachers />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </UserContext.Provider>
  );
}

export default App;
