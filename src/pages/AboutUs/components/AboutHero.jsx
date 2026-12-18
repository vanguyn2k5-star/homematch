import React from 'react';

import './AboutHero.css';

const IconUsersBadge = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 19a6 6 0 0 0-12 0" />
    <circle cx="8" cy="9" r="4" />
    <path d="M22 19a6 6 0 0 0-6-6 4 4 0 1 0 0-8" />
    <circle cx="18" cy="17" r="3" fill="#D49B55" stroke="#D49B55" />
    <path d="M16.5 17l1 1 2-2" stroke="#FFF" strokeWidth="1.5" />
  </svg>
);

const IconArchitecture = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18" />
    <path d="M5 21V7l8-4 8 4v14" />
    <path d="M9 21v-6h6v6" />
    <path d="M15 4l4 4-6 6-4-4 6-6z" stroke="#D49B55" />
    <path d="M14 9l2 2" stroke="#D49B55" />
  </svg>
);

const IconExpert = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <circle cx="18" cy="14" r="2.5" stroke="#D49B55" />
    <path d="M18 10.5v1m0 5v1m-3-4h1m4 0h1m-5.5-2.5l.5.5m3-.5l-.5.5m-3.5 3.5l.5-.5m3 .5l-.5-.5" stroke="#D49B55" />
  </svg>
);

const AboutHero = ({ stats, loading }) => {
  return (
    <section className="about-hero">
      <div className="about-hero-bg">
        <img src="/images/AboutUs/about-hero-bg.png" alt="HomeMatch Mansion" />
        <div className="about-hero-gradient"></div>
      </div>
      
      <div className="container relative-z">
        <div className="about-hero-content">
          <h1 className="about-hero-title">Về HomeMatch</h1>
          <h2 className="about-hero-subtitle">
            Kết nối giấc mơ – Kiến tạo không gian sống hoàn hảo
          </h2>
          <p className="about-hero-desc">
            HomeMatch ra đời với sứ mệnh giúp mọi người dễ dàng tìm kiếm, sở hữu
            và kiến tạo không gian sống mơ ước thông qua công nghệ tiên tiến,
            dữ liệu thông minh và mạng lưới chuyên gia hàng đầu.
          </p>
          
          <div className="about-hero-stats">
            <div className="hero-stat-item">
              <div className="hero-stat-icon">
                <IconUsersBadge size={28} />
              </div>
              <div className="hero-stat-text">
                <h3>{loading ? '...' : `${stats?.users || 0}+`}</h3>
                <p>Khách hàng tin tưởng</p>
              </div>
            </div>
            
            <div className="hero-stat-item">
              <div className="hero-stat-icon">
                <IconArchitecture size={28} />
              </div>
              <div className="hero-stat-text">
                <h3>{loading ? '...' : `${stats?.designs || 0}+`}</h3>
                <p>Thiết kế độc quyền</p>
              </div>
            </div>
            
            <div className="hero-stat-item">
              <div className="hero-stat-icon">
                <IconExpert size={28} />
              </div>
              <div className="hero-stat-text">
                <h3>{loading ? '...' : `${stats?.architects || 0}+`}</h3>
                <p>Kiến trúc sư đồng hành</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
