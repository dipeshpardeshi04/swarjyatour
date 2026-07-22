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
          <h1>
            Nashik's Most Trusted <span>Travel Partner</span>
          </h1>
          <p>
            {t('hero_1_desc') || 'We have many types of cars that are ready for you to travel anywhere and anytime.'}
          </p>
        </div>

        <div className="hero-static-image">
          <img src="/hero-car.png" alt="Nashik Car Rental" onError={(e) => { e.target.src = '/hero-car-2.png'; }} />
        </div>

        <div className="hero-static-actions">
          <a href="#enquiry" className="btn btn-red">
            Get In Touch
          </a>
          <Link to="/car-rental" className="btn btn-outline-red">
            Our Car
          </Link>
        </div>

      </div>
    </section>
  );
}

export default HeroSlider;
