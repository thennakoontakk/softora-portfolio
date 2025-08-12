import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ContactAbout from './components/ContactAbout';
import Technologies from './components/Technologies';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      {/* Additional floating background shapes */}
      <div className="floating-shape-1"></div>
      <div className="floating-shape-2"></div>
      <div className="floating-shape-3"></div>
      <div className="floating-shape-4"></div>
      <div className="floating-shape-5"></div>
      
      <Navbar />
      <Hero />
      <ContactAbout />
      <Technologies />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;