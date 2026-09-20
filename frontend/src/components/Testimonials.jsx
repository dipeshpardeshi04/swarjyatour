import React, { useState, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';

const staticReviews = [
  { id: 1, textKey: 'review_1_text', rating: 5, authorInit: 'R', authorName: 'Ramesh Sharma', authorDetailKey: 'review_1_author' },
  { id: 2, textKey: 'review_2_text', rating: 5, authorInit: 'P', authorName: 'Priya Kulkarni', authorDetailKey: 'review_2_author' }
];

function Testimonials() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [dbReviews, setDbReviews] = useState([]);
  const [formData, setFormData] = useState({ name: '', tour: '', rating: '5', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const fetchReviews = async () => {
    try {
      const res = await fetch('https://swarjyatour.vercel.app/api/reviews');
      const data = await res.json();
      setDbReviews(data.filter(r => r.approved));
    } catch(err) {
      console.error('Failed to fetch reviews', err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const allReviews = [
    ...staticReviews,
    ...dbReviews.map(r => ({
      id: r._id,
      text: r.text,
      rating: r.rating,
      authorInit: r.author.charAt(0).toUpperCase(),
      authorName: r.author,
      authorDetailText: r.tour
    }))
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(c => (c + 1) % (allReviews.length || 1));
    }, 6000);
    return () => clearInterval(timer);
  }, [allReviews.length]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('https://swarjyatour.vercel.app/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: formData.name,
          tour: formData.tour,
          rating: formData.rating,
          text: formData.text
        })
      });
      if(res.ok) {
        alert('Review submitted successfully!');
        setShowModal(false);
        setFormData({ name: '', tour: '', rating: '5', text: '' });
        fetchReviews();
      }
    } catch(err) {
      alert('Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  const getTransform = () => {
    return `translateX(-${current * 100}%)`;
  };

  return (
    <>
    <section className="testi-section section-pad">
      <div className="container">
        <div className="sec-head reveal active">
          <div className="sec-label">{t('reviews_label')}</div>
          <h2 className="sec-title" style={{color:'#fff'}} dangerouslySetInnerHTML={{ __html: t('reviews_title') }}></h2>
          <p className="sec-sub">{t('reviews_sub')}</p>
          <button className="btn btn-orange" onClick={() => setShowModal(true)} style={{marginTop: '15px'}}>Write a Review</button>
        </div>
        
        {allReviews.length > 0 && (
          <div className="testi-outer reveal active" style={{ overflow: 'hidden' }}>
            <div className="testi-track" style={{ display: 'flex', transition: 'transform 0.4s ease-in-out', transform: getTransform() }}>
              {allReviews.map((r, idx) => (
                <div key={idx} className="testi-slide" style={{ minWidth: '100%', padding: '0 10px', boxSizing: 'border-box' }}>
                  <div className="testi-inner">
                    <div className="stars">
                      {Array.from({length: r.rating || 5}).map((_, i) => <svg key={i} viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" fill="currentColor" strokeWidth="2" style={{color:'#f1c40f', marginRight:'2px'}}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>)}
                    </div>
                    <blockquote>{r.textKey ? t(r.textKey) : `"${r.text}"`}</blockquote>
                    <div className="testi-author">
                      <div className="testi-av">{r.authorInit}</div>
                      <div className="testi-av-info">
                        <strong>{r.authorName}</strong>
                        <span>{r.authorDetailKey ? t(r.authorDetailKey) : r.authorDetailText}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {allReviews.length > 0 && (
          <div className="testi-nav">
            <button className="testi-btn" onClick={() => setCurrent(c => (c - 1 + allReviews.length) % allReviews.length)}>{'<'}</button>
            <div className="testi-dots">
              {allReviews.map((_, i) => (
                <button key={i} className={`testi-dot ${i === current ? 'active' : ''}`} onClick={() => setCurrent(i)} style={{background: i===current?'#e74c3c':'#555', border:'none', width:'10px', height:'10px', borderRadius:'50%', margin:'0 5px', cursor:'pointer'}}></button>
              ))}
            </div>
            <button className="testi-btn" onClick={() => setCurrent(c => (c + 1) % allReviews.length)}>{'>'}</button>
          </div>
        )}
      </div>
    </section>

    {showModal && (
      <div className="modal-overlay active" style={{display:'flex'}}>
        <div className="modal-content">
          <button className="close-modal" onClick={() => setShowModal(false)}>&times;</button>
          <h3 style={{marginBottom:'15px', color:'#333'}}>Write a Review</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group" style={{marginBottom:'15px'}}>
              <label style={{display:'block', marginBottom:'5px', color:'#333', textAlign:'left'}}>Your Name</label>
              <input type="text" required style={{width:'100%', padding:'10px', border:'1px solid #ddd', borderRadius:'8px'}} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div className="form-group" style={{marginBottom:'15px'}}>
              <label style={{display:'block', marginBottom:'5px', color:'#333', textAlign:'left'}}>Tour Name</label>
              <input type="text" required style={{width:'100%', padding:'10px', border:'1px solid #ddd', borderRadius:'8px'}} value={formData.tour} onChange={e => setFormData({...formData, tour: e.target.value})} />
            </div>
            <div className="form-group" style={{marginBottom:'15px'}}>
              <label style={{display:'block', marginBottom:'5px', color:'#333', textAlign:'left'}}>Rating</label>
              <select required style={{width:'100%', padding:'10px', border:'1px solid #ddd', borderRadius:'8px'}} value={formData.rating} onChange={e => setFormData({...formData, rating: e.target.value})}>
                <option value="5">⭐⭐⭐⭐⭐ (5 - Excellent)</option>
                <option value="4">⭐⭐⭐⭐ (4 - Very Good)</option>
                <option value="3">⭐⭐⭐ (3 - Average)</option>
                <option value="2">⭐⭐ (2 - Poor)</option>
                <option value="1">⭐ (1 - Terrible)</option>
              </select>
            </div>
            <div className="form-group" style={{marginBottom:'15px'}}>
              <label style={{display:'block', marginBottom:'5px', color:'#333', textAlign:'left'}}>Review</label>
              <textarea rows="4" required style={{width:'100%', padding:'10px', border:'1px solid #ddd', borderRadius:'8px'}} value={formData.text} onChange={e => setFormData({...formData, text: e.target.value})}></textarea>
            </div>
            <button type="submit" className="btn btn-red" style={{width:'100%'}} disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        </div>
      </div>
    )}
    </>
  );
}

export default Testimonials;
