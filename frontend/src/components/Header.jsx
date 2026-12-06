import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';

function Header() {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-links mobile-hide">
            <span><span className="tbl-dot"></span>{t('topbar_available').replace(/[^\x00-\x7F]/g, '')}</span>
            <span style={{display:'flex', alignItems:'center', gap:'6px'}}>
              <svg viewBox="0 0 384 512" width="12" height="12" fill="currentColor"><path d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"/></svg>
              <strong>Nashik, Muktainagar · Maharashtra</strong>
            </span>
            <a href="mailto:swarajyatravels8292@gmail.com" style={{display:'flex', alignItems:'center', gap:'6px'}}>
              <svg viewBox="0 0 512 512" width="13" height="13" fill="currentColor"><path d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"/></svg>
              swarajyatravels8292@gmail.com
            </a>
          </div>
          <div className="topbar-right mobile-topbar-flex">
            <a href="tel:+919270599596" className="tb-call mobile-hide" style={{display:'flex', alignItems:'center', gap:'6px'}}>
              <svg viewBox="0 0 512 512" width="12" height="12" fill="currentColor"><path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"/></svg>
              +91-9270599596
            </a>
            <div className="lang-switcher">
              <button className={`lang-opt ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>EN</button>
              <button className={`lang-opt ${lang === 'mr' ? 'active' : ''}`} onClick={() => setLang('mr')}>मराठी</button>
              <button className={`lang-opt ${lang === 'hi' ? 'active' : ''}`} onClick={() => setLang('hi')}>हिं</button>
            </div>
            <a href="tel:+919270599596" className="btn btn-red btn-sm mobile-show" style={{display:'flex', alignItems:'center', gap:'4px', padding:'6px 12px', fontSize:'.8rem'}}>
              <svg viewBox="0 0 512 512" width="11" height="11" fill="currentColor"><path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"/></svg>
              {t('btn_call_now').replace(/[^\x00-\x7F]/g, '').trim()}
            </a>
          </div>
        </div>
      </div>
      {menuOpen && <div className="nav-backdrop" onClick={() => setMenuOpen(false)} />}

      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="logo" aria-label="Swarajya Tours & Travels Home">
            <div className="logo-icon">
              <img src="/assets/logo.png" alt="Swarajya Travels Logo" width="52" height="52"/>
            </div>
            <div className="logo-text">
              <strong style={{textTransform:'uppercase',letterSpacing:'1px'}}>SWARAJYA</strong>
              <small>Tours &amp; Travels · <span>Nashik · Muktainagar</span></small>
            </div>
          </Link>

          <nav className={`main-nav ${menuOpen ? 'open' : ''}`} aria-label="Main Navigation">
            <ul>
              <li><Link to="/" className={`nav-pill-link ${location.pathname === '/' ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>{t('nav_home')}</Link></li>
              <li><Link to="/packages" className={`nav-pill-link ${location.pathname === '/packages' ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>{t('nav_packages')}</Link></li>
              <li><Link to="/cab-services" className={`nav-pill-link ${location.pathname === '/cab-services' || location.pathname === '/car-rental' ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>Tours</Link></li>
              <li><a href="/#about" className="nav-pill-link" onClick={() => setMenuOpen(false)}>{t('nav_about')}</a></li>
              <li><a href="/#enquiry" className="nav-pill-link" onClick={() => setMenuOpen(false)}>{t('nav_book')}</a></li>
              <li><a href="#contact" className="nav-pill-link" onClick={() => setMenuOpen(false)}>{t('nav_contact')}</a></li>
            </ul>
          </nav>

          <a href="tel:+919270599596" className="btn btn-red header-cta btn-sm" style={{alignItems:'center', gap:'6px'}}>
            <svg viewBox="0 0 512 512" width="13" height="13" fill="currentColor"><path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"/></svg>
            {t('btn_call_now').replace(/[^\x00-\x7F]/g, '').trim()}
          </a>

          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>
    </>
  );
}

export default Header;
