import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Smart Software<br />
              Simple Solutions
            </h1>
            <p className="hero-description">
              Softora is a rising tech-based company delivering modern IT project solutions, 
              documentation, and software development services. With 50+ successful
            </p>
            <button className="hero-button">
              BUILD YOUR WORLD
              <span className="arrow">→</span>
            </button>
          </div>
          
          <div className="hero-image">
            <img src="/hero-image.png" alt="AI Technology" className="hero-img" />
          </div>
        </div>
      </div>
      

    </section>
  );
};

export default Hero;