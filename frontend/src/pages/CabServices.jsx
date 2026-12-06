import React, { useState, useEffect } from 'react';
import { getCars } from '../api';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import { lightboxState } from '../components/Lightbox';

function CabServices() {
  const { t } = useLanguage();
  const [cars, setCars] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [trackPhone, setTrackPhone] = useState('');
  const [trackResult, setTrackResult] = useState('');

  // Fare calc state
  const [route, setRoute] = useState('');
  const [km, setKm] = useState('');
  const [selectedCar, setSelectedCar] = useState('');
  const [pax, setPax] = useState(2);
  const [fareEstimate, setFareEstimate] = useState(null);

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const typeFilter = queryParams.get('type');
  const [activeTab, setActiveTab] = useState(typeFilter || 'all');
  const [allCars, setAllCars] = useState([]);

  useEffect(() => {
    getCars().then(data => {
      // Sort so "All Cars" fleet card is featured first
      const sorted = [...data].sort((a, b) => {
        const aIsAll = a.id === 'c_all_cars_fleet' || (a.name && a.name.toLowerCase().includes('all cars'));
        const bIsAll = b.id === 'c_all_cars_fleet' || (b.name && b.name.toLowerCase().includes('all cars'));
        if (aIsAll) return -1;
        if (bIsAll) return 1;
        return 0;
      });
      setAllCars(sorted);
    }).catch(err => console.error("Error fetching cars:", err));
  }, []);

  useEffect(() => {
    if (typeFilter) {
      setActiveTab(typeFilter);
    }
  }, [typeFilter]);

  const filterCars = (list, filter) => {
    if (!filter || filter === 'all') return list;
    const filterLower = filter.toLowerCase();
    return list.filter(car => {
      const tags = Array.isArray(car.tags) ? car.tags : [];
      const subLower = (car.sub || '').toLowerCase();
      const carTypeLower = (car.carType || '').toLowerCase();
      const nameLower = (car.name || '').toLowerCase();

      if (filterLower === 'sedan') {
        return tags.some(t => String(t).toLowerCase() === 'sedan') || subLower.includes('sedan') || nameLower.includes('dzire') || nameLower.includes('tigor') || nameLower.includes('aura');
      }
      if (filterLower === 'suv' || filterLower === 'muv') {
        return tags.some(t => ['suv', 'muv'].includes(String(t).toLowerCase())) || subLower.includes('suv') || subLower.includes('muv') || nameLower.includes('innova') || nameLower.includes('ertiga') || nameLower.includes('rumion') || nameLower.includes('carens') || nameLower.includes('taisor');
      }
      if (filterLower === 'tempo travel' || filterLower === 'tempo') {
        return tags.some(t => ['tempo traveller', 'urbania', 'tempo travel'].includes(String(t).toLowerCase())) || subLower.includes('tempo travel') || subLower.includes('tempo') || nameLower.includes('urbania') || nameLower.includes('tempo');
      }
      if (filterLower === 'bus/mini' || filterLower === 'bus') {
        return tags.some(t => ['bus', 'bus/mini', '30-50 seater'].includes(String(t).toLowerCase())) || subLower.includes('bus') || nameLower.includes('bus');
      }
      
      return tags.some(tag => typeof tag === 'string' && tag.toLowerCase() === filterLower) || 
             subLower.includes(filterLower) || 
             carTypeLower === filterLower;
    });
  };

  const displayedCars = filterCars(allCars, activeTab);

  const openImages = (images) => {
    if (images && images.length > 0) {
      lightboxState.open(images, 0);
    }
  };

  const generateWhatsAppMessage = (car) => {
    let msg = `Hello Swarajya Tours & Travels,\n\nI am interested in booking a vehicle with you. Here are the details:\n\n🚗 *Vehicle:* ${car.name}\n💺 *Specifications:* ${car.sub || 'N/A'}`;
    
    if (route && (selectedCar === car.name || !selectedCar)) {
      if (pax) msg += `\n👥 *Passengers:* ${pax}`;
      if (selectedCar === car.name && fareEstimate) {
         msg += `\n💰 *System Estimated Fare:* ₹${fareEstimate.total.toLocaleString()}`;
      }
    } 
    
    if (selectedDate) {
      msg += `\n📅 *Preferred Date:* ${selectedDate}`;
    }
    
    msg += `\n\nPlease let me know if this is available and how we can proceed with the booking.\n\nThank you!`;
    return encodeURIComponent(msg);
  };

  const handleTrack = () => {
    if (trackPhone.length < 10) {
      setTrackResult('Error: Please enter a valid 10-digit number.');
    } else {
      setTrackResult('Success: Booking Confirmed. Driver will be assigned 2 hours before pickup.');
    }
  };

  const calculateFare = () => {
    if (!route || !selectedCar) return;
    
    const carObj = allCars.find(c => c.name === selectedCar);
    if (!carObj) return;

    // Simulate calculation logic
    let distance = 0;
    if (route.includes('Mumbai')) distance = 170;
    else if (route.includes('Pune')) distance = 210;
    else if (route.includes('Shirdi')) distance = 90;
    else if (route.includes('Aurangabad')) distance = 240;
    else if (route.includes('Trimbakeshwar')) distance = 30;
    else if (route.includes('Saputara')) distance = 85;
    else if (route === 'Custom') distance = parseInt(km) || 0;

    if (distance === 0) {
      setFareEstimate(null);
      return;
    }

    let baseFare = 0;
    let tollEst = route === 'Custom' ? 0 : 300;
    let isFixedRate = false;

    // 1. Try to find an exact or partial route match in the car's admin pricing table
    const routeKeywords = route.replace('Nashik', '').replace('→', '').trim().toLowerCase();
    
    if (route !== 'Custom' && carObj.pricing) {
       for (const p of carObj.pricing) {
          const tripType = (p[0] || '').toLowerCase();
          if (tripType.includes(routeKeywords) || tripType.includes(route.toLowerCase())) {
             const match = (p[1] || '').replace(/,/g, '').match(/\d+/);
             if (match) {
                baseFare = parseInt(match[0]);
                tollEst = 0; // Assumed fixed rates are mostly inclusive or just provide a flat estimate
                isFixedRate = true;
                break;
             }
          }
       }
    }

    // 2. If no fixed rate found for this route, calculate by distance
    if (!isFixedRate) {
        let perKmRate = 12; // absolute fallback
        // Try to find a row containing "km" for rate
        const kmRow = carObj.pricing?.find(p => p[0]?.toLowerCase().includes('km') || p[1]?.toLowerCase().includes('km'));
        if (kmRow) {
            const match = (kmRow[1] || kmRow[0]).replace(/,/g, '').match(/\d+/);
            if (match) perKmRate = parseInt(match[0]);
        } else if (carObj.pricing && carObj.pricing.length > 0) {
            // fallback to first number found if no explicit km rate
            const match = (carObj.pricing[0][1] || '').replace(/,/g, '').match(/\d+/);
            if (match) perKmRate = parseInt(match[0]);
        }
        
        baseFare = distance * perKmRate;
    }

    setFareEstimate({
      base: baseFare,
      toll: tollEst,
      total: baseFare + tollEst
    });
  };

  useEffect(() => {
    calculateFare();
  }, [route, km, selectedCar, pax]);

  return (
    <main>
      <section className="page-hero" style={{background:'linear-gradient(110deg,#0d1b2a 45%,#1b2d4a 100%)',padding:'80px 0 60px',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,background:'url(https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1400&q=80) center/cover',opacity:'.15'}}></div>
        <div className="container" style={{position:'relative',zIndex:1}}>
          <div className="sec-label" style={{display:'inline-flex',marginBottom:'16px'}}>Outstation Cab Service - Live Availability</div>
          <h1 style={{color:'#fff',fontSize:'clamp(1.8rem,4vw,3rem)',fontWeight:800,marginBottom:'12px'}}>Professional Cab Services in Nashik</h1>
          <p style={{color:'rgba(255,255,255,.7)',fontSize:'1rem',marginBottom:'28px',maxWidth:'520px'}}>One Way Cab Service • Intercity Taxi Service • AC Vehicles • Experienced Drivers • Transparent Pricing • 24/7 Available</p>
          <div style={{display:'flex',gap:'14px',flexWrap:'wrap'}}>
            <a href="tel:+919270599596" className="btn btn-orange btn-lg">Call to Book</a>
            <a href="https://wa.me/919270599596?text=Hi+I+need+a+car" className="btn btn-ghost btn-lg" target="_blank" rel="noreferrer">WhatsApp</a>
            <a href="#availability" className="btn btn-ghost btn-lg">Check Availability</a>
          </div>
        </div>
      </section>

      <section className="section-pad" id="cars" style={{background:'#fff'}}>
        <div className="container">
          <div className="sec-head reveal active">
            <div className="sec-label">Our Fleet</div>
            <h2 className="sec-title">Choose Your <span>Cab</span></h2>
            <p className="sec-sub">All AC, clean & well-maintained - driven by experienced local drivers</p>
          </div>

          {/* Interactive Fleet Category Filters */}
          <div style={{display:'flex', justifyContent:'center', flexWrap:'wrap', gap:'10px', marginBottom:'32px'}}>
            {[
              { id: 'all', label: '🌟 All Cars / सर्व गाड्या' },
              { id: 'sedan', label: '🚗 Sedans (Dzire, Aura)' },
              { id: 'suv', label: '🚙 SUVs & MUVs (Innova, Ertiga)' },
              { id: 'tempo travel', label: '🚐 Tempo Travellers & Urbania' },
              { id: 'bus/mini', label: '🚌 Tourist Buses' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '9px 18px',
                  borderRadius: '30px',
                  border: activeTab.toLowerCase() === tab.id.toLowerCase() ? '2px solid #e67e22' : '1px solid #ddd',
                  background: activeTab.toLowerCase() === tab.id.toLowerCase() ? '#e67e22' : '#fff',
                  color: activeTab.toLowerCase() === tab.id.toLowerCase() ? '#fff' : '#444',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: activeTab.toLowerCase() === tab.id.toLowerCase() ? '0 4px 14px rgba(230,126,34,0.35)' : 'none'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="car-grid">
            {displayedCars.map(car => {
              const isAllCarsFleet = car.id === 'c_all_cars_fleet' || car.name?.toLowerCase().includes('all cars');
              const fleetCloudinaryUrl = 'https://res.cloudinary.com/dfxtde2b7/image/upload/v1793767861/swarajya_cars/all_cars_fleet.jpg';
              const carPhoto = (car.photos && car.photos.length > 0 && car.photos[0]) 
                ? car.photos[0] 
                : (isAllCarsFleet ? fleetCloudinaryUrl : 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&q=80');

              return (
                <div 
                  key={car.id} 
                  className={`car-card reveal active ${isAllCarsFleet ? 'all-cars-featured-card' : ''}`}
                  style={isAllCarsFleet ? {
                    border: '2px solid #e67e22',
                    boxShadow: '0 8px 26px rgba(230,126,34,0.18)',
                    borderRadius: '14px',
                    overflow: 'hidden'
                  } : {}}
                >
                  <div 
                    className="car-thumb" 
                    style={{position:'relative', cursor:'pointer'}}
                    onClick={() => openImages(car.photos?.length ? car.photos : [carPhoto])}
                    title="Click to view full photo"
                  >
                    <img 
                      src={carPhoto} 
                      alt={car.name} 
                      style={{width:'100%',height:'230px',objectFit:'cover',display:'block'}} 
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = fleetCloudinaryUrl;
                      }}
                    />
                    <div style={{
                      position:'absolute',
                      top:'12px',
                      left:'12px',
                      background: isAllCarsFleet ? 'linear-gradient(135deg, #e67e22, #d35400)' : 'rgba(0,0,0,.65)',
                      color:'#fff',
                      padding:'4px 14px',
                      borderRadius:'99px',
                      fontSize:'.75rem',
                      fontWeight:700,
                      backdropFilter:'blur(4px)',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.3)'
                    }}>
                      {isAllCarsFleet ? '⭐ ALL FLEET / संपूर्ण फ्लीट' : car.sub?.split('•')[0]}
                    </div>

                    <span style={{
                      position:'absolute',
                      bottom:'10px',
                      right:'10px',
                      background:'rgba(0,0,0,0.7)',
                      color:'#fff',
                      fontSize:'0.75rem',
                      padding:'3px 8px',
                      borderRadius:'6px',
                      display:'flex',
                      alignItems:'center',
                      gap:'4px'
                    }}>
                      🔍 View photo
                    </span>
                  </div>
                  <div className="car-info">
                    <h3 style={{display:'flex', alignItems:'center', gap:'8px'}}>
                      {car.name}
                    </h3>
                    <p className="car-sub" style={isAllCarsFleet ? {color:'#d35400', fontWeight:600} : {}}>{car.sub}</p>
                    <p className="car-desc">{car.desc}</p>
                    <div className="car-tags">
                      {car.tags?.map((tag, i) => <span key={i} className="car-tag">{tag}</span>)}
                    </div>
                    <div>
                      <table className="pricing-table">
                        <thead><tr><th>Trip Type</th><th>Rate</th></tr></thead>
                        <tbody>
                          {car.pricing?.map((p, i) => (
                            <tr key={i}><td>{p[0]}</td><td>{p[1]}</td></tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="car-btns">
                      <a href={`https://wa.me/919270599596?text=${generateWhatsAppMessage(car)}`} className="btn btn-wa btn-sm" target="_blank" rel="noreferrer">Book on WhatsApp</a>
                      <a href="tel:+919270599596" className="btn btn-orange btn-sm">Call Now</a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="hiw-section section-pad" style={{background:'var(--off-white)'}}>
        <div className="container">
          <div className="sec-head reveal active">
            <div className="sec-label">Simple Process</div>
            <h2 className="sec-title">How to <span>Book</span></h2>
          </div>
          <div className="hiw-grid">
            <div className="hiw-step reveal active d1"><div className="hiw-num">1</div><span className="hiw-ico"><svg viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" fill="none" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg></span><h4>Check Availability</h4><p>Pick your date - see which cars are free</p></div>
            <div className="hiw-step reveal active d2"><div className="hiw-num">2</div><span className="hiw-ico"><svg viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" fill="none" strokeWidth="2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg></span><h4>Choose Your Car</h4><p>Dzire for small groups, Innova for large groups</p></div>
            <div className="hiw-step reveal active d3"><div className="hiw-num">3</div><span className="hiw-ico"><svg viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" fill="none" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg></span><h4>Confirm Booking</h4><p>Car & driver auto-assigned, WhatsApp confirmation</p></div>
            <div className="hiw-step reveal active d4"><div className="hiw-num">4</div><span className="hiw-ico"><svg viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" fill="none" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg></span><h4>Track Your Trip</h4><p>Live status from driver assignment to completion</p></div>
          </div>
        </div>
      </section>

      <section className="section-pad" id="availability" style={{background:'#fff'}}>
        <div className="container">
          <div className="sec-head reveal active">
            <div className="sec-label">Live Availability</div>
            <h2 className="sec-title">Check Car <span>Availability</span></h2>
            <p className="sec-sub">Click any date - prevents double bookings</p>
          </div>
          <div className="avail-wrap reveal active">
            <div className="avail-calendar-col">
              <div className="avail-cal-header">
                <button className="cal-nav-btn">‹</button>
                <span style={{fontWeight:700,fontSize:'1rem'}}>August 2026</span>
                <button className="cal-nav-btn">›</button>
              </div>
              <div className="avail-calendar">
                {/* Fake calendar grid */}
                {['S','M','T','W','T','F','S'].map((d, idx) => <div key={idx} className="cal-day-header">{d}</div>)}
                {[...Array(31)].map((_, i) => (
                  <div 
                    key={i} 
                    className="cal-day available" 
                    onClick={() => setSelectedDate(`August ${i+1}, 2026`)}
                  >
                    {i+1}
                  </div>
                ))}
              </div>
              <div className="avail-legend">
                <span className="leg-item"><span className="leg-dot" style={{background:'#27ae60'}}></span>Available</span>
                <span className="leg-item"><span className="leg-dot" style={{background:'#e74c3c'}}></span>Fully Booked</span>
                <span className="leg-item"><span className="leg-dot" style={{background:'#f39c12'}}></span>1 Car Free</span>
                <span className="leg-item"><span className="leg-dot" style={{background:'#ccc'}}></span>Past</span>
              </div>
            </div>
            <div className="avail-result-col">
              {!selectedDate ? (
                <div className="avail-result">
                  <div style={{textAlign:'center',padding:'40px 20px',color:'#aaa'}}>
                    <div style={{fontSize:'3rem',marginBottom:'12px'}}>
                      <svg viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" fill="none" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                    </div>
                    <p>Click a date to check availability</p>
                  </div>
                </div>
              ) : (
                <div className="quick-book-form">
                  <h4>Book for {selectedDate}</h4>
                  <div className="form-group" style={{marginBottom:'10px'}}><label className="form-lbl">Full Name *</label><input className="form-ctrl" type="text" placeholder="Your full name"/></div>
                  <div className="form-group" style={{marginBottom:'10px'}}><label className="form-lbl">Phone Number *</label><input className="form-ctrl" type="tel" placeholder="10-digit mobile"/></div>
                  <div className="form-group" style={{marginBottom:'10px'}}><label className="form-lbl">Destination</label><input className="form-ctrl" type="text" placeholder="e.g. Nashik to Mumbai"/></div>
                  <button className="btn btn-red btn-full" onClick={() => alert("Booking request sent!")}>Confirm Booking</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad" id="trackTrip" style={{background:'var(--off-white)'}}>
        <div className="container">
          <div className="sec-head reveal active">
            <div className="sec-label">Live Tracking</div>
            <h2 className="sec-title">Track Your <span>Trip</span></h2>
            <p className="sec-sub">Enter your phone number to see your trip status</p>
          </div>
          <div className="track-wrap reveal active">
            <div className="track-form">
              <div className="form-group">
                <label className="form-lbl" style={{marginBottom:'8px',display:'block'}}>Your Phone Number</label>
                <div style={{display:'flex',gap:'10px'}}>
                  <input className="form-ctrl" type="tel" value={trackPhone} onChange={e => setTrackPhone(e.target.value)} placeholder="10-digit mobile number"/>
                  <button className="btn btn-red" onClick={handleTrack}>Track</button>
                </div>
              </div>
              {trackResult && <div style={{marginTop:'16px',color:trackResult.includes('Error') ? 'var(--red)' : '#27ae60',fontWeight:600}}>{trackResult}</div>}
            </div>
            <div className="track-status-legend">
              <h4 style={{fontSize:'.9rem',fontWeight:700,marginBottom:'14px',color:'#555'}}>Trip Status Stages</h4>
              <div className="status-step done"><span style={{background:'rgba(39, 174, 96, 0.15)',color:'#27ae60',borderRadius:'50%',padding:'4px',display:'inline-flex',width:'28px',height:'28px',justifyContent:'center',alignItems:'center'}}><svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg></span> Booking Confirmed</div>
              <div className="status-step"><span style={{background:'rgba(0, 0, 0, 0.05)',color:'#555',borderRadius:'50%',padding:'4px',display:'inline-flex',width:'28px',height:'28px',justifyContent:'center',alignItems:'center'}}><svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" strokeWidth="2"><circle cx="12" cy="12" r="4"></circle><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"></path></svg></span> Driver Assigned</div>
              <div className="status-step"><span style={{background:'rgba(0, 0, 0, 0.05)',color:'#555',borderRadius:'50%',padding:'4px',display:'inline-flex',width:'28px',height:'28px',justifyContent:'center',alignItems:'center'}}><svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path></svg></span> Driver On the Way</div>
              <div className="status-step"><span style={{background:'rgba(0, 0, 0, 0.05)',color:'#555',borderRadius:'50%',padding:'4px',display:'inline-flex',width:'28px',height:'28px',justifyContent:'center',alignItems:'center'}}><svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg></span> Trip Started</div>
              <div className="status-step"><span style={{background:'rgba(0, 0, 0, 0.05)',color:'#555',borderRadius:'50%',padding:'4px',display:'inline-flex',width:'28px',height:'28px',justifyContent:'center',alignItems:'center'}}><svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" strokeWidth="2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line></svg></span> Trip Completed</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad" id="pricing" style={{background:'#f9fafb'}}>
        <div className="container">
          <div className="sec-head reveal active">
            <div className="sec-label">Confirmed Fares</div>
            <h2 className="sec-title">One-Way Cab <span>Pricing</span></h2>
            <p className="sec-sub">Fixed rates from Nashik to major destinations</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
            marginBottom: '32px'
          }}>
            {/* Mumbai Pricing */}
            <div className="card reveal" style={{
              borderLeft: '4px solid #e67e22',
              padding: '24px'
            }}>
              <h3 style={{marginBottom: '16px', color: '#0d1b2a', fontSize: '1.1rem'}}>📍 Nashik ↔ Mumbai</h3>
              <table style={{width: '100%', borderCollapse: 'collapse'}}>
                <thead>
                  <tr style={{borderBottom: '2px solid #e5e7eb'}}>
                    <th style={{padding: '10px 0', textAlign: 'left', fontSize: '0.85rem', fontWeight: 700, color: '#6b7280'}}>Vehicle Type</th>
                    <th style={{padding: '10px 0', textAlign: 'right', fontSize: '0.85rem', fontWeight: 700, color: '#6b7280'}}>Fare</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{borderBottom: '1px solid #f3f4f6'}}>
                    <td style={{padding: '12px 0', color: '#1f2937'}}>Sedan (Dzire, Aura)</td>
                    <td style={{padding: '12px 0', textAlign: 'right', fontSize: '1rem', fontWeight: 700, color: '#d35400'}}>₹3,000</td>
                  </tr>
                  <tr style={{borderBottom: '1px solid #f3f4f6'}}>
                    <td style={{padding: '12px 0', color: '#1f2937'}}>SUV 6+1 (Innova, Ertiga)</td>
                    <td style={{padding: '12px 0', textAlign: 'right', fontSize: '1rem', fontWeight: 700, color: '#d35400'}}>₹3,500</td>
                  </tr>
                  <tr>
                    <td style={{padding: '12px 0', color: '#1f2937'}}>SUV 7+1 (Innova Crysta)</td>
                    <td style={{padding: '12px 0', textAlign: 'right', fontSize: '1rem', fontWeight: 700, color: '#d35400'}}>₹5,000</td>
                  </tr>
                </tbody>
              </table>
              <div style={{marginTop: '14px', fontSize: '0.85rem', color: '#6b7280'}}>💡 Distance: ~170 km | One-way service</div>
            </div>

            {/* Pune Pricing */}
            <div className="card reveal" style={{
              borderLeft: '4px solid #e67e22',
              padding: '24px'
            }}>
              <h3 style={{marginBottom: '16px', color: '#0d1b2a', fontSize: '1.1rem'}}>📍 Nashik ↔ Pune</h3>
              <table style={{width: '100%', borderCollapse: 'collapse'}}>
                <thead>
                  <tr style={{borderBottom: '2px solid #e5e7eb'}}>
                    <th style={{padding: '10px 0', textAlign: 'left', fontSize: '0.85rem', fontWeight: 700, color: '#6b7280'}}>Vehicle Type</th>
                    <th style={{padding: '10px 0', textAlign: 'right', fontSize: '0.85rem', fontWeight: 700, color: '#6b7280'}}>Fare</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{borderBottom: '1px solid #f3f4f6'}}>
                    <td style={{padding: '12px 0', color: '#1f2937'}}>Sedan (Dzire, Aura)</td>
                    <td style={{padding: '12px 0', textAlign: 'right', fontSize: '1rem', fontWeight: 700, color: '#d35400'}}>₹3,500</td>
                  </tr>
                  <tr style={{borderBottom: '1px solid #f3f4f6'}}>
                    <td style={{padding: '12px 0', color: '#1f2937'}}>SUV 6+1 (Innova, Ertiga)</td>
                    <td style={{padding: '12px 0', textAlign: 'right', fontSize: '1rem', fontWeight: 700, color: '#d35400'}}>₹4,500</td>
                  </tr>
                  <tr>
                    <td style={{padding: '12px 0', color: '#1f2937'}}>SUV 7+1 (Innova Crysta)</td>
                    <td style={{padding: '12px 0', textAlign: 'right', fontSize: '1rem', fontWeight: 700, color: '#d35400'}}>₹6,000</td>
                  </tr>
                </tbody>
              </table>
              <div style={{marginTop: '14px', fontSize: '0.85rem', color: '#6b7280'}}>💡 Distance: ~210 km | One-way service</div>
            </div>

            {/* Other Routes */}
            <div className="card reveal" style={{
              borderLeft: '4px solid #e67e22',
              padding: '24px'
            }}>
              <h3 style={{marginBottom: '16px', color: '#0d1b2a', fontSize: '1.1rem'}}>📍 Other Routes</h3>
              <ul style={{listStyle: 'none', padding: 0}}>
                <li style={{padding: '10px 0', borderBottom: '1px solid #f3f4f6', color: '#1f2937'}}>
                  <strong>Nashik → Shirdi:</strong> <span style={{color: '#d35400', fontWeight: 700}}>₹1,200-1,800</span>
                </li>
                <li style={{padding: '10px 0', borderBottom: '1px solid #f3f4f6', color: '#1f2937'}}>
                  <strong>Nashik → Aurangabad:</strong> <span style={{color: '#d35400', fontWeight: 700}}>₹2,500-3,500</span>
                </li>
                <li style={{padding: '10px 0', borderBottom: '1px solid #f3f4f6', color: '#1f2937'}}>
                  <strong>Nashik → Trimbakeshwar:</strong> <span style={{color: '#d35400', fontWeight: 700}}>₹600-900</span>
                </li>
                <li style={{padding: '10px 0', color: '#1f2937'}}>
                  <strong>Nashik → Saputara:</strong> <span style={{color: '#d35400', fontWeight: 700}}>₹1,400-2,000</span>
                </li>
              </ul>
              <div style={{marginTop: '14px', fontSize: '0.85rem', color: '#6b7280'}}>💡 Prices vary by vehicle type</div>
            </div>
          </div>

          <div style={{
            background: 'rgba(230, 126, 34, 0.08)',
            border: '1px solid rgba(230, 126, 34, 0.2)',
            borderRadius: '10px',
            padding: '20px',
            marginTop: '24px'
          }} className="reveal">
            <h4 style={{marginBottom: '10px', color: '#d35400', fontSize: '0.95rem'}}>✓ What's Included:</h4>
            <ul style={{margin: 0, paddingLeft: '20px', color: '#555', fontSize: '0.9rem', lineHeight: 1.6}}>
              <li>Professional driver with vehicle</li>
              <li>AC & comfortable seating</li>
              <li>Vehicle maintained & regularly serviced</li>
              <li>Basic insurance & documentation</li>
              <li>Fuel charges included</li>
              <li>24/7 customer support</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{background:'linear-gradient(135deg, #1a2332, #2a3f5a)'}}>
        <div className="container">
          <div className="sec-head reveal active">
            <div className="sec-label" style={{color:'var(--yellow)',background:'rgba(252,191,73,.1)',borderColor:'rgba(252,191,73,.25)'}}>Instant Estimate</div>
            <h2 className="sec-title" style={{color:'#fff'}}>Fare <span>Calculator</span></h2>
            <p className="sec-sub" style={{color:'rgba(255,255,255,.55)'}}>Get estimated fare before booking</p>
          </div>
          <div className="calc-wrap reveal active">
            <div className="calc-form">
              <div>
                <label>Select Route</label>
                <select value={route} onChange={e => setRoute(e.target.value)}>
                  <option value="">Choose Route</option>
                  <option>Nashik → Mumbai</option>
                  <option>Nashik → Pune</option>
                  <option>Nashik → Shirdi</option>
                  <option>Nashik → Aurangabad</option>
                  <option>Nashik → Trimbakeshwar</option>
                  <option>Nashik → Saputara</option>
                  <option value="Custom">Custom</option>
                </select>
              </div>
              {route === 'Custom' && (
                <div>
                  <label>Distance (km)</label>
                  <input type="number" value={km} onChange={e => setKm(e.target.value)} placeholder="e.g. 120" min="1"/>
                </div>
              )}
              <div>
                <label>Select Car</label>
                <select value={selectedCar} onChange={e => setSelectedCar(e.target.value)}>
                  <option value="">Choose Car</option>
                  {allCars.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label>Passengers</label>
                <input type="number" value={pax} onChange={e => setPax(e.target.value)} min="1" max="20" />
              </div>
            </div>
            <div className="calc-result">
              {!fareEstimate ? (
                <div className="calc-placeholder">
                  <span style={{display:'inline-block',marginBottom:'12px'}}><svg viewBox="0 0 24 24" width="48" height="48" stroke="#ccc" fill="none" strokeWidth="1.5"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="16" y1="14" x2="16" y2="18"></line></svg></span><p>Select route and car to see estimate</p>
                </div>
              ) : (
                <div style={{textAlign:'center',padding:'20px'}}>
                  <div style={{fontSize:'.9rem',color:'#666',marginBottom:'10px',textTransform:'uppercase',fontWeight:700,letterSpacing:'1px'}}>Estimated Fare</div>
                  <div style={{fontSize:'3rem',fontWeight:800,color:'var(--red)',lineHeight:1,marginBottom:'20px'}}>₹{fareEstimate.total.toLocaleString()}</div>
                  <div style={{display:'flex',justifyContent:'space-between',borderTop:'1px solid #eee',paddingTop:'15px',marginBottom:'10px',fontSize:'.9rem'}}><span>Base Fare:</span> <strong>₹{fareEstimate.base.toLocaleString()}</strong></div>
                  <div style={{display:'flex',justifyContent:'space-between',borderBottom:'1px solid #eee',paddingBottom:'15px',marginBottom:'20px',fontSize:'.9rem'}}><span>Est. Tolls/State Tax:</span> <strong>{fareEstimate.toll > 0 ? `₹${fareEstimate.toll}` : 'Included/N/A'}</strong></div>
                  <a href={`https://wa.me/919270599596?text=Hi+I+want+to+book+${selectedCar}+for+${route}`} className="btn btn-red btn-full" target="_blank" rel="noreferrer">Book Now →</a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{background:'var(--off-white)'}}>
        <div className="container">
          <div className="sec-head reveal active">
            <div className="sec-label">Good to Know</div>
            <h2 className="sec-title">Rental <span>Policies</span></h2>
          </div>
          <div className="policy-grid">
            <div className="policy-card reveal active d1"><span className="p-ico"><svg viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" fill="none" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg></span><h4>Minimum 4 Hours</h4><p>Local: min 4 hrs / 40 km</p></div>
            <div className="policy-card reveal active d2"><span className="p-ico"><svg viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" fill="none" strokeWidth="2"><rect x="3" y="5" width="12" height="16" rx="2"></rect><path d="M3 9h12 M15 7h4v5l-4 3"></path></svg></span><h4>Fuel Included</h4><p>All prices include fuel</p></div>
            <div className="policy-card reveal active d3"><span className="p-ico"><svg viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" fill="none" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path></svg></span><h4>Toll Extra</h4><p>Toll paid by customer</p></div>
            <div className="policy-card reveal active d1"><span className="p-ico"><svg viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" fill="none" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg></span><h4>Night Surcharge</h4><p>11 PM - 5 AM surcharge</p></div>
            <div className="policy-card reveal active d2"><span className="p-ico"><svg viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" fill="none" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg></span><h4>Pay After Trip</h4><p>No advance for local trips</p></div>
            <div className="policy-card reveal active d3"><span className="p-ico"><svg viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" fill="none" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg></span><h4>Free Cancel</h4><p>Cancel 2hrs before - free</p></div>
          </div>
        </div>
      </section>

    </main>
  );
}

export default CabServices;
