import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { useNavigate } from 'react-router-dom';

function QuickSearch() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [service, setService] = useState('');
  const [dest, setDest] = useState('');
  const [date, setDate] = useState('');

  const quickSearch = () => {
    // Basic navigation or filtering simulation
    if (service === 'Car Rental') {
      navigate('/car-rental');
    } else {
      navigate('/packages');
    }
  };

  return (
    <section className="search-bar-section">
      <div className="container">
        <div className="search-card">
          <div className="search-field">
            <label>{t('search_lbl_service')}</label>
            <select value={service} onChange={e => setService(e.target.value)}>
              <option value="">{t('search_opt_all')}</option>
              <option value="Kumbh Mela Package">{t('search_opt_kumbh')}</option>
              <option value="Outdoor Tour">{t('search_opt_outdoor')}</option>
              <option value="Local Sightseeing">{t('search_opt_local')}</option>
              <option value="One-Way Drop">{t('search_opt_oneway')}</option>
              <option value="Car Rental">{t('search_opt_rental')}</option>
            </select>
          </div>
          <div className="search-field">
            <label>{t('search_lbl_dest')}</label>
            <input type="text" value={dest} onChange={e => setDest(e.target.value)} placeholder="e.g. Shirdi, Saputara..." />
          </div>
          <div className="search-field">
            <label>{t('search_lbl_date')}</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} />
          </div>
          <button className="btn btn-red btn-lg" onClick={quickSearch} style={{alignSelf:'flex-end'}}>{t('btn_search')}</button>
        </div>
      </div>
    </section>
  );
}

export default QuickSearch;
