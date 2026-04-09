import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className="navbar">
        <nav style={{ display: 'flex',gap:'20pxx', padding:'10px',background:'#eee'}}>
    <ul className="nav-links">
      <li>
        <Link to="/">Home</Link>
      </li>
      <li>
        <Link to="/about">About</Link>
      </li>
      <li>
        <Link to="/contact">Contact</Link>
      </li>
      <li>
        <Link to="/project">Project</Link>
      </li>
    </ul>
  </nav>
    </div>
  );
}

export default Navbar;