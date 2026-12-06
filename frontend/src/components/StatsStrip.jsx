import React, { useEffect, useState, useRef } from 'react';
import { useLanguage } from '../LanguageContext';

function useCounter(target, duration) {
  const [count, setCount] = useState(0);
  const [hasTriggered, setHasTriggered] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !hasTriggered) {
        setHasTriggered(true);
        let start = 0;
        const inc = target / (duration / 16);
        const timer = setInterval(() => {
          start += inc;
          if (start >= target) {
            setCount(target);
            clearInterval(timer);
          } else {
            setCount(Math.floor(start));
          }
        }, 16);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration, hasTriggered]);

  return [count, ref];
}

function StatsStrip() {
  const { t } = useLanguage();
  const [hoveredCard, setHoveredCard] = React.useState(null);
  
  const [travellers, ref1] = useCounter(500, 2000);
  const [cars, ref2] = useCounter(15, 1000);
  const [packages, ref3] = useCounter(12, 1500);
  const [years, ref4] = useCounter(10, 1500);

  const cardStyle = (index) => ({
    background: hoveredCard === index 
      ? 'rgba(230, 126, 34, 0.15)' 
      : 'rgba(255, 255, 255, 0.03)',
    border: hoveredCard === index 
      ? '2px solid rgba(230, 126, 34, 0.8)' 
      : '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '8px',
    padding: '40px 28px',
    textAlign: 'center',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: 'pointer',
    transform: hoveredCard === index ? 'translateY(-12px) scale(1.05)' : 'translateY(0) scale(1)',
    boxShadow: hoveredCard === index 
      ? '0 20px 40px rgba(230, 126, 34, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.1)' 
      : '0 8px 24px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)'
  });

  return (
    <section className="stats-strip" style={{paddingTop: '100px !important', paddingBottom: '60px'}}>
      <div className="container stats-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '30px'
      }}>
        <div 
          style={cardStyle(0)}
          onMouseEnter={() => setHoveredCard(0)}
          onMouseLeave={() => setHoveredCard(null)}
          ref={ref1}
        >
          <div style={{fontSize: hoveredCard === 0 ? '3.2rem' : '2.8rem', marginBottom: '16px', transition: 'all 0.4s ease'}}>📍</div>
          <div style={{fontSize: '1.8rem', color: '#e67e22', fontWeight: 800, marginBottom: '10px'}}>02</div>
          <div style={{fontSize: '0.7rem', color: '#aaa', fontWeight: 700, marginBottom: '12px', letterSpacing: '1.2px', textTransform: 'uppercase'}}>OFFICE LOCATIONS</div>
          <div style={{color: '#fff', fontSize: '0.9rem', lineHeight: 1.7}}>Nashik & Muktainagar</div>
        </div>

        <div 
          style={cardStyle(1)}
          onMouseEnter={() => setHoveredCard(1)}
          onMouseLeave={() => setHoveredCard(null)}
          ref={ref2}
        >
          <div style={{fontSize: hoveredCard === 1 ? '3.2rem' : '2.8rem', marginBottom: '16px', transition: 'all 0.4s ease'}}>🕐</div>
          <div style={{fontSize: '1.8rem', color: '#e67e22', fontWeight: 800, marginBottom: '10px'}}>24/7</div>
          <div style={{fontSize: '0.7rem', color: '#aaa', fontWeight: 700, marginBottom: '12px', letterSpacing: '1.2px', textTransform: 'uppercase'}}>CAB SERVICE</div>
          <div style={{color: '#fff', fontSize: '0.9rem', lineHeight: 1.7}}>Available Around the Clock</div>
        </div>

        <div 
          style={cardStyle(2)}
          onMouseEnter={() => setHoveredCard(2)}
          onMouseLeave={() => setHoveredCard(null)}
          ref={ref3}
        >
          <div style={{fontSize: hoveredCard === 2 ? '3.2rem' : '2.8rem', marginBottom: '16px', transition: 'all 0.4s ease'}}>🇮🇳</div>
          <div style={{fontSize: '1.8rem', color: '#e67e22', fontWeight: 800, marginBottom: '10px'}}>PAN INDIA</div>
          <div style={{fontSize: '0.7rem', color: '#aaa', fontWeight: 700, marginBottom: '12px', letterSpacing: '1.2px', textTransform: 'uppercase'}}>SERVICE COVERAGE</div>
          <div style={{color: '#fff', fontSize: '0.9rem', lineHeight: 1.7}}>Travel Across India</div>
        </div>

        <div 
          style={cardStyle(3)}
          onMouseEnter={() => setHoveredCard(3)}
          onMouseLeave={() => setHoveredCard(null)}
          ref={ref4}
        >
          <div style={{fontSize: hoveredCard === 3 ? '3.2rem' : '2.8rem', marginBottom: '16px', transition: 'all 0.4s ease'}}>🚗</div>
          <div style={{fontSize: '1.8rem', color: '#e67e22', fontWeight: 800, marginBottom: '10px'}}>ALL CARS</div>
          <div style={{fontSize: '0.7rem', color: '#aaa', fontWeight: 700, marginBottom: '12px', letterSpacing: '1.2px', textTransform: 'uppercase'}}>VEHICLE OPTIONS</div>
          <div style={{color: '#fff', fontSize: '0.9rem', lineHeight: 1.7}}>Multiple Cars for Every Journey</div>
        </div>
      </div>
    </section>
  );
}

export default StatsStrip;
