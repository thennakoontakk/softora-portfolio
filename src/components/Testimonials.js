import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      name: "WEB DEVELOPMENT",
      image: "/testimonial1.jpg",
      text: "SOFTORA delivered an exceptional React-based web application that exceeded our expectations. Their expertise in modern web technologies and attention to detail made our project a huge success."
    },
    {
      name: "MOBILE APP",
      image: "/testimonial2.jpg",
      text: "The Flutter mobile app developed by SOFTORA works flawlessly across both iOS and Android. Their cross-platform approach saved us time and budget while delivering native performance."
    },
    {
      name: "BACKEND SOLUTIONS",
      image: "/testimonial3.jpg",
      text: "SOFTORA's Firebase integration provided us with a scalable, secure backend solution. Their technical expertise and professional approach made the entire development process smooth."
    },
    {
      name: "CONSULTING",
      image: "/testimonial4.jpg",
      text: "The technical consulting from SOFTORA helped us choose the right technology stack for our startup. Their guidance on React, Flutter, and Firebase was invaluable for our success."
    }
  ];

  return (
    <section className="testimonials">
      <div className="testimonials-container">
        {/* Header */}
        <div className="testimonials-header">
          <h2 className="testimonials-title">
            Trusted partnerships and<br />
            successful collaborations
          </h2>
          <p className="testimonials-subtitle">
            We're true partners – not vendors. Our relationships with our<br />
            clients are long term and rewarding – don't take our word for it.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="testimonial-cards">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-image">
                <div className="image-placeholder">
                  <span>Profile {index + 1}</span>
                </div>
              </div>
              <div className="testimonial-content">
                <h3 className="testimonial-name">{testimonial.name}</h3>
                <p className="testimonial-text">{testimonial.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="testimonials-footer">
          <p className="testimonials-footer-text">
            We're true partners – not vendors. Our relationships with our<br />
            clients are long term and rewarding – don't take our word for it.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;