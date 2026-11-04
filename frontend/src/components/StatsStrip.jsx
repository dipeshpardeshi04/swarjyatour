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
  
  const [travellers, ref1] = useCounter(500, 2000);
  const [cars, ref2] = useCounter(15, 1000);
  const [packages, ref3] = useCounter(12, 1500);
  const [years, ref4] = useCounter(10, 1500);

  return (
    <section className="stats-strip">
      <div className="container stats-grid">
        <div className="stat-box reveal active d1" ref={ref1}>
          <span className="stat-icon"><svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" fill="none" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg></span>
          <span className="stat-num">{travellers}+</span>
          <span className="stat-lbl">{t('stat_happy_travellers')}</span>
        </div>
        <div className="stat-box reveal active d2" ref={ref2}>
          <span className="stat-icon"><svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" fill="none" strokeWidth="2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg></span>
          <span className="stat-num">{cars}</span>
          <span className="stat-lbl">{t('stat_ac_cars')}</span>
        </div>
        <div className="stat-box reveal active d3" ref={ref3}>
          <span className="stat-icon"><svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" fill="none" strokeWidth="2"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line></svg></span>
          <span className="stat-num">{packages}+</span>
          <span className="stat-lbl">{t('stat_tour_packages')}</span>
        </div>
        <div className="stat-box reveal active d4" ref={ref4}>
          <span className="stat-icon"><svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" fill="none" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg></span>
          <span className="stat-num">{years}+ Yrs</span>
          <span className="stat-lbl">{t('stat_experience')}</span>
        </div>
      </div>
    </section>
  );
}

export default StatsStrip;
