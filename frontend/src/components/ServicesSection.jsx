import React from 'react';
import { useLanguage } from '../LanguageContext';
import { Link } from 'react-router-dom';

function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section className="services-section section-pad" id="services">
      <div className="container">
        <div className="sec-head reveal active">
          <div className="sec-label">{t('services_label')}</div>
          <h2 className="sec-title" dangerouslySetInnerHTML={{ __html: t('services_title') }}></h2>
          <p className="sec-sub">{t('services_sub')}</p>
        </div>
        <div className="services-grid">
          <Link to="/packages#kumbh" className="service-card reveal active d1">
            <div className="svc-icon"><svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" fill="none" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg></div>
            <h3>{t('srv_kumbh_title')}</h3>
            <p>{t('srv_kumbh_desc')}</p>
            <span className="svc-arrow" dangerouslySetInnerHTML={{ __html: t('explore_more') }}></span>
          </Link>
          <Link to="/packages#outdoor" className="service-card reveal active d2">
            <div className="svc-icon"><svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" fill="none" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg></div>
            <h3>{t('srv_outdoor_title')}</h3>
            <p>{t('srv_outdoor_desc')}</p>
            <span className="svc-arrow" dangerouslySetInnerHTML={{ __html: t('explore_more') }}></span>
          </Link>
          <Link to="/packages#indoor" className="service-card reveal active d3">
            <div className="svc-icon"><svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" fill="none" strokeWidth="2"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><circle cx="12" cy="14" r="4"></circle><line x1="12" y1="6" x2="12.01" y2="6"></line></svg></div>
            <h3>{t('srv_local_title')}</h3>
            <p>{t('srv_local_desc')}</p>
            <span className="svc-arrow" dangerouslySetInnerHTML={{ __html: t('explore_more') }}></span>
          </Link>
          <Link to="/packages#oneside" className="service-card reveal active d1">
            <div className="svc-icon"><svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" fill="none" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></div>
            <h3>{t('srv_oneway_title')}</h3>
            <p>{t('srv_oneway_desc')}</p>
            <span className="svc-arrow" dangerouslySetInnerHTML={{ __html: t('explore_more') }}></span>
          </Link>
          <Link to="/cab-services" className="service-card reveal active d2">
            <div className="svc-icon"><svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" fill="none" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg></div>
            <h3>{t('srv_rental_title')}</h3>
            <p>{t('srv_rental_desc')}</p>
            <span className="svc-arrow" dangerouslySetInnerHTML={{ __html: t('explore_more') }}></span>
          </Link>
          <a href="#enquiry" className="service-card reveal active d3">
            <div className="svc-icon"><svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" fill="none" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg></div>
            <h3>{t('srv_custom_title')}</h3>
            <p>{t('srv_custom_desc')}</p>
            <span className="svc-arrow" dangerouslySetInnerHTML={{ __html: t('get_in_touch') }}></span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
