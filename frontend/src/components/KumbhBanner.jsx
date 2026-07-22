import React, { useState, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';
import { Link } from 'react-router-dom';

function KumbhBanner() {
  const { t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState({ days: '--', hours: '--', minutes: '--', seconds: '--' });

  useEffect(() => {
    // Exact Kumbh Mela Start Date from main.js or approximate
    const targetDate = new Date('2027-08-14T00:00:00').getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="kumbh-banner-section section-pad" style={{background:'linear-gradient(135deg,#7b0d1e,#d62828)',color:'#fff'}}>
      <div className="container kumbh-inner" style={{display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'28px'}}>
        <div className="kumbh-text">
          <div style={{background:'rgba(255,255,255,.15)',border:'1px solid rgba(255,255,255,.3)',padding:'5px 14px',borderRadius:'99px',fontSize:'.8rem',fontWeight:700,display:'inline-block',marginBottom:'12px'}}>
            {t('kumbh_special_badge')}
          </div>
          <h2 style={{fontSize:'1.5rem',fontWeight:800,marginBottom:'6px'}}>{t('kumbh_h2')}</h2>
          <p style={{opacity:'.85',fontSize:'.92rem',marginBottom:'16px'}}>{t('kumbh_desc')}</p>
          <div className="countdown-wrap" style={{display:'flex', gap:'12px', alignItems:'center', flexWrap:'wrap'}}>
            <span style={{fontSize:'.8rem',opacity:'.7',fontWeight:600}}>{t('kumbh_start_lbl')}</span>
            <div className="cd-box"><span className="cd-num">{timeLeft.days}</span><span className="cd-lbl">{t('kumbh_days')}</span></div>
            <div className="cd-box"><span className="cd-num">{timeLeft.hours}</span><span className="cd-lbl">{t('kumbh_hrs')}</span></div>
            <div className="cd-box"><span className="cd-num">{timeLeft.minutes}</span><span className="cd-lbl">{t('kumbh_min')}</span></div>
            <div className="cd-box"><span className="cd-num">{timeLeft.seconds}</span><span className="cd-lbl">{t('kumbh_sec')}</span></div>
          </div>
        </div>
        <div className="kumbh-actions" style={{display:'flex',flexDirection:'column',gap:'10px',flexShrink:0}}>
          <Link to="/packages#kumbh" className="btn btn-white btn-lg">{t('kumbh_btn_see')}</Link>
          <a href="https://wa.me/919270599596?text=Hi+I+want+to+book+Kumbh+Mela+2027+package" className="btn btn-ghost btn-lg" target="_blank" rel="noreferrer">
            {t('kumbh_btn_wa')}
          </a>
        </div>
      </div>
    </section>
  );
}

export default KumbhBanner;
