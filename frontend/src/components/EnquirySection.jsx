import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { submitEnquiry } from '../api';

function EnquirySection() {
  const { t } = useLanguage();
  const [enquiry, setEnquiry] = useState({ name: '', phone: '', service: '', date: '', pax: '', pickup: '', dest: '', msg: '' });

  const handleEnquiry = (e) => {
    e.preventDefault();
    submitEnquiry(enquiry).then(() => {
      alert("Enquiry sent via WhatsApp! (Simulated)");
      setEnquiry({ name: '', phone: '', service: '', date: '', pax: '', pickup: '', dest: '', msg: '' });
    });
  };

  return (
    <section className="enquiry-section section-pad" id="enquiry">
      <div className="container enquiry-wrap">
        <div className="enq-left reveal-left active">
          <div className="sec-label">{t('enq_label')}</div>
          <h2 className="sec-title" dangerouslySetInnerHTML={{ __html: t('enq_title') }}></h2>
          <p>{t('enq_sub')}</p>
          <div className="trust-list">
            <div className="trust-item"><div className="trust-tick"><svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" fill="none" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg></div><span>{t('enq_tick1')}</span></div>
            <div className="trust-item"><div className="trust-tick"><svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" fill="none" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg></div><span>{t('enq_tick2')}</span></div>
            <div className="trust-item"><div className="trust-tick"><svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" fill="none" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg></div><span>{t('enq_tick3')}</span></div>
            <div className="trust-item"><div className="trust-tick"><svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" fill="none" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg></div><span>{t('enq_tick4')}</span></div>
            <div className="trust-item"><div className="trust-tick"><svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" fill="none" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg></div><span>{t('enq_tick5')}</span></div>
          </div>
          <div style={{marginTop:'28px',padding:'20px',background:'var(--light)',borderRadius:'var(--r12)',borderLeft:'4px solid var(--red)'}}>
            <p style={{fontSize:'.88rem',color:'var(--text2)',lineHeight:'1.7'}}><span dangerouslySetInnerHTML={{ __html: t('enq_direct_call') }}></span> <a href="tel:+919270599596" style={{color:'var(--red)',fontWeight:700}}>+91-9270599596</a><br/><svg style={{verticalAlign:'middle', marginRight:'5px', color:'var(--green)'}} viewBox="0 0 448 512" width="14" height="14" fill="currentColor"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zM223.9 413.2c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 334.3l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184-186.6 184zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg> <strong>WhatsApp:</strong> <a href="https://wa.me/919270599596" style={{color:'var(--red)',fontWeight:700}}> wa.me/919270599596</a></p>
          </div>
        </div>
        <div className="enq-card reveal-right active">
          <div className="enq-urgency">{t('enq_urgency')}</div>
          <h3>{t('enq_plan_title')}</h3>
          <form onSubmit={handleEnquiry}>
            <div className="form-grid">
              <div className="form-group"><label className="form-lbl">{t('enq_lbl_name')}</label><input className="form-ctrl" type="text" value={enquiry.name} onChange={e => setEnquiry({...enquiry, name: e.target.value})} required/></div>
              <div className="form-group"><label className="form-lbl">{t('enq_lbl_phone')}</label><input className="form-ctrl" type="tel" value={enquiry.phone} onChange={e => setEnquiry({...enquiry, phone: e.target.value})} required/></div>
              <div className="form-group"><label className="form-lbl">{t('enq_lbl_service')}</label>
                <select className="form-ctrl" value={enquiry.service} onChange={e => setEnquiry({...enquiry, service: e.target.value})} required>
                  <option value="">-- Select Service --</option>
                  <option value="Kumbh Mela Package">{t('search_opt_kumbh')}</option>
                  <option value="Outdoor Tour">{t('search_opt_outdoor')}</option>
                  <option value="Local Sightseeing">{t('search_opt_local')}</option>
                  <option value="One-Way Drop">{t('search_opt_oneway')}</option>
                  <option value="Car Rental">{t('search_opt_rental')}</option>
                  <option value="Custom / Other">Custom / Other</option>
                </select>
              </div>
              <div className="form-group"><label className="form-lbl">{t('enq_lbl_date')}</label><input className="form-ctrl" type="date" value={enquiry.date} onChange={e => setEnquiry({...enquiry, date: e.target.value})} required/></div>
              <div className="form-group"><label className="form-lbl">{t('enq_lbl_pax')}</label><input className="form-ctrl" type="number" min="1" max="20" value={enquiry.pax} onChange={e => setEnquiry({...enquiry, pax: e.target.value})}/></div>
              <div className="form-group"><label className="form-lbl">{t('enq_lbl_pickup')}</label><input className="form-ctrl" type="text" value={enquiry.pickup} onChange={e => setEnquiry({...enquiry, pickup: e.target.value})} required/></div>
              <div className="form-group"><label className="form-lbl">{t('enq_lbl_dest')}</label><input className="form-ctrl" type="text" value={enquiry.dest} onChange={e => setEnquiry({...enquiry, dest: e.target.value})} required/></div>
              <div className="form-group full"><label className="form-lbl">{t('enq_lbl_msg')}</label><textarea className="form-ctrl" rows="3" value={enquiry.msg} onChange={e => setEnquiry({...enquiry, msg: e.target.value})}></textarea></div>
            </div>
            <button type="submit" className="btn btn-red btn-full btn-lg" style={{marginTop:'16px',fontSize:'1rem'}}>{t('enq_btn_submit')}</button>
            <p style={{textAlign:'center',fontSize:'.8rem',color:'var(--text3)',marginTop:'10px'}}>{t('enq_spam_note')}</p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default EnquirySection;
