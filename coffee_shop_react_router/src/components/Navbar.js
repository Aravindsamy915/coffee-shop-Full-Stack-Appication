import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { isLoggedIn, user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/menu">Menu</Link>
      <Link to="/order">Order</Link>
      <Link to="/contact">Contact</Link>
      {isLoggedIn ? (
        <>
          <span style={{ marginLeft: 'auto' }}>Hi, {user?.username}</span>
          <button onClick={handleLogout} style={{ cursor: 'pointer' }}>
            Logout
          </button>
        </>
      ) : null}
    </nav>
  );
};

export default Navbar;
