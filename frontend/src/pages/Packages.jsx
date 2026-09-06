import React, { useState, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';
import { getPackages } from '../api';
import { lightboxState } from '../components/Lightbox';

function Packages() {
  const { t } = useLanguage();
  const [packages, setPackages] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedOptions, setSelectedOptions] = useState({});

  const handleOptionChange = (pkgId, index) => {
    setSelectedOptions(prev => ({ ...prev, [pkgId]: index }));
  };

  useEffect(() => {
    getPackages().then(data => setPackages(data));
    
    // Add hash listener for category deep links
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (['all', 'kumbh', 'outdoor', 'indoor', 'oneside'].includes(hash)) {
        setFilter(hash);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const openImages = (images) => {
    if (images && images.length > 0) {
      lightboxState.open(images, 0);
    }
  };

  const filteredPackages = packages.filter(pkg => {
    if (filter !== 'all' && pkg.cat !== filter) return false;
    if (search.trim() !== '') {
      const s = search.toLowerCase();
      if (!pkg.name.toLowerCase().includes(s) && !pkg.desc.toLowerCase().includes(s)) {
        return false;
      }
    }
    return true;
  });

  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="sec-label" style={{justifyContent:'center'}}>{t('pkg_hero_label') || 'Explore Nashik'}</div>
          <h1>{t('pkg_hero_title') || 'Our Tour Packages'}</h1>
          <p>{t('pkg_hero_desc') || 'Pilgrimage · Adventure · Sightseeing · One-Way Drops — all starting from Nashik'}</p>
        </div>
        <div className="page-hero-bg" style={{backgroundImage:"url('https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1400&q=80')"}}></div>
      </section>

      <section className="packages-section section-pad">
        <div className="container">
          <div className="pkg-search-row">
            <div className="pkg-search-box">
              <span style={{display:'flex',alignItems:'center',color:'#999'}}><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></span>
              <input 
                type="text" 
                placeholder={t('pkg_search_ph') || 'Search packages… e.g. Shirdi, Kumbh, waterfall'} 
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="pkg-tabs">
            <button className={`pkg-tab ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>{t('pkg_tab_all').replace(/[^\x00-\x7F]/g, '').trim() || 'All'}</button>
            <button className={`pkg-tab ${filter === 'kumbh' ? 'active' : ''}`} onClick={() => setFilter('kumbh')}>{t('pkg_tab_kumbh').replace(/[^\x00-\x7F]/g, '').trim() || 'Kumbh Mela'}</button>
            <button className={`pkg-tab ${filter === 'outdoor' ? 'active' : ''}`} onClick={() => setFilter('outdoor')}>{t('pkg_tab_outdoor').replace(/[^\x00-\x7F]/g, '').trim() || 'Outdoor'}</button>
            <button className={`pkg-tab ${filter === 'indoor' ? 'active' : ''}`} onClick={() => setFilter('indoor')}>{t('pkg_tab_local').replace(/[^\x00-\x7F]/g, '').trim() || 'Local Tours'}</button>
            <button className={`pkg-tab ${filter === 'oneside' ? 'active' : ''}`} onClick={() => setFilter('oneside')}>{t('pkg_tab_oneway').replace(/[^\x00-\x7F]/g, '').trim() || 'One-Way Drops'}</button>
          </div>
          
          <div className="packages-grid">
            {filteredPackages.length === 0 && (
              <div style={{textAlign:'center',padding:'60px',color:'#aaa',gridColumn:'1/-1'}}>No packages found matching your criteria.</div>
            )}
            {filteredPackages.map(pkg => (
              <div key={pkg.id} className="pkg-card reveal active">
                <div className="pkg-thumb" style={{background: pkg.gradient}}>
                  {pkg.photos && pkg.photos.length > 0 ? (
                    <>
                      <div className="pkg-photo-bg" style={{backgroundImage:`url('${pkg.photos[0]}')`, width:'100%', height:'100%', backgroundSize:'cover'}}></div>
                      <button className="pkg-gallery-btn" onClick={() => openImages(pkg.photos)} style={{display:'flex',alignItems:'center',gap:'6px'}}><svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg> {pkg.photos.length}</button>
                    </>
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
                  
                  {pkg.includes && (
                    <div className="pkg-includes">
                      {pkg.includes.split(',').map((inc, i) => (
                        <span key={i} style={{display:'inline-flex',alignItems:'center',gap:'4px'}}><svg viewBox="0 0 24 24" width="12" height="12" stroke="var(--green)" fill="none" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> {inc.trim()}</span>
                      ))}
                    </div>
                  )}

                  <div className="pkg-price-row" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                    {pkg.priceOptions && pkg.priceOptions.length > 0 && (
                      <select 
                        className="pkg-price-select" 
                        style={{ marginBottom: '8px', padding: '4px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '13px' }}
                        value={selectedOptions[pkg.id] || 0}
                        onChange={(e) => handleOptionChange(pkg.id, e.target.value)}
                      >
                        {pkg.priceOptions.map((opt, i) => (
                          <option key={i} value={i}>{opt.label}</option>
                        ))}
                      </select>
                    )}
                    <div className="pkg-price-box">
                      <span className="pkg-price-lbl">{t('pkg_starting') || 'Starting'}</span>
                      <div className="pkg-price" style={{ whiteSpace: 'pre-line' }}>
                        {pkg.priceOptions && pkg.priceOptions.length > 0 
                          ? pkg.priceOptions[selectedOptions[pkg.id] || 0].price 
                          : pkg.price}
                      </div>
                      <span style={{fontSize: '0.75rem', color: 'var(--text3)', fontStyle: 'italic', marginTop: '4px', display: 'block'}}>*Excludes tolls & parking - Extra Charges</span>
                    </div>
                    <div className="pkg-actions">
                      <a href={`https://wa.me/919270599596?text=Hi+I+want+to+book+${encodeURIComponent(pkg.name)}`} className="btn btn-wa btn-sm" target="_blank" rel="noreferrer">
                        <svg viewBox="0 0 448 512" width="14" height="14" fill="currentColor"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zM223.9 413.2c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 334.3l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184-186.6 184zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>
                        {t('btn_enquire').replace(/[^\x00-\x7F]/g, '').trim() || 'Enquire'}
                      </a>
                      <a href="tel:+919270599596" className="btn btn-outline btn-sm">
                        <svg viewBox="0 0 512 512" width="12" height="12" fill="currentColor"><path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"/></svg>
                        {t('btn_call').replace(/[^\x00-\x7F]/g, '').trim() || 'Call'}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{background:'linear-gradient(135deg,var(--red),var(--red-dark))',color:'#fff',padding:'52px 20px',textAlign:'center'}}>
        <div className="container">
          <h2 style={{fontSize:'1.6rem',fontWeight:800,marginBottom:'12px'}}>{t('pkg_custom_title') || "Can't find your destination?"}</h2>
          <p style={{opacity:'.85',marginBottom:'28px'}}>{t('pkg_custom_desc') || "We arrange custom trips too — just tell us where you want to go!"}</p>
          <div style={{display:'flex',gap:'14px',justifyContent:'center',flexWrap:'wrap'}}>
            <a href="tel:+919270599596" className="btn btn-white btn-lg">
              <svg viewBox="0 0 512 512" width="16" height="16" fill="currentColor"><path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"/></svg>
              {t('cta_call_btn').replace(/[^\x00-\x7F]/g, '').trim() || 'Call Now'}
            </a>
            <a href="https://wa.me/919270599596?text=Hi+I+have+a+custom+trip+requirement" className="btn btn-ghost btn-lg" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 448 512" width="18" height="18" fill="currentColor"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zM223.9 413.2c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 334.3l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184-186.6 184zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Packages;
