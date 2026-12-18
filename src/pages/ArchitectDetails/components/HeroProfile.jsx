import React from 'react';
import './HeroProfile.css';

const HeroProfile = () => {
  return (
    <div className="hero-profile-container container">
      <div className="hero-profile-background">
        <div className="hero-profile-overlay"></div>
        {/* We can use a background image in CSS, or an img tag. Let's use CSS for better blending */}
      </div>

      <div className="hero-profile-content">
        <div className="hero-profile-left">
          <div className="architect-photo-wrapper">
            <span className="status-badge">
              <span className="status-dot"></span>
              Đang hoạt động
            </span>
            <img 
              src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=400&h=500" 
              alt="KTS. Nguyễn Hoàng Nam" 
              className="architect-photo"
            />
          </div>
        </div>

        <div className="hero-profile-right">
          <div className="hero-header-row">
            <div className="hero-title-area">
              <h1 className="architect-name">
                KTS. Nguyễn Hoàng Nam
                <svg className="verified-badge" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2ZM10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" fill="#1877F2"/>
                </svg>
              </h1>
              <p className="architect-role">Kiến trúc sư chủ trì</p>
              <p className="architect-studio">Namm Architecture Studio</p>
            </div>
            
            <div className="hero-action-buttons">
              <button className="btn-secondary-outline" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
                Lưu kiến trúc sư
              </button>
              <button className="btn-secondary-outline" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="18" cy="5" r="3"></circle>
                  <circle cx="6" cy="12" r="3"></circle>
                  <circle cx="18" cy="19" r="3"></circle>
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                </svg>
                Chia sẻ
              </button>
            </div>
          </div>

          <div className="hero-stats-row">
            <div className="stat-item">
              <div className="stat-icon-value">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#FFB800" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
                <span className="stat-value">4.9</span>
              </div>
              <span className="stat-label">(128 đánh giá)</span>
            </div>
            
            <div className="stat-item">
              <div className="stat-icon-value">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
                <span className="stat-value">126+</span>
              </div>
              <span className="stat-label">Dự án đã thực hiện</span>
            </div>
            
            <div className="stat-item">
              <div className="stat-icon-value">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <span className="stat-value">8 năm</span>
              </div>
              <span className="stat-label">Kinh nghiệm</span>
            </div>
            
            <div className="stat-item">
              <div className="stat-icon-value">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
                <span className="stat-value">98%</span>
              </div>
              <span className="stat-label">Khách hàng hài lòng</span>
            </div>
          </div>

          <div className="hero-quote-block">
            <span className="quote-icon">"</span>
            <p className="quote-text">
              Kiến trúc không chỉ là xây dựng nên những công trình, <br/>
              mà là kiến tạo nên những không gian truyền cảm hứng và <br/>
              nâng tầm chất lượng sống.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroProfile;
