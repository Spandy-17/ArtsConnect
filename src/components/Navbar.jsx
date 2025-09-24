import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaHome,
  FaUser,
  FaMusic,
  FaBars,
  FaTimes
} from 'react-icons/fa';
import { useUser } from '../App';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, setUser } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setIsMenuOpen(false);
    navigate('/');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <FaMusic className="navbar-icon" />
          <span>ArtsConnect</span>
        </Link>

        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="navbar-link" onClick={closeMenu}>
            <FaHome />
            <span>Home</span>
          </Link>

          <Link to="/hire-performer" className="navbar-link" onClick={closeMenu}>
            <FaMusic />
            <span>Hire Performer</span>
          </Link>

          {!user ? (
            <div className="navbar-auth">
              <Link
                to="/login?type=learner"
                className="btn btn-primary navbar-btn"
                onClick={closeMenu}
              >
                Join as Learner
              </Link>
              <Link
                to="/login?type=teacher"
                className="btn btn-primary navbar-btn"
                onClick={closeMenu}
              >
                Teach with Us
              </Link>
            </div>
          ) : (
            <div className="navbar-user">
              <Link
                to={user.type === 'teacher' ? '/teacher-dashboard' : '/learner-dashboard'}
                className="navbar-link"
                onClick={closeMenu}
              >
                <FaUser />
                <span>Dashboard</span>
              </Link>
              <button className="btn btn-outline navbar-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>

        <button className="navbar-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
