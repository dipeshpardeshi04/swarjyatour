import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  getCars, getPackages, getEnquiries,
  addCar, updateCar, deleteCar,
  addPackage, updatePackage, deletePackage,
  deleteEnquiry, getReviews, updateReviewStatus, deleteReview
} from '../api';

const ADMIN_PASS = 'swarajya2025';

function AdminDashboard() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(() => sessionStorage.getItem('st_admin') === '1');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState('');

  // Data
  const [cars, setCars] = useState([]);
  const [packages, setPackages] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [bookings] = useState([]);
  const [pkgFilter, setPkgFilter] = useState('all');
  const [enqFilter, setEnqFilter] = useState('all');
  const [carSearch, setCarSearch] = useState('');
  const [pkgSearch, setPkgSearch] = useState('');

  // Modals
  const [carModal, setCarModal] = useState(false);
  const [pkgModal, setPkgModal] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [editingPkg, setEditingPkg] = useState(null);
  const [carForm, setCarForm] = useState({ name: '', sub: '', type: '', emoji: '🚗', gradient: '', tags: '', desc: '', pricing: 'Local (4 hrs/40 km)|₹700\nFull Day (8 hrs/80 km)|₹1,200\nNashik → Mumbai|₹2,800\nPer KM (extra)|₹12/km', imageStr: '' });
  const [pkgForm, setPkgForm] = useState({ name: '', cat: '', emoji: '', badge: '', duration: '', capacity: '', price: '₹ ', gradient: '', desc: '', includes: '' });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const loadData = useCallback(() => {
    getCars().then(setCars);
    getPackages().then(setPackages);
    getEnquiries().then(setEnquiries);
    getReviews().then(setReviews);
  }, []);

  useEffect(() => {
    if (isLoggedIn) loadData();
  }, [isLoggedIn, loadData]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASS) {
      sessionStorage.setItem('st_admin', '1');
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Incorrect password. Try again.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('st_admin');
    setIsLoggedIn(false);
    setPassword('');
  };

  const showTab = (tab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  // Car CRUD
  const openCarModal = (car = null) => {
    if (car) {
      setEditingCar(car);
      setCarForm({
        name: car.name, sub: car.sub, type: car.carType || '', emoji: car.emoji,
        gradient: car.gradient, tags: (car.tags || []).join(', '),
        desc: car.desc, pricing: (car.pricing || []).map(p => p.join('|')).join('\n'),
        imageStr: ''
      });
    } else {
      setEditingCar(null);
      setCarForm({ name: '', sub: '', type: '', emoji: '🚗', gradient: 'linear-gradient(135deg,#2c3e50,#3d5a80)', tags: '', desc: '', pricing: 'Local (4 hrs/40 km)|₹700\nFull Day (8 hrs/80 km)|₹1,200\nNashik → Mumbai|₹2,800\nPer KM (extra)|₹12/km', imageStr: '' });
    }
    setCarModal(true);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCarForm(prev => ({ ...prev, imageStr: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const saveCar = async (e) => {
    e.preventDefault();
    const pricingRows = carForm.pricing.split('\n').filter(Boolean).map(r => r.split('|').map(s => s.trim()));
    const tagsArray = carForm.tags.split(',').map(t => t.trim()).filter(Boolean);
    if (carForm.type && !tagsArray.includes(carForm.type)) {
      tagsArray.push(carForm.type);
    }
    const carData = {
      name: carForm.name, sub: carForm.sub, carType: carForm.type, emoji: carForm.emoji,
      gradient: carForm.gradient, tags: tagsArray,
      desc: carForm.desc, pricing: pricingRows, photos: editingCar?.photos || [],
      imageStr: carForm.imageStr
    };
    if (editingCar) {
      await updateCar(editingCar.id, carData);
      showToast('Car updated!');
    } else {
      await addCar(carData);
      showToast('Car added!');
    }
    setCarModal(false);
    loadData();
  };

  const handleDeleteCar = async (id) => {
    if (!window.confirm('Delete this car?')) return;
    await deleteCar(id);
    showToast('Car deleted.');
    loadData();
  };

  // Package CRUD
  const openPkgModal = (pkg = null) => {
    if (pkg) {
      setEditingPkg(pkg);
      setPkgForm({
        name: pkg.name, cat: pkg.cat, emoji: pkg.emoji,
        badge: pkg.badge, duration: pkg.duration, capacity: pkg.capacity,
        price: pkg.price, gradient: pkg.gradient, desc: pkg.desc, includes: pkg.includes
      });
    } else {
      setEditingPkg(null);
      setPkgForm({ name: '', cat: '', emoji: '🕌', badge: '', duration: '', capacity: '', price: '₹ ', gradient: '', desc: '', includes: '' });
    }
    setPkgModal(true);
  };

  const savePkg = async (e) => {
    e.preventDefault();
    const pkgData = { ...pkgForm, photos: editingPkg?.photos || ['/defaultpacckage.png'] };
    if (editingPkg) {
      await updatePackage(editingPkg.id, pkgData);
      showToast('Package updated!');
    } else {
      await addPackage(pkgData);
      showToast('Package added!');
    }
    setPkgModal(false);
    loadData();
  };

  const handleDeletePkg = async (id) => {
    if (!window.confirm('Delete this package?')) return;
    await deletePackage(id);
    showToast('Package deleted.');
    loadData();
  };

  const handleDeleteEnq = async (id) => {
    if (!window.confirm('Delete this enquiry?')) return;
    await deleteEnquiry(id);
    showToast('Enquiry deleted.');
    loadData();
  };

  const handleReviewToggle = async (id, currentStatus) => {
    if (!window.confirm(`Are you sure you want to ${currentStatus ? 'hide' : 'approve'} this review?`)) return;
    try {
      await updateReviewStatus(id, !currentStatus);
      showToast('Review status updated.');
      loadData();
    } catch (e) {
      alert('Error updating review status.');
    }
  };

  const handleReviewDelete = async (id) => {
    if (!window.confirm('Delete this review permanently?')) return;
    try {
      await deleteReview(id);
      showToast('Review deleted.');
      loadData();
    } catch (e) {
      alert('Error deleting review.');
    }
  };

  const exportData = () => {
    const data = { cars, packages, enquiries };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'swarajya_data.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Export started!');
  };

  const today = new Date().toISOString().split('T')[0];
  const todayBookings = bookings.filter(b => b.date === today).length;
  const upcomingBookings = bookings.filter(b => b.date >= today).length;

  // FILTERED LISTS
  const filteredCars = cars.filter(c => !carSearch || c.name.toLowerCase().includes(carSearch.toLowerCase()));
  const filteredPkgs = packages.filter(p => {
    if (pkgFilter !== 'all' && p.cat !== pkgFilter) return false;
    if (pkgSearch && !p.name.toLowerCase().includes(pkgSearch.toLowerCase())) return false;
    return true;
  });
  const filteredEnqs = enquiries.filter(e => {
    if (enqFilter === 'all') return true;
    if (enqFilter === 'kumbh') return (e.service || '').toLowerCase().includes('kumbh');
    if (enqFilter === 'car') return (e.service || '').toLowerCase().includes('car');
    return true;
  });

  if (!isLoggedIn) {
    return (
      <div className="admin-body">
        <div className="admin-login-screen" style={{display:'flex'}}>
          <div className="login-card">
            <div className="login-logo"><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M5 10l1.5-4.5A2 2 0 018.4 4h7.2a2 2 0 011.9 1.5L19 10m-16 0v8a2 2 0 002 2h14a2 2 0 002-2v-8m-4 4a2 2 0 110-4 2 2 0 010 4zm-12 0a2 2 0 110-4 2 2 0 010 4z" /></svg></div>
            <h2>Swarajya Travels</h2>
            <p className="login-sub">Admin Dashboard</p>
            <form onSubmit={handleLogin}>
              <div className="form-group" style={{marginTop:'24px',textAlign:'left'}}>
                <label>Password</label>
                <div className="pass-wrap">
                  <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter admin password" autoComplete="current-password" required />
                  <button type="button" className="pass-toggle" onClick={() => setShowPass(!showPass)}>{showPass ? '🙈' : '👁'}</button>
                </div>
              </div>
              {loginError && <div className="admin-error" style={{display:'block'}}>{loginError}</div>}
              <button type="submit" className="btn btn-primary btn-full" style={{marginTop:'18px'}}>Login →</button>
            </form>
            <Link to="/" className="back-link">← Back to Website</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-body">
      <div id="adminDashboard">
        {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>}
        <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`} id="adminSidebar">
          <div className="sidebar-brand">
            <div style={{display:'flex', alignItems:'center', gap:'12px'}}>
              <span><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M5 10l1.5-4.5A2 2 0 018.4 4h7.2a2 2 0 011.9 1.5L19 10m-16 0v8a2 2 0 002 2h14a2 2 0 002-2v-8m-4 4a2 2 0 110-4 2 2 0 010 4zm-12 0a2 2 0 110-4 2 2 0 010 4z" /></svg></span>
              <div><strong>Swarajya</strong><small>Admin Panel</small></div>
            </div>
            <button className="sidebar-close-mobile" onClick={() => setSidebarOpen(false)}>✕</button>
          </div>
          <nav className="sidebar-nav">
            <button className={`admin-nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => { showTab('dashboard'); setSidebarOpen(false); }}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg> Dashboard</button>
            <button className={`admin-nav-btn ${activeTab === 'prices' ? 'active' : ''}`} onClick={() => { showTab('prices'); setSidebarOpen(false); }} style={{background:'rgba(243,156,18,.15)',color:'#f39c12',fontWeight:700}}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> Update Prices</button>
            <button className={`admin-nav-btn ${activeTab === 'bookings' ? 'active' : ''}`} onClick={() => { showTab('bookings'); setSidebarOpen(false); }}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg> Bookings</button>
            <button className={`admin-nav-btn ${activeTab === 'cars' ? 'active' : ''}`} onClick={() => { showTab('cars'); setSidebarOpen(false); }}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M5 10l1.5-4.5A2 2 0 018.4 4h7.2a2 2 0 011.9 1.5L19 10m-16 0v8a2 2 0 002 2h14a2 2 0 002-2v-8m-4 4a2 2 0 110-4 2 2 0 010 4zm-12 0a2 2 0 110-4 2 2 0 010 4z" /></svg> Cars</button>
            <button className={`admin-nav-btn ${activeTab === 'packages' ? 'active' : ''}`} onClick={() => { showTab('packages'); setSidebarOpen(false); }}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg> Packages</button>
            <button className={`admin-nav-btn ${activeTab === 'enquiries' ? 'active' : ''}`} onClick={() => { showTab('enquiries'); setSidebarOpen(false); }}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg> Enquiries</button>
            <button className={`admin-nav-btn ${activeTab === 'reviews' ? 'active' : ''}`} onClick={() => { showTab('reviews'); setSidebarOpen(false); }}>⭐ Reviews</button>
            <button className={`admin-nav-btn ${activeTab === 'report' ? 'active' : ''}`} onClick={() => { showTab('report'); setSidebarOpen(false); }}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg> Report</button>
            <button className={`admin-nav-btn ${activeTab === 'maintenance' ? 'active' : ''}`} onClick={() => { showTab('maintenance'); setSidebarOpen(false); }}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> Maintenance</button>
            <button className={`admin-nav-btn ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => { showTab('settings'); setSidebarOpen(false); }}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> Settings</button>
          </nav>
          <div className="sidebar-footer">
            <Link to="/" target="_blank" className="sidebar-link"><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg> View Website</Link>
            <button className="admin-logout-btn" onClick={handleLogout}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg> Logout</button>
          </div>
        </aside>

        <div className="admin-content">
          <header className="admin-topbar">
            <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
            <h1 id="adminPageTitle">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
            <div className="admin-topbar-right">
              <button className="btn btn-sm btn-outline" onClick={exportData}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg> Export</button>
            </div>
          </header>

          <main className="admin-main">

            {/* === DASHBOARD TAB === */}
            {activeTab === 'dashboard' && (
              <div>
                <div className="dash-stats" style={{marginBottom:"20px"}}>
                  <div className="dash-stat-card dash-red"><div className="dash-stat-icon"><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></div><div><div className="dash-stat-num">{bookings.length}</div><div className="dash-stat-label">Total Bookings</div></div></div>
                  <div className="dash-stat-card" style={{borderLeftColor:'#8e44ad'}}><div className="dash-stat-icon">🚀</div><div><div className="dash-stat-num">{upcomingBookings}</div><div className="dash-stat-label">Upcoming Trips</div></div></div>
                  <div className="dash-stat-card dash-gold"><div className="dash-stat-icon">🌟</div><div><div className="dash-stat-num">{todayBookings}</div><div className="dash-stat-label">Today</div></div></div>
                  <div className="dash-stat-card dash-red"><div className="dash-stat-icon"><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M5 10l1.5-4.5A2 2 0 018.4 4h7.2a2 2 0 011.9 1.5L19 10m-16 0v8a2 2 0 002 2h14a2 2 0 002-2v-8m-4 4a2 2 0 110-4 2 2 0 010 4zm-12 0a2 2 0 110-4 2 2 0 010 4z" /></svg></div><div><div className="dash-stat-num">{cars.length}</div><div className="dash-stat-label">Cars</div></div></div>
                  <div className="dash-stat-card dash-blue"><div className="dash-stat-icon"><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg></div><div><div className="dash-stat-num">{packages.length}</div><div className="dash-stat-label">Packages</div></div></div>
                  <div className="dash-stat-card dash-green"><div className="dash-stat-icon"><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg></div><div><div className="dash-stat-num">{enquiries.length}</div><div className="dash-stat-label">Enquiries</div></div></div>
                </div>
                <div className="dash-grid dash-grid-top" style={{marginBottom:"18px"}}>
                  <div className="dash-panel">
                    <div className="dash-panel-header"><h3>🚀 Upcoming Trips</h3><button className="btn btn-sm btn-outline" onClick={() => { showTab('bookings'); setSidebarOpen(false); }}>View All →</button></div>
                    <p style={{color:'#999',fontSize:'.85rem'}}>No upcoming trips.</p>
                  </div>
                  <div className="dash-panel">
                    <div className="dash-panel-header"><h3>⚡ Quick Actions</h3></div>
                    <div className="quick-actions">
                      <button className="qa-btn" onClick={() => { showTab('cars'); openCarModal(); }}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M5 10l1.5-4.5A2 2 0 018.4 4h7.2a2 2 0 011.9 1.5L19 10m-16 0v8a2 2 0 002 2h14a2 2 0 002-2v-8m-4 4a2 2 0 110-4 2 2 0 010 4zm-12 0a2 2 0 110-4 2 2 0 010 4z" /></svg> Add Car</button>
                      <button className="qa-btn" onClick={() => { showTab('packages'); openPkgModal(); }}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg> Add Package</button>
                      <button className="qa-btn" onClick={() => { showTab('bookings'); setSidebarOpen(false); }}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg> Bookings</button>
                      <button className="qa-btn" onClick={() => { showTab('report'); setSidebarOpen(false); }}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg> Report</button>
                      <Link to="/" target="_blank" className="qa-btn"><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg> Website</Link>
                      <button className="qa-btn" onClick={exportData}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg> Export</button>
                    </div>
                  </div>
                </div>
                <div className="dash-grid">
                  <div className="dash-panel">
                    <div className="dash-panel-header"><h3><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg> Recent Enquiries</h3></div>
                    {enquiries.slice(0, 5).map(enq => (
                      <div key={enq.id} style={{padding:'10px 0',borderBottom:'1px solid #f5f5f5',fontSize:'.85rem'}}>
                        <strong>{enq.name}</strong> · {enq.phone} <br/>
                        <span style={{color:'#888'}}>{enq.service} — {enq.dest}</span>
                      </div>
                    ))}
                    {enquiries.length === 0 && <p style={{color:'#999',fontSize:'.85rem'}}>No enquiries yet.</p>}
                  </div>
                  <div className="dash-panel">
                    <div className="dash-panel-header"><h3><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> Maintenance Alerts</h3><button className="btn btn-sm btn-outline" onClick={() => { showTab('maintenance'); setSidebarOpen(false); }}>View →</button></div>
                    <p style={{color:'#27ae60',fontSize:'.85rem'}}><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> All vehicles OK.</p>
                  </div>
                </div>
              </div>
            )}

            {/* === PRICES TAB === */}
            {activeTab === 'prices' && (
              <div>
                <div className="admin-tab-header">
                  <h2><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> Update Prices</h2>
                  <span style={{fontSize:'.83rem',background:'#fff8e1',padding:'5px 14px',borderRadius:'99px',border:'1px solid #f39c12',color:'#b7791f'}}>Client-friendly · Just change the number &amp; save</span>
                </div>
                <div style={{background:'#fff8e1',border:'2px solid #f39c12',borderRadius:'14px',padding:'20px 24px',marginBottom:'28px'}}>
                  <p style={{fontSize:'.92rem',fontWeight:700,color:'#b7791f',marginBottom:'4px'}}>👋 How to change a price:</p>
                  <p style={{fontSize:'.85rem',color:'#b7791f',lineHeight:'1.7'}}>1. Find the trip you want to change below → 2. Click on the price → 3. Type the new price → 4. Click ✅ Save</p>
                </div>
                <h3 style={{fontSize:'1rem',fontWeight:700,marginBottom:'16px',color:'#333'}}>🚗 Car Prices</h3>
                <div className="responsive-grid" style={{marginBottom:"32px"}}>
                  {cars.map(car => (
                    <div key={car.id} style={{background:'#fff',borderRadius:'12px',border:'1px solid #eee',padding:'16px'}}>
                      <h4 style={{marginBottom:'12px'}}>{car.name}</h4>
                      {(car.pricing || []).map((p, i) => (
                        <div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'6px 0',borderBottom:'1px solid #f5f5f5'}}>
                          <span style={{fontSize:'.85rem',color:'#555'}}>{p[0]}</span>
                          <strong style={{color:'var(--red)'}}>{p[1]}</strong>
                        </div>
                      ))}
                      <button className="btn btn-sm btn-outline" style={{marginTop:'10px'}} onClick={() => { showTab('cars'); openCarModal(car); }}><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg> Edit Prices</button>
                    </div>
                  ))}
                </div>
                <h3 style={{fontSize:'1rem',fontWeight:700,marginBottom:'16px',color:'#333'}}>📦 Package Prices</h3>
                <div className="responsive-grid" style={{gap:"12px"}}>
                  {packages.map(pkg => (
                    <div key={pkg.id} style={{background:'#fff',borderRadius:'12px',border:'1px solid #eee',padding:'16px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                      <div>
                        <div style={{fontWeight:700,fontSize:'.9rem'}}>{pkg.name}</div>
                        <div style={{color:'#888',fontSize:'.8rem'}}>{pkg.badge}</div>
                      </div>
                      <div style={{textAlign:'right'}}>
                        <div style={{color:'var(--red)',fontWeight:800,fontSize:'1.1rem'}}>{pkg.price}</div>
                        <button className="btn btn-sm btn-outline" style={{marginTop:'4px',fontSize:'.72rem'}} onClick={() => { showTab('packages'); openPkgModal(pkg); }}><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg> Edit</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* === CARS TAB === */}
            {activeTab === 'cars' && (
              <div>
                <div className="admin-tab-header">
                  <div style={{display:'flex', alignItems:'center', gap:'10px'}}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M5 10l1.5-4.5A2 2 0 018.4 4h7.2a2 2 0 011.9 1.5L19 10m-16 0v8a2 2 0 002 2h14a2 2 0 002-2v-8m-4 4a2 2 0 110-4 2 2 0 010 4zm-12 0a2 2 0 110-4 2 2 0 010 4z" /></svg> <h2>Manage Cars</h2></div>
                  <div style={{display:'flex',gap:'10px',alignItems:'center',flexWrap:'wrap'}}>
                    <div className="search-box"><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{color:"#a1a1aa"}}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg><input type="text" placeholder="Search cars…" value={carSearch} onChange={e => setCarSearch(e.target.value)} /></div>
                    <button className="btn btn-primary btn-sm" onClick={() => openCarModal()}>+ Add Car</button>
                  </div>
                </div>
                <div className="admin-cards-grid">
                  {filteredCars.map(car => (
                    <div key={car.id} className="admin-item-card">
                      <div className="admin-item-body">
                        <h4>{car.name}</h4>
                        <div className="item-sub">{car.sub}</div>
                        <p style={{fontSize:'.85rem',color:'var(--admin-text-sub)',margin:'8px 0'}}>{car.desc}</p>
                        
                        <div className="item-tags">
                          {(car.tags || []).map((t, i) => <span key={i} className="item-meta">{t}</span>)}
                        </div>
                        
                        <div style={{marginTop:'12px', display:'flex', flexDirection:'column', gap:'4px', background:'#f8fafc', padding:'8px 12px', borderRadius:'6px', border:'1px solid var(--admin-border)'}}>
                          {(car.pricing || []).slice(0, 3).map((p, i) => (
                            <div key={i} style={{display:'flex', justifyContent:'space-between', fontSize:'.85rem'}}>
                              <span style={{color:'var(--admin-text-sub)'}}>{p[0]}</span>
                              <strong style={{color:'var(--admin-text-main)'}}>{p[1]}</strong>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="admin-item-actions">
                        <button className="btn btn-sm btn-outline" onClick={() => openCarModal(car)}>Edit</button>
                        <button className="btn btn-sm btn-danger" onClick={() => handleDeleteCar(car.id)}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* === PACKAGES TAB === */}
            {activeTab === 'packages' && (
              <div>
                <div className="admin-tab-header">
                  <div style={{display:'flex', alignItems:'center', gap:'10px'}}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg> <h2>Manage Packages</h2></div>
                  <div style={{display:'flex',gap:'10px',alignItems:'center',flexWrap:'wrap'}}>
                    <div className="search-box"><svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg><input type="text" placeholder="Search packages..." value={pkgSearch} onChange={e => setPkgSearch(e.target.value)} /></div>
                    <button className="btn btn-primary btn-sm" onClick={() => openPkgModal()}>+ Add Package</button>
                  </div>
                </div>
                <div className="admin-filters" style={{justifyContent:'flex-start',marginBottom:'20px'}}>
                  {['all','kumbh','outdoor','indoor','oneside'].map(f => (
                    <button key={f} className={`admin-filter-btn ${pkgFilter === f ? 'active' : ''}`} onClick={() => setPkgFilter(f)}>
                      {f === 'all' ? 'All Packages' : f === 'kumbh' ? 'Kumbh Mela' : f === 'outdoor' ? 'Outdoor Travel' : f === 'indoor' ? 'Local City' : 'One-Way Drop'}
                    </button>
                  ))}
                </div>
                <div className="admin-cards-grid">
                  {filteredPkgs.map(pkg => (
                    <div key={pkg.id} className="admin-item-card">
                      <div className="admin-item-body">
                        <h4>{pkg.name} {pkg.badge && <span className="item-meta" style={{marginLeft:'8px',background:'var(--admin-red)',color:'#fff',border:'none'}}>{pkg.badge}</span>}</h4>
                        <p style={{fontSize:'.85rem',color:'var(--admin-text-sub)',margin:'8px 0'}}>{pkg.desc}</p>
                        <div className="item-price-hint" style={{fontSize:'1rem'}}><strong>{pkg.price}</strong></div>
                      </div>
                      
                      <div className="admin-item-actions">
                        <button className="btn btn-sm btn-outline" onClick={() => openPkgModal(pkg)}>Edit</button>
                        <button className="btn btn-sm btn-danger" onClick={() => handleDeletePkg(pkg.id)}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* === ENQUIRIES TAB === */}
            {activeTab === 'enquiries' && (
              <div>
                <div className="admin-tab-header">
                  <h2><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg> Enquiries</h2>
                  <button className="btn btn-sm btn-danger" onClick={() => { if(window.confirm('Clear all enquiries?')) { enquiries.forEach(e => deleteEnquiry(e.id)); loadData(); }}}>🗑 Clear All</button>
                </div>
                <div className="admin-filters" style={{justifyContent:'flex-start',marginBottom:'20px'}}>
                  {[['all','All Enquiries'],['kumbh','Kumbh'],['car','Car Rental'],['tour','Tour Packages']].map(([f, l]) => (
                    <button key={f} className={`admin-filter-btn ${enqFilter === f ? 'active' : ''}`} onClick={() => setEnqFilter(f)}>{l}</button>
                  ))}
                </div>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead><tr><th>Name</th><th>Phone</th><th>Service</th><th>Date</th><th>Dest</th><th>Msg</th><th>Actions</th></tr></thead>
                    <tbody>
                      {filteredEnqs.map(enq => (
                        <tr key={enq.id}>
                          <td><strong>{enq.name}</strong></td>
                          <td><a href={`tel:${enq.phone}`}>{enq.phone}</a></td>
                          <td><span className="tag-badge">{enq.service}</span></td>
                          <td>{enq.date}</td>
                          <td>{enq.dest}</td>
                          <td>{enq.msg || '—'}</td>
                          <td>
                            <a href={`https://wa.me/91${enq.phone}?text=Hi+${enq.name}+regarding+your+enquiry`} className="btn btn-sm btn-wa" target="_blank" rel="noreferrer">💬</a>
                            <button className="btn btn-sm btn-danger" style={{marginLeft:'4px'}} onClick={() => handleDeleteEnq(enq.id)}>🗑</button>
                          </td>
                        </tr>
                      ))}
                      {filteredEnqs.length === 0 && <tr><td colSpan={7} style={{textAlign:'center',color:'#999',padding:'30px'}}>No enquiries.</td></tr>}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* === BOOKINGS TAB === */}
            {activeTab === 'bookings' && (
              <div>
                <div className="admin-tab-header"><h2><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg> Bookings &amp; Trip Status</h2><span style={{fontSize:'.82rem',color:'#888'}}>Update trip status to notify customers</span></div>
                <p style={{color:'#999',textAlign:'center',padding:'40px'}}>No bookings yet. Bookings will appear here after customers use the Car Rental page.</p>
              </div>
            )}

            {/* === REPORT TAB === */}
            {activeTab === 'reviews' && (
                <div>
                  <div className="admin-tab-header"><h2>⭐ Manage Reviews</h2></div>
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Author</th>
                          <th>Tour</th>
                          <th>Rating</th>
                          <th>Review Text</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {reviews.length === 0 ? (
                          <tr><td colSpan="7" style={{textAlign:'center'}}>No reviews found.</td></tr>
                        ) : reviews.map(r => (
                          <tr key={r._id}>
                            <td data-label="Date">{new Date(r.created_at).toLocaleDateString()}</td>
                            <td data-label="Author"><strong>{r.author}</strong></td>
                            <td data-label="Tour">{r.tour}</td>
                            <td data-label="Rating">{'⭐'.repeat(r.rating || 5)}</td>
                            <td data-label="Review" style={{maxWidth:'250px', whiteSpace:'normal', fontSize:'0.85rem'}}>"{r.text}"</td>
                            <td data-label="Status">
                              <span style={{
                                background: r.approved ? '#d4edda' : '#f8d7da', 
                                color: r.approved ? '#155724' : '#721c24', 
                                padding: '4px 8px', borderRadius: '12px', fontSize: '0.75rem'
                              }}>
                                {r.approved ? 'Approved' : 'Hidden'}
                              </span>
                            </td>
                            <td data-label="Actions">
                              <button className="btn btn-sm" style={{background: r.approved ? '#f39c12' : '#27ae60', color:'#fff', marginRight:'5px'}} onClick={() => handleReviewToggle(r._id, r.approved)}>
                                {r.approved ? 'Hide' : 'Approve'}
                              </button>
                              <button className="btn btn-sm btn-danger" onClick={() => handleReviewDelete(r._id)}>🗑️</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            {activeTab === 'report' && (
              <div>
                <div className="admin-tab-header"><div style={{display:'flex', alignItems:'center', gap:'10px'}}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg> <h2>Monthly Report</h2></div></div>
                <div className="responsive-grid">
                  <div className="dash-panel"><h3>Total Enquiries</h3><div style={{fontSize:'3rem',fontWeight:800,color:'var(--red)'}}>{enquiries.length}</div></div>
                  <div className="dash-panel"><h3>Total Cars</h3><div style={{fontSize:'3rem',fontWeight:800,color:'#2980b9'}}>{cars.length}</div></div>
                  <div className="dash-panel"><h3>Total Packages</h3><div style={{fontSize:'3rem',fontWeight:800,color:'#27ae60'}}>{packages.length}</div></div>
                  <div className="dash-panel"><h3>Service Breakdown</h3>
                    {['Kumbh Mela Package','Outdoor Tour','Local Sightseeing','One-Way Drop','Car Rental'].map(svc => {
                      const count = enquiries.filter(e => e.service === svc).length;
                      return count > 0 ? <div key={svc} style={{display:'flex',justifyContent:'space-between',padding:'4px 0',fontSize:'.85rem'}}><span>{svc}</span><strong>{count}</strong></div> : null;
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* === MAINTENANCE TAB === */}
            {activeTab === 'maintenance' && (
              <div>
                <div className="admin-tab-header"><div style={{display:'flex', alignItems:'center', gap:'10px'}}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> <h2>Vehicle Maintenance</h2></div><span style={{fontSize:'.82rem',color:'#888'}}>Service reminders for your fleet</span></div>
                <div className="admin-cards-grid">
                  {cars.map(car => (
                    <div key={car.id} className="dash-panel">
                      <h3>{car.name}</h3>
                      <p style={{color:'#27ae60',fontWeight:600}}><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> All OK — No alerts</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* === SETTINGS TAB === */}
            {activeTab === 'settings' && (
              <div>
                <div className="admin-tab-header"><h2><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> Settings</h2></div>
                <div className="settings-grid">
                  <div className="settings-panel">
                    <h3>Business Info</h3>
                    <form onSubmit={e => { e.preventDefault(); showToast('Settings saved!'); }}>
                      <div className="form-group"><label>Phone Number</label><input type="text" placeholder="+91-9270599596" /></div>
                      <div className="form-group"><label>WhatsApp Number</label><input type="text" placeholder="919270599596" /></div>
                      <div className="form-group"><label>Address</label><input type="text" placeholder="Nashik, Maharashtra" /></div>
                      <div className="form-group"><label>Tagline</label><input type="text" placeholder="Nashik's Trusted Travel Partner" /></div>
                      <button type="submit" className="btn btn-primary" style={{marginTop:'8px'}}>Save Settings</button>
                    </form>
                  </div>
                  <div className="settings-panel">
                    <h3>Data Management</h3>
                    <p style={{color:'#666',fontSize:'0.9rem',marginBottom:'16px'}}>Export your data as JSON or reset to defaults.</p>
                    <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
                      <button className="btn btn-primary btn-sm" onClick={exportData}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg> Export All Data (JSON)</button>
                    </div>
                    <div style={{marginTop:'24px',padding:'16px',background:'#fff8e1',borderRadius:'8px',fontSize:'0.85rem',color:'#666'}}>
                      <strong>Admin Password:</strong> swarajya2025<br/>
                      <span style={{fontSize:'0.8rem'}}>Change this in the server's environment.</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </main>
        </div>
      </div>

      {/* === CAR MODAL === */}
      {carModal && (
        <div className="admin-modal" style={{display:'flex'}} onClick={e => e.target === e.currentTarget && setCarModal(false)}>
          <div className="admin-modal-box">
            <div className="admin-modal-header">
              <h3>{editingCar ? 'Edit Car' : 'Add New Car'}</h3>
              <button className="modal-close" onClick={() => setCarModal(false)}>✕</button>
            </div>
            <form onSubmit={saveCar}>
              <div className="modal-section"><div className="modal-section-title" style={{display:'flex', alignItems:'center', gap:'8px'}}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M5 10l1.5-4.5A2 2 0 018.4 4h7.2a2 2 0 011.9 1.5L19 10m-16 0v8a2 2 0 002 2h14a2 2 0 002-2v-8m-4 4a2 2 0 110-4 2 2 0 010 4zm-12 0a2 2 0 110-4 2 2 0 010 4z" /></svg> Car Details</div>
                <div className="admin-form-grid">
                  <div className="form-group"><label>Car Name *</label><input list="car-names" type="text" value={carForm.name} onChange={e => setCarForm({...carForm, name: e.target.value})} placeholder="e.g. Maruti Suzuki Ertiga MPV" required />
                  <datalist id="car-names">
                    <option value="Maruti Suzuki Ertiga MPV" />
                    <option value="Toyota Innova Crysta Premium MPV" />
                    <option value="Toyota Innova Hycross Premium MPV" />
                    <option value="Toyota Rumion MPV" />
                    <option value="Maruti Suzuki XL6 Premium MPV" />
                    <option value="Kia Carens MPV" />
                    <option value="Renault Triber MPV" />
                    <option value="Maruti Suzuki Dzire Sedan" />
                    <option value="Honda Amaze Sedan" />
                    <option value="Hyundai Aura Sedan" />
                    <option value="Tata Tigor Sedan" />
                    <option value="Hyundai Verna Premium Sedan" />
                    <option value="Maruti Suzuki Swift Hatchback" />
                    <option value="Tata Tiago Hatchback" />
                    <option value="Hyundai Grand i10 Nios Hatchback" />
                    <option value="Mahindra Bolero SUV" />
                    <option value="Mahindra Bolero Neo SUV" />
                    <option value="Mahindra Scorpio-N SUV" />
                    <option value="Mahindra XUV700 Premium SUV" />
                    <option value="Toyota Fortuner Luxury SUV" />
                  </datalist></div>
                  <div className="form-group"><label>Car Type *</label>
                    <select value={carForm.type} onChange={e => setCarForm({...carForm, type: e.target.value})} required>
                      <option value="">Select Type</option>
                      <option value="Sedan">Sedan</option>
                      <option value="MUV">MUV</option>
                      <option value="SUV">SUV</option>
                      <option value="Tempo Travel">Tempo Travel</option>
                      <option value="Bus/Mini">Bus/Mini</option>
                    </select>
                  </div>
                  <div className="form-group"><label>Subtitle</label><input type="text" value={carForm.sub} onChange={e => setCarForm({...carForm, sub: e.target.value})} placeholder="e.g. Sedan • AC • 4+1 Seater" /></div>
                  
                  
                  <div className="form-group form-group-full"><label>Features / Tags <span className="hint">(comma separated)</span></label><input type="text" value={carForm.tags} onChange={e => setCarForm({...carForm, tags: e.target.value})} placeholder="AC, 4 Seater, Sedan, GPS" /></div>
                  <div className="form-group form-group-full"><label>Description</label><textarea value={carForm.desc} onChange={e => setCarForm({...carForm, desc: e.target.value})} rows="2" placeholder="Brief description..."></textarea></div>
                  <div className="form-group form-group-full">
                    <label>Car Image <span className="hint">(Optional - max 10MB)</span></label>
                    <input type="file" accept="image/*" onChange={handleImageUpload} />
                    {carForm.imageStr ? (
                      <img src={carForm.imageStr} alt="Preview" style={{height:'100px', objectFit:'contain', marginTop:'10px', borderRadius:'8px'}} />
                    ) : editingCar && editingCar.photos && editingCar.photos.length > 0 ? (
                      <img src={editingCar.photos[0]} alt="Current" style={{height:'100px', objectFit:'contain', marginTop:'10px', borderRadius:'8px'}} />
                    ) : null}
                  </div>
                </div>
              </div>
              <div className="modal-section"><div className="modal-section-title" style={{display:'flex', alignItems:'center', gap:'8px'}}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> Pricing <span className="hint">(one row per line: Label|Price)</span></div>
                <div className="form-group"><textarea value={carForm.pricing} onChange={e => setCarForm({...carForm, pricing: e.target.value})} rows="5" placeholder={'Local (4 hrs/40 km)|₹700\nFull Day (8 hrs/80 km)|₹1,200\nNashik → Mumbai|₹2,800\nPer KM (extra)|₹12/km'}></textarea></div>
              </div>
              <div className="admin-modal-footer">
                <button type="submit" className="btn btn-primary"><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> Save Car</button>
                <button type="button" className="btn btn-ghost" onClick={() => setCarModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* === PACKAGE MODAL === */}
      {pkgModal && (
        <div className="admin-modal" style={{display:'flex'}} onClick={e => e.target === e.currentTarget && setPkgModal(false)}>
          <div className="admin-modal-box">
            <div className="admin-modal-header">
              <h3>{editingPkg ? 'Edit Package' : 'Add New Package'}</h3>
              <button className="modal-close" onClick={() => setPkgModal(false)}>✕</button>
            </div>
            <form onSubmit={savePkg}>
              <div className="modal-section"><div className="modal-section-title" style={{display:'flex', alignItems:'center', gap:'8px'}}><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg> Package Details</div>
                <div className="admin-form-grid">
                  <div className="form-group"><label>Package Name *</label><input type="text" value={pkgForm.name} onChange={e => setPkgForm({...pkgForm, name: e.target.value})} placeholder="e.g. Shirdi Day Tour" required /></div>
                  <div className="form-group"><label>Category *</label>
                    <select value={pkgForm.cat} onChange={e => setPkgForm({...pkgForm, cat: e.target.value})} required>
                      <option value="">-- Select Category --</option>
                      <option value="kumbh">🔱 Kumbh Mela</option>
                      <option value="outdoor">🏞️ Outdoor / Pilgrimage</option>
                      <option value="indoor">🏛️ Local Sightseeing</option>
                      <option value="oneside">🛣️ One-Way Drop</option>
                    </select>
                  </div>
                  
                  <div className="form-group"><label>Badge Label</label><input type="text" value={pkgForm.badge} onChange={e => setPkgForm({...pkgForm, badge: e.target.value})} placeholder="Pilgrimage" /></div>
                  <div className="form-group"><label>Duration</label><input type="text" value={pkgForm.duration} onChange={e => setPkgForm({...pkgForm, duration: e.target.value})} placeholder="10–12 hrs" /></div>
                  <div className="form-group"><label>Capacity</label><input type="text" value={pkgForm.capacity} onChange={e => setPkgForm({...pkgForm, capacity: e.target.value})} placeholder="Up to 6 people" /></div>
                  <div className="form-group"><label>Starting Price *</label><input type="text" value={pkgForm.price} onChange={e => setPkgForm({...pkgForm, price: e.target.value})} placeholder="₹3,000" required /></div>
                  
                  <div className="form-group form-group-full"><label>Description</label><textarea value={pkgForm.desc} onChange={e => setPkgForm({...pkgForm, desc: e.target.value})} rows="3" placeholder="Describe what this package includes…"></textarea></div>
                  <div className="form-group form-group-full"><label>What's Included <span className="hint">(comma separated)</span></label><input type="text" value={pkgForm.includes} onChange={e => setPkgForm({...pkgForm, includes: e.target.value})} placeholder="AC car, Driver, Return trip" /></div>
                </div>
              </div>
              <div className="admin-modal-footer">
                <button type="submit" className="btn btn-primary"><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> Save Package</button>
                <button type="button" className="btn btn-ghost" onClick={() => setPkgModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* === TOAST === */}
      {toast && <div className="admin-toast" style={{display:'block'}}>{toast}</div>}
    </div>
  );
}

export default AdminDashboard;

