import React from 'react';
import './ContactAbout.css';

const ContactAbout = () => {
  return (
    <section id="about" className="contact-about">
      <div className="contact-about-container">
        {/* About Section */}
        <div className="about-section">
          <div className="about-content">
            <div className="about-header">
              <h2 className="about-title">
                ABOUT<br />
                SOFTORA
              </h2>
              <div className="about-arrow">
                <svg width="60" height="20" viewBox="0 0 60 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 10H58M58 10L48 2M58 10L48 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            
            <div className="about-text">
              <p>
                Softora is a rising tech-based company driven by creativity, 
                innovation, and a passion for digital excellence. We specialize in 
                delivering modern software solutions using React, Flutter, and Firebase, 
                along with comprehensive documentation services for individuals, 
                startups, and enterprises.
              </p>
              
              <p>
                With a strong portfolio of over 50+ successful projects, we are 
                trusted by students, professionals, and businesses alike for our 
                reliable, scalable, and future-ready software development solutions.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Cards */}
        <div className="contact-cards">
          <div className="contact-card">
            <div className="contact-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
              </svg>
            </div>
            <div className="contact-info">
              <h3>Pay Us a Visit</h3>
              <p>Union St, Seattle, WA 98101, United States</p>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="currentColor"/>
              </svg>
            </div>
            <div className="contact-info">
              <h3>Give Us a Call</h3>
              <p>+94 78 545 2899</p>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor"/>
              </svg>
            </div>
            <div className="contact-info">
              <h3>Send Us a Message</h3>
              <p>Contact@SoftoraTech.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactAbout;