import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down and past 100px
        setIsVisible(false);
      } else {
        // Scrolling up
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return (
    <nav className={`navbar ${isVisible ? 'navbar-visible' : 'navbar-hidden'}`}>
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => document.getElementById('hero').scrollIntoView({ behavior: 'smooth' })}>
          <img src="/logo.png" alt="SOFTORA" className="logo-image" />
        </div>

        <div className="navbar-menu">
          <div className="navbar-links">
            <a href="#about" className="navbar-link" onClick={(e) => { e.preventDefault(); document.getElementById('about').scrollIntoView({ behavior: 'smooth' }); }}>ABOUT</a>
            <a href="#technologies" className="navbar-link" onClick={(e) => { e.preventDefault(); document.getElementById('technologies').scrollIntoView({ behavior: 'smooth' }); }}>TECHNOLOGIES</a>
            <a href="#services" className="navbar-link" onClick={(e) => { e.preventDefault(); document.getElementById('services').scrollIntoView({ behavior: 'smooth' }); }}>SERVICES</a>
            <a href="#contact" className="navbar-link" onClick={(e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); }}>CONTACT</a>
          </div>
          
          <div 
            className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
        
        <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <div className="mobile-menu-links">
            <a href="#about" className="navbar-link" onClick={(e) => { e.preventDefault(); document.getElementById('about').scrollIntoView({ behavior: 'smooth' }); setIsMobileMenuOpen(false); }}>ABOUT</a>
            <a href="#technologies" className="navbar-link" onClick={(e) => { e.preventDefault(); document.getElementById('technologies').scrollIntoView({ behavior: 'smooth' }); setIsMobileMenuOpen(false); }}>TECHNOLOGIES</a>
            <a href="#services" className="navbar-link" onClick={(e) => { e.preventDefault(); document.getElementById('services').scrollIntoView({ behavior: 'smooth' }); setIsMobileMenuOpen(false); }}>SERVICES</a>
            <a href="#contact" className="navbar-link" onClick={(e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); setIsMobileMenuOpen(false); }}>CONTACT</a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;