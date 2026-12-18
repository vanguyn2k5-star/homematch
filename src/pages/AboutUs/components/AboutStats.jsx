import React from 'react';

import './AboutStats.css';

const IconUserGroup = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    {/* Body / Suit */}
    <path d="M12 12c-2.5 0-4.5-2-4.5-4.5S9.5 3 12 3s4.5 2 4.5 4.5S14.5 12 12 12z" stroke="#FFF" />
    <path d="M4 21c0-4 4-6 8-6s8 2 8 6" stroke="#FFF" />
    {/* Tie */}
    <path d="M12 15l-1 3 1 3 1-3-1-3z" stroke="#FFF" />
    {/* Collar */}
    <path d="M9 15l3 2 3-2" stroke="#FFF" opacity="0.5" />
    {/* Orange accent / Star or check */}
    <path d="M18 6l1.5-1.5M16.5 4L18 5.5M19.5 7L18 5.5" stroke="#D97706" />
    <circle cx="18" cy="5.5" r="2" stroke="#D97706" />
  </svg>
);

const IconDocumentCheck = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    {/* Document */}
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#FFF" />
    <path d="M14 2v6h6" stroke="#FFF" />
    {/* Lines inside */}
    <path d="M8 12h4" stroke="#FFF" />
    <path d="M8 16h8" stroke="#FFF" />
    <path d="M8 8h2" stroke="#FFF" opacity="0.5" />
    {/* Orange Ribbon / Seal */}
    <circle cx="17" cy="11" r="3" stroke="#D97706" fill="rgba(217, 119, 6, 0.1)" />
    <path d="M15.5 13.5l-1 2.5 2.5-1 2.5 1-1-2.5" stroke="#D97706" />
    <path d="M16 11l.5.5 1.5-1.5" stroke="#D97706" />
  </svg>
);

const IconArchitect = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    {/* Hard hat */}
    <path d="M12 5a6.5 6.5 0 0 0-6.5 6.5V13h13v-1.5A6.5 6.5 0 0 0 12 5z" stroke="#FFF" />
    <path d="M3 13h18" stroke="#FFF" />
    <path d="M12 5v2" stroke="#FFF" />
    <path d="M8 7.5v2" stroke="#FFF" opacity="0.5" />
    <path d="M16 7.5v2" stroke="#FFF" opacity="0.5" />
    {/* Lower face / collar */}
    <path d="M8 17c0 2.5 1.5 4 4 4s4-1.5 4-4" stroke="#FFF" opacity="0.5" />
    {/* Orange Gear / Blueprint roll */}
    <path d="M17 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" stroke="#D97706" strokeDasharray="2 2" />
    <circle cx="17" cy="14" r="1" fill="#D97706" />
    <path d="M19 14h1" stroke="#D97706" />
  </svg>
);

const IconLotus = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    {/* Base Lotus */}
    <path d="M12 22s-4-4.5-4-9a4 4 0 0 1 8 0c0 4.5-4 9-4 9z" stroke="#FFF" />
    <path d="M7 16c-3.5-2.5-4.5-6-3-8.5C5.5 5 8 7 8 10c0 2.5 1.5 5 1.5 5" stroke="#FFF" />
    <path d="M17 16c3.5-2.5 4.5-6 3-8.5C18.5 5 16 7 16 10c0 2.5-1.5 5-1.5 5" stroke="#FFF" />
    {/* Inner Orange Accents */}
    <path d="M12 16c-1.5-2-1.5-4 0-6 1.5 2 1.5 4 0 6z" stroke="#D97706" fill="rgba(217, 119, 6, 0.1)" />
    <circle cx="12" cy="13" r="1" fill="#D97706" />
    <path d="M12 7v-3" stroke="#D97706" />
    <path d="M12 4l-1 1M12 4l1 1" stroke="#D97706" />
  </svg>
);

const IconHeart = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    {/* Shield outer */}
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#FFF" />
    {/* Double outline shield */}
    <path d="M12 19s6-3 6-7.5V6.5l-6-2.5-6 2.5v4.5C6 16 12 19 12 19z" stroke="#FFF" opacity="0.4" />
    {/* Orange Heart Inner */}
    <path d="M14.5 10c-.8 0-1.6.4-2.5 1.2-.9-.8-1.7-1.2-2.5-1.2C7.5 10 6 11.5 6 13.5 6 16.5 12 19 12 19s6-2.5 6-5.5c0-2-1.5-3.5-3.5-3.5z" stroke="#D97706" fill="rgba(217, 119, 6, 0.1)" />
    <path d="M11 14l1 1 2-2" stroke="#D97706" />
  </svg>
);

const AboutStats = ({ stats, loading, error, onRetry }) => {
  if (error) {
    return (
      <section className="about-stats-section">
        <div className="container" style={{textAlign: 'center', padding: '50px 0'}}>
          <p style={{color: '#ef4444', marginBottom: '16px'}}>{error}</p>
          <button 
            onClick={onRetry}
            style={{padding: '8px 16px', background: '#D49B55', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer'}}
          >
            Thử lại
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="about-stats-section">
      <div className="container">
        <div className="about-stats-banner">
          <div className="about-stats-banner-bg">
            <img src="/images/AboutUs/about-stats-bg.png" alt="Stats Background" />
          </div>
          
          <div className="about-stats-banner-content relative-z">
            <div className="about-stats-banner-header">
              <span className="about-stats-label">NHỮNG CON SỐ ẤN TƯỢNG</span>
            </div>
            
            <div className="about-stats-grid">
              <div className="about-stats-item">
                <div className="about-stats-icon-wrap">
                  <IconUserGroup />
                </div>
              <div className="about-stats-text">
                <h3>{loading ? '...' : `${stats.users}+`}</h3>
                <p>Khách hàng<br/>đã phục vụ</p>
              </div>
            </div>
            
            <div className="about-stats-divider"></div>
            
              <div className="about-stats-item">
                <div className="about-stats-icon-wrap">
                  <IconDocumentCheck />
                </div>
              <div className="about-stats-text">
                <h3>{loading ? '...' : `${stats.designs}+`}</h3>
                <p>Thiết kế<br/>độc quyền</p>
              </div>
            </div>
            
            <div className="about-stats-divider"></div>
            
              <div className="about-stats-item">
                <div className="about-stats-icon-wrap">
                  <IconArchitect />
                </div>
              <div className="about-stats-text">
                <h3>{loading ? '...' : `${stats.architects}+`}</h3>
                <p>Kiến trúc sư<br/>đồng hành</p>
              </div>
            </div>
            
            <div className="about-stats-divider"></div>
            
              <div className="about-stats-item">
                <div className="about-stats-icon-wrap">
                  <IconLotus />
                </div>
              <div className="about-stats-text">
                <h3>{loading ? '...' : `${stats.cities}+`}</h3>
                <p>Tỉnh thành<br/>đã có mặt</p>
              </div>
            </div>
            
            <div className="about-stats-divider"></div>
            
              <div className="about-stats-item">
                <div className="about-stats-icon-wrap">
                  <IconHeart />
                </div>
              <div className="about-stats-text">
                <h3>{loading ? '...' : `${stats.satisfactionRate}%`}</h3>
                <p>Khách hàng<br/>hài lòng</p>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutStats;
