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

  return (
    <section className="stats-strip stats-strip-modern">
      <div className="container stats-grid stats-grid-modern">
        <div
          className={`stat-glass-card ${hoveredCard === 0 ? 'hovered' : ''}`}
          onMouseEnter={() => setHoveredCard(0)}
          onMouseLeave={() => setHoveredCard(null)}
          ref={ref1}
        >
          <div className="stat-glass-icon">📍</div>
          <div className="stat-glass-val">02</div>
          <div className="stat-glass-title">OFFICE LOCATIONS</div>
          <div className="stat-glass-sub">Nashik &amp; Muktainagar</div>
        </div>

        <div
          className={`stat-glass-card ${hoveredCard === 1 ? 'hovered' : ''}`}
          onMouseEnter={() => setHoveredCard(1)}
          onMouseLeave={() => setHoveredCard(null)}
          ref={ref2}
        >
          <div className="stat-glass-icon">🕐</div>
          <div className="stat-glass-val">24/7</div>
          <div className="stat-glass-title">CAB SERVICE</div>
          <div className="stat-glass-sub">Available Around the Clock</div>
        </div>

        <div
          className={`stat-glass-card ${hoveredCard === 2 ? 'hovered' : ''}`}
          onMouseEnter={() => setHoveredCard(2)}
          onMouseLeave={() => setHoveredCard(null)}
          ref={ref3}
        >
          <div className="stat-glass-icon">🇮🇳</div>
          <div className="stat-glass-val">PAN INDIA</div>
          <div className="stat-glass-title">SERVICE COVERAGE</div>
          <div className="stat-glass-sub">Travel Across India</div>
        </div>

        <div
          className={`stat-glass-card ${hoveredCard === 3 ? 'hovered' : ''}`}
          onMouseEnter={() => setHoveredCard(3)}
          onMouseLeave={() => setHoveredCard(null)}
          ref={ref4}
        >
          <div className="stat-glass-icon">🚗</div>
          <div className="stat-glass-val">ALL CARS</div>
          <div className="stat-glass-title">VEHICLE OPTIONS</div>
          <div className="stat-glass-sub">Multiple Cars for Every Journey</div>
        </div>
      </div>
    </section>
  );
}

export default StatsStrip;
