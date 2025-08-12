import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      title: "WEB DEVELOPMENT",
      description: "Modern, responsive web applications built with React and cutting-edge technologies for optimal performance and user experience.",
      icon: (
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: "MOBILE APPS",
      description: "Cross-platform mobile applications using Flutter, delivering native performance across iOS and Android platforms.",
      icon: (
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
          <line x1="12" y1="18" x2="12.01" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: "BACKEND SOLUTIONS",
      description: "Scalable backend services powered by Firebase and Node.js, ensuring secure and reliable data management.",
      icon: (
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
          <line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="2"/>
          <line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      title: "CONSULTING",
      description: "Expert technical consulting and project guidance to help you choose the right technology stack for your needs.",
      icon: (
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    }
  ];

  return (
    <section id="services" className="services">
      <div className="services-container">
        {/* Service Cards */}
        <div className="service-cards">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-image">
                <div className="service-icon">
                  {service.icon}
                </div>
              </div>
              <div className="service-content">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <button className="service-button">TRY IT NOW</button>
              </div>
            </div>
          ))}
        </div>

        {/* How We Build Section */}
        <div className="how-we-build">
          <div className="how-we-build-header">
            <h2 className="how-we-build-title">
              HOW WE BUILD<br />
              WITH SOFTORA?
            </h2>
            <div className="how-we-build-arrow">
              <svg width="60" height="20" viewBox="0 0 60 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 10H58M58 10L48 2M58 10L48 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          
          <div className="how-we-build-content">
            <p>
              Our development process combines agile methodologies with modern technologies. 
              We start with thorough planning and design, then build using React for web, 
              Flutter for mobile, and Firebase for backend services. Every project includes 
              comprehensive testing, documentation, and ongoing support to ensure long-term success.
            </p>
          </div>
        </div>

        {/* Process Flow */}
        <div className="process-flow">
          <img src="/process.png" alt="Softora Development Process" className="process-image" />
        </div>
      </div>
    </section>
  );
};

export default Services;