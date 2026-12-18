import React from 'react';
import './ArchitectsStats.css';

const CustomUserIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="7" r="4" stroke="#475569" strokeWidth="1.5" />
    <path d="M5 21C5 17.5 7.5 14.5 12 14.5C16.5 14.5 19 17.5 19 21" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M9 15.5L12 18.5L15 15.5" stroke="#D49B55" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 18.5V21" stroke="#D49B55" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const CustomProjectIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="4" width="14" height="17" rx="2" stroke="#475569" strokeWidth="1.5" />
    <path d="M9 8H15" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M9 12H11" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M11 15L13 17L17 11" stroke="#D49B55" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CustomSatisfactionIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 11.5C8 11.5 9.5 14.5 12 14.5C14.5 14.5 16 11.5 16 11.5" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M15 8L15.01 7.99" stroke="#D49B55" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 8L9.01 7.99" stroke="#D49B55" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M19 5L20 4" stroke="#D49B55" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 9L22 8" stroke="#D49B55" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CustomTrustIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 11L11 13L15 8" stroke="#D49B55" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArchitectsStats = () => {
  return (
    <div className="architects-stats-wrapper">
      <div className="container">
        <div className="architects-stats">
          
          <div className="stat-item">
            <div className="stat-icon-circle">
              <CustomUserIcon />
            </div>
            <div className="stat-info">
              <div className="stat-number">1,248+</div>
              <div className="stat-label">Kiến trúc sư & công ty</div>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon-circle">
              <CustomProjectIcon />
            </div>
            <div className="stat-info">
              <div className="stat-number">8,592+</div>
              <div className="stat-label">Dự án đã hoàn thành</div>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon-circle">
              <CustomSatisfactionIcon />
            </div>
            <div className="stat-info">
              <div className="stat-number">98%</div>
              <div className="stat-label">Khách hàng hài lòng</div>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon-circle">
              <CustomTrustIcon />
            </div>
            <div className="stat-info">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Khách hàng tin tưởng</div>
            </div>
          </div>

          <div className="stat-cta">
            <button className="stat-cta-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
              Đăng dự án của bạn
            </button>
            <div className="stat-cta-sub">Nhận báo giá từ KTS phù hợp</div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ArchitectsStats;
