import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';

function HeroSlider() {
  const { t } = useLanguage();

  return (
    <section className="hero-static" id="home">
      <div className="hero-static-bg"></div>
      
      <div className="container hero-static-container">
        
        <div className="hero-static-text">
          <div className="hero-service-pill">
            <span>✓</span>
            <span>24/7 SERVICE AVAILABLE</span>
          </div>

          <h1 className="hero-main-title">
            Your Journey, Our Priority.
          </h1>

          <h2 className="hero-sub-title">
            <span>Reliable Cabs</span> Across India.
          </h2>

          <p className="hero-main-desc">
            Travel with comfort and confidence. Book trusted Sedan and SUV cab services from Nashik and Muktainagar for Mumbai, Pune and destinations across India. We're here for you, 24/7.
          </p>

          <div className="hero-ticks-row">
            <span>✓ One-Way Trips</span>
            <span>✓ Outstation Cabs</span>
            <span>✓ Airport Transfers</span>
          </div>
        </div>

        <div className="hero-static-image">
          <img src="/hero-car.png" alt="Nashik Car Rental" onError={(e) => { e.target.src = '/hero-car-2.png'; }} />
        </div>

        <div className="hero-static-actions">
          <a href="tel:+919270599596" className="btn btn-orange hero-btn-primary">
            Get In Touch
          </a>
          <Link to="/cab-services" className="btn btn-outline-red hero-btn-secondary">
            Explore Our Cabs
          </Link>
        </div>

      </div>
    </section>
  );
}

export default HeroSlider;
