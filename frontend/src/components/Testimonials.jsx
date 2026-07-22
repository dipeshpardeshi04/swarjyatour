import React, { useState, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';

const reviews = [
  { id: 1, textKey: 'review_1_text', authorInit: 'R', authorName: 'Ramesh Sharma', authorDetailKey: 'review_1_author' },
  { id: 2, textKey: 'review_2_text', authorInit: 'P', authorName: 'Priya Kulkarni', authorDetailKey: 'review_2_author' },
  { id: 3, textKey: 'review_3_text', authorInit: 'S', authorName: 'Suresh Patil', authorDetailKey: 'review_3_author' },
  { id: 4, textKey: 'review_4_text', authorInit: 'A', authorName: 'Ankita Joshi', authorDetailKey: 'review_4_author' }
];

function Testimonials() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(c => (c + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const getTransform = () => {
    return `translateX(-${current * 100}%)`;
  };

  return (
    <section className="testi-section section-pad">
      <div className="container">
        <div className="sec-head reveal active">
          <div className="sec-label">{t('reviews_label')}</div>
          <h2 className="sec-title" style={{color:'#fff'}} dangerouslySetInnerHTML={{ __html: t('reviews_title') }}></h2>
          <p className="sec-sub">{t('reviews_sub')}</p>
        </div>
        <div className="testi-outer reveal active" style={{ overflow: 'hidden' }}>
          <div className="testi-track" style={{ display: 'flex', transition: 'transform 0.4s ease-in-out', transform: getTransform() }}>
            {reviews.map(r => (
              <div key={r.id} className="testi-slide" style={{ minWidth: '100%', padding: '0 10px', boxSizing: 'border-box' }}>
                <div className="testi-inner">
                  <div className="stars">
                    {[1,2,3,4,5].map(i => <svg key={i} viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" fill="currentColor" strokeWidth="2" style={{color:'#f1c40f', marginRight:'2px'}}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>)}
                  </div>
                  <blockquote>{t(r.textKey)}</blockquote>
                  <div className="testi-author">
                    <div className="testi-av">{r.authorInit}</div>
                    <div className="testi-av-info">
                      <strong>{r.authorName}</strong>
                      <span>{t(r.authorDetailKey)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="testi-nav">
          <button className="testi-btn" onClick={() => setCurrent(c => (c - 1 + reviews.length) % reviews.length)}>‹</button>
          <div className="testi-dots">
            {reviews.map((_, i) => (
              <button key={i} className={`testi-dot ${i === current ? 'active' : ''}`} onClick={() => setCurrent(i)}></button>
            ))}
          </div>
          <button className="testi-btn" onClick={() => setCurrent(c => (c + 1) % reviews.length)}>›</button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
