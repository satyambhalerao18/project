import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <ul>
          <img src="/images/logo.png" alt="Logo" className="logo" />
          {/* Conditional Home/Admin Dashboard Link */}
          {user ? (
            user.role === 'admin' ? (
              <li><Link to="/admin/dashboard">Admin Dashboard</Link></li>
            ) : (
              <li><Link to="/user/dashboard">Home</Link></li>
            )
          ) : (
            <li><Link to="/">Home</Link></li>
          )}

          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </div>
      
      <div className="navbar-right">
        <ul>
          {user ? (
            <>
              <li className="hello-user">Hello, {user.name}</li>
              <li><button className="user-logout" onClick={logout}>Logout</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
