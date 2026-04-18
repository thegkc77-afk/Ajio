import React from 'react';
import { Search, Heart, ShoppingBag, ChevronDown } from 'lucide-react';

const Navbar = () => {
  return (
    <div className="header-container">
      <div className="top-utility-bar">
        <a href="#">Sign In / Join AJIO</a>
        <a href="#">Customer Care</a>
        <a href="#" className="visit-luxe">Visit AJIOLUXE</a>
      </div>
      <nav className="navbar">
        <div className="nav-left">
          <a href="/" className="logo">AJIO</a>
        </div>
        
        <div className="nav-links">
          <a href="#">MEN <ChevronDown size={14} className="dropdown-icon" /></a>
          <a href="#">WOMEN <ChevronDown size={14} className="dropdown-icon" /></a>
          <a href="#">KIDS <ChevronDown size={14} className="dropdown-icon" /></a>
          <a href="#">BEAUTY <ChevronDown size={14} className="dropdown-icon" /></a>
          <a href="#">HOME & KITCHEN <ChevronDown size={14} className="dropdown-icon" /></a>
        </div>
        
        <div className="nav-right">
          <div className="search-bar">
            <input type="text" placeholder="Search AJIO" className="search-input" />
            <span className="search-icon">
              <Search size={18} color="#2c4152" />
            </span>
          </div>
          <div className="nav-icons">
            <button className="icon-circle" aria-label="Wishlist">
              <Heart size={18} color="#fff" />
            </button>
            <button className="icon-circle" aria-label="Bag">
              <ShoppingBag size={18} color="#fff" />
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
