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
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'linear-gradient(135deg, rgba(230, 126, 34, 0.1), rgba(214, 40, 40, 0.08))',
            border: '1px solid rgba(230, 126, 34, 0.25)',
            padding: '6px 16px',
            borderRadius: '999px',
            fontSize: '0.9rem',
            fontWeight: 700,
            color: '#d35400',
            marginBottom: '14px',
            boxShadow: '0 2px 8px rgba(230, 126, 34, 0.08)'
          }}>
            <span style={{fontSize: '1.05rem'}}>🇮🇳</span>
            <span>All India Tour &amp; Travel Service</span>
            <span style={{color: '#aaa', margin: '0 2px'}}>•</span>
            <span style={{fontSize: '0.82rem', color: '#27ae60', fontWeight: 700}}>24×7 Available</span>
          </div>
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
