import React, { useEffect, useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { getPackages } from '../api';
import HeroSlider from '../components/HeroSlider';
import QuickSearch from '../components/QuickSearch';
import StatsStrip from '../components/StatsStrip';
import ServicesSection from '../components/ServicesSection';
import KumbhBanner from '../components/KumbhBanner';
import Testimonials from '../components/Testimonials';
import EnquirySection from '../components/EnquirySection';

function Home() {
  const { t } = useLanguage();
  const [packages, setPackages] = useState([]);
  const [selectedOptions, setSelectedOptions] = useState({});

  const handleOptionChange = (pkgId, index) => {
    setSelectedOptions(prev => ({ ...prev, [pkgId]: index }));
  };

  useEffect(() => {
    getPackages().then(data => setPackages(data.slice(0, 6))); // Show 6 packages
    
    // Scroll Reveal Observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
      observer.disconnect();
    };
  }, []);

  return (
    <main>
      <HeroSlider />
      <QuickSearch />
      <StatsStrip />
      <ServicesSection />
      
      <section className="packages-section section-pad" id="packages">
        <div className="container">
          <div className="sec-head reveal">
            <div className="sec-label">{t('pkg_label')}</div>
            <h2 className="sec-title" dangerouslySetInnerHTML={{ __html: t('pkg_title') }}></h2>
            <p className="sec-sub">{t('pkg_sub')}</p>
          </div>
          <div className="packages-grid">
            {packages.map(pkg => (
              <div key={pkg.id} className="pkg-card reveal active">
                <div className="pkg-thumb" style={{background: pkg.gradient}}>
                  {pkg.photos && pkg.photos.length > 0 ? (
                    <div className="pkg-photo-bg" style={{backgroundImage:`url('${pkg.photos[0]}')`, width:'100%', height:'100%', backgroundSize:'cover'}}></div>
                  ) : (
                    <div className="pkg-thumb-fallback" style={{display:'flex',justifyContent:'center',alignItems:'center',height:'100%',color:'rgba(255,255,255,0.8)'}}>
                      <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" fill="none" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                    </div>
                  )}
                  <div className="pkg-badge">{pkg.badge}</div>
                </div>
                <div className="pkg-body">
                  <h3>{pkg.name}</h3>
                  <div className="pkg-meta">
                    {pkg.duration && <span style={{display:'flex',alignItems:'center',gap:'4px'}}><svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> {pkg.duration}</span>}
                    {pkg.capacity && <span style={{display:'flex',alignItems:'center',gap:'4px'}}><svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg> {pkg.capacity}</span>}
                  </div>
                  <p className="pkg-desc">{pkg.desc}</p>
                  <div className="pkg-footer" style={{marginTop:'auto', paddingTop:'16px'}}>
                    {pkg.priceOptions && pkg.priceOptions.length > 0 && (
                      <select 
                        className="pkg-price-select" 
                        style={{ marginBottom: '8px', padding: '4px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '13px', width: '100%' }}
                        value={selectedOptions[pkg.id] || 0}
                        onChange={(e) => handleOptionChange(pkg.id, e.target.value)}
                      >
                        {pkg.priceOptions.map((opt, i) => (
                          <option key={i} value={i}>{opt.label}</option>
                        ))}
                      </select>
                    )}
                    <div className="pkg-price-tag" style={{display:'flex', flexDirection:'column'}}>
                      <span className="lbl" style={{fontSize:'.75rem', color:'var(--text3)', fontWeight:600, textTransform:'uppercase', letterSpacing:'1px'}}>{t('pkg_starting') || 'Starting'}</span>
                      <span className="val" style={{fontSize:'1.05rem', fontWeight:800, color:'var(--red)', whiteSpace: 'pre-line'}}>{pkg.priceOptions && pkg.priceOptions.length > 0 ? pkg.priceOptions[selectedOptions[pkg.id] || 0].price : pkg.price}</span>
                      <span style={{fontSize: '0.7rem', color: 'var(--text3)', fontStyle: 'italic', marginTop: '4px'}}>*Excludes tolls & parking - Extra Charges</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{textAlign:'center', marginTop:'36px'}}>
            <a href="/packages" className="btn btn-outline btn-lg">{t('btn_view_all_pkgs')}</a>
          </div>
        </div>
      </section>

      <KumbhBanner />

      <section className="why-section section-pad" id="about">
        <div className="container">
          <div className="sec-head reveal">
            <div className="sec-label">{t('why_label')}</div>
            <h2 className="sec-title" dangerouslySetInnerHTML={{ __html: t('why_title') }}></h2>
            <p className="sec-sub">{t('why_sub')}</p>
          </div>
          <div className="why-grid">
            <div className="why-card reveal d1"><div className="why-icon-wrap"><svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" fill="none" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg></div><h4>{t('why_1_title')}</h4><p>{t('why_1_desc')}</p></div>
            <div className="why-card reveal d2"><div className="why-icon-wrap"><svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" fill="none" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg></div><h4>{t('why_2_title')}</h4><p>{t('why_2_desc')}</p></div>
            <div className="why-card reveal d3"><div className="why-icon-wrap"><svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" fill="none" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg></div><h4>{t('why_3_title')}</h4><p>{t('why_3_desc')}</p></div>
            <div className="why-card reveal d1"><div className="why-icon-wrap"><svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" fill="none" strokeWidth="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg></div><h4>{t('why_4_title')}</h4><p>{t('why_4_desc')}</p></div>
            <div className="why-card reveal d2"><div className="why-icon-wrap"><svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" fill="none" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg></div><h4>{t('why_5_title')}</h4><p>{t('why_5_desc')}</p></div>
            <div className="why-card reveal d3"><div className="why-icon-wrap"><svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" fill="none" strokeWidth="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg></div><h4>{t('why_6_title')}</h4><p>{t('why_6_desc')}</p></div>
          </div>
        </div>
      </section>

      <EnquirySection />
      <Testimonials />

      <section className="blog-section section-pad">
        <div className="container">
          <div className="sec-head reveal">
            <div className="sec-label">{t('blog_label') || 'Travel Tips'}</div>
            <h2 className="sec-title" dangerouslySetInnerHTML={{ __html: t('blog_title') || 'Guides & <span>Travel Tips</span>' }}></h2>
            <p className="sec-sub">{t('blog_sub') || 'Plan your Nashik trip better with our expert guides'}</p>
          </div>
          <div className="blog-grid">
            <article className="blog-card reveal d1">
              <div className="blog-thumb" style={{background:'linear-gradient(135deg,#7b0d1e,#d62828)'}}>🔱</div>
              <div className="blog-body">
                <span className="blog-cat">{t('blog_cat_1') || 'Kumbh Mela'}</span>
                <h3><a href="#">{t('blog_title_1') || 'Complete Guide to Nashik Kumbh Mela 2027'}</a></h3>
                <p>{t('blog_desc_1') || 'Everything pilgrims need — dates, ghats, accommodation, how to reach Nashik...'} </p>
              </div>
            </article>
            <article className="blog-card reveal d2">
              <div className="blog-thumb" style={{background:'linear-gradient(135deg,#4a1942,#7b2d6e)'}}>🛕</div>
              <div className="blog-body">
                <span className="blog-cat">{t('blog_cat_2') || 'Pilgrimage'}</span>
                <h3><a href="#">{t('blog_title_2') || 'Trimbakeshwar Darshan — Full Travel Guide'}</a></h3>
                <p>{t('blog_desc_2') || 'Timings, puja bookings, how to reach by taxi from Nashik...'} </p>
              </div>
            </article>
            <article className="blog-card reveal d3">
              <div className="blog-thumb" style={{background:'linear-gradient(135deg,#1e8449,#27ae60)'}}>⛰️</div>
              <div className="blog-body">
                <span className="blog-cat">{t('blog_cat_3') || 'Weekend Trip'}</span>
                <h3><a href="#">{t('blog_title_3') || 'Saputara Hill Station — Day Trip from Nashik'}</a></h3>
                <p>{t('blog_desc_3') || 'Best time to visit, what to see, how to plan a one-day trip...'} </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="cta-important">
        <div className="container cta-content">
          <div className="sec-label" style={{color:'var(--yellow)',background:'rgba(252,191,73,.1)',borderColor:'rgba(252,191,73,.25)',marginBottom:'16px'}}>{t('cta_ready')}</div>
          <h2 dangerouslySetInnerHTML={{ __html: t('cta_dont_wait') }}></h2>
          <p>{t('cta_p')}</p>
          <div className="cta-actions">
            <a href="tel:+919270599596" className="btn btn-orange btn-lg">
              <svg viewBox="0 0 512 512" width="16" height="16" fill="currentColor"><path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"/></svg>
              {t('cta_call_btn')}
            </a>
            <a href="https://wa.me/919270599596" className="btn btn-wa btn-lg" target="_blank" rel="noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="18" height="18" fill="currentColor">
                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zM223.9 413.2c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 334.3l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184-186.6 184zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
              </svg>
              {t('cta_wa_btn')}
            </a>
          </div>
          <p style={{marginTop:'20px',fontSize:'.82rem',opacity:'.45'}}>{t('cta_avail_note')}</p>
        </div>
      </section>

      <div className="sticky-cta">
        <a href="tel:+919270599596" className="btn btn-orange btn-full">{t('sticky_call') || '📞 Call Now'}</a>
        <a href="https://wa.me/919270599596" className="btn btn-wa btn-full" target="_blank" rel="noreferrer">{t('sticky_wa') || '💬 WhatsApp'}</a>
      </div>
    </main>
  );
}

export default Home;
