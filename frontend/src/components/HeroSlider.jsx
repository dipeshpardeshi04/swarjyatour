import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';

function HeroSlider() {
  const { t } = useLanguage();

  return (
    <section className="hero-static" id="home" style={{paddingBottom: '80px'}}>
      <div className="hero-static-bg"></div>
      
      <div className="container hero-static-container">
        
        <div className="hero-static-text">
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'linear-gradient(135deg, rgba(230, 126, 34, 0.1), rgba(214, 40, 40, 0.08))',
            border: '1px solid rgba(230, 126, 34, 0.25)',
            padding: '8px 20px',
            borderRadius: '999px',
            fontSize: '0.9rem',
            fontWeight: 700,
            color: '#d35400',
            marginBottom: '32px',
            boxShadow: '0 2px 8px rgba(230, 126, 34, 0.08)'
          }}>
            <span style={{fontSize: '1.05rem'}}>✓</span>
            <span>24/7 SERVICE AVAILABLE</span>
          </div>

          <h1 style={{
            color: '#000',
            fontSize: '3.2rem',
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: '16px',
            letterSpacing: '-0.8px'
          }}>
            Your Journey, Our Priority.
          </h1>

          <h2 style={{
            color: '#000',
            fontSize: '2.4rem',
            fontWeight: 700,
            lineHeight: 1.4,
            marginBottom: '32px',
            letterSpacing: '-0.3px'
          }}>
            <span style={{color: '#e67e22'}}>Reliable Cabs</span> Across India.
          </h2>

          <p style={{
            color: '#666',
            fontSize: '1.05rem',
            lineHeight: 1.9,
            marginBottom: '36px',
            maxWidth: '600px'
          }}>
            Travel with comfort and confidence. Book trusted Sedan and SUV cab services from Nashik and Muktainagar for Mumbai, Pune and destinations across India. We're here for you, 24/7.
          </p>

          <div style={{
            display: 'flex',
            gap: '32px',
            flexWrap: 'wrap',
            marginBottom: '44px',
            fontSize: '1rem',
            color: '#e67e22',
            fontWeight: 600
          }}>
            <span style={{display: 'flex', alignItems: 'center', gap: '8px'}}>✓ One-Way Trips</span>
            <span style={{display: 'flex', alignItems: 'center', gap: '8px'}}>✓ Outstation Cabs</span>
            <span style={{display: 'flex', alignItems: 'center', gap: '8px'}}>✓ Airport Transfers</span>
          </div>
        </div>

        <div className="hero-static-image">
          <img src="/hero-car.png" alt="Nashik Car Rental" onError={(e) => { e.target.src = '/hero-car-2.png'; }} />
        </div>

        <div className="hero-static-actions" style={{
          display: 'flex',
          gap: '20px',
          flexWrap: 'wrap'
        }}>
          <a href="tel:+919270599596" className="btn btn-orange" style={{
            padding: '14px 36px',
            fontSize: '1rem',
            fontWeight: 600
          }}>
            Get In Touch
          </a>
          <Link to="/cab-services" className="btn btn-outline-red" style={{
            padding: '14px 36px',
            fontSize: '1rem',
            fontWeight: 600
          }}>
            Explore Our Cabs
          </Link>
        </div>

      </div>
    </section>
  );
}

export default HeroSlider;
