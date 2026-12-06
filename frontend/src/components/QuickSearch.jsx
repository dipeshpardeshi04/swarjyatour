import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { useNavigate } from 'react-router-dom';

function QuickSearch() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [service, setService] = useState('');
  const [carType, setCarType] = useState('');

  const quickSearch = () => {
    // Basic navigation or filtering simulation
    if (service === 'Cab Service' || carType !== '') {
      navigate(`/cab-services${carType ? `?type=${encodeURIComponent(carType)}` : ''}`);
    } else {
      navigate('/packages');
    }
  };

  return (
    <section className="search-bar-section" style={{paddingTop: '60px', paddingBottom: '40px'}}>
      <div className="container">
        <div className="search-card">
          <div className="search-field">
            <label>Service type</label>
            <select value={service} onChange={e => setService(e.target.value)}>
              <option value="">{t('search_opt_all')}</option>
              <option value="Kumbh Mela Package">{t('search_opt_kumbh')}</option>
              <option value="Outdoor Tour">{t('search_opt_outdoor')}</option>
              <option value="Local Sightseeing">{t('search_opt_local')}</option>
              <option value="One-Way Drop">{t('search_opt_oneway')}</option>
              <option value="Cab Service">{t('search_opt_rental')}</option>
            </select>
          </div>
          <div className="search-field">
            <label>Car type</label>
            <select value={carType} onChange={e => setCarType(e.target.value)}>
              <option value="">All Cars</option>
              <option value="Sedan">Sedan</option>
              <option value="MUV">MUV</option>
              <option value="SUV">SUV</option>
              <option value="Tempo Travel">Tempo Travel</option>
              <option value="Bus/Mini">Bus/Mini</option>
            </select>
          </div>
          <button className="btn btn-red btn-lg" onClick={quickSearch} style={{alignSelf:'flex-end'}}>{t('btn_search')}</button>
        </div>
      </div>
    </section>
  );
}

export default QuickSearch;
