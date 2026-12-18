import React from 'react';

import './AboutStory.css';

const IconVision = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z" />
    <path d="M12 8l1.5 2.5 3 .5-2 2 .5 3-3-1.5L9 16l.5-3-2-2 3-.5L12 8z" fill="#FFF7ED" stroke="#D97706" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

const IconMission = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 21a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z" />
    <path d="M12 9l-2-2-4 4-2-2" />
    <circle cx="14.5" cy="14.5" r="2.5" stroke="#D97706" />
    <path d="M14.5 11.5v-1m0 8v-1m-2.5-3h-1m8 0h-1m-5-2l-.5-.5m5.5 5.5l-.5-.5" stroke="#D97706" />
  </svg>
);

const IconValues = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3L3 19h18L12 3z" />
    <path d="M12 9v4" stroke="#D97706" strokeWidth="2" />
    <circle cx="12" cy="16" r="1.5" fill="#D97706" stroke="none" />
  </svg>
);

const AboutStory = () => {
  return (
    <section className="about-story">
      <div className="container">
        <div className="about-story-grid">
          {/* Left Side: Video/Image */}
          <div className="story-video-container">
            <img src="/images/AboutUs/about-story.png" alt="City Skyline" className="story-image" />
            <div className="story-video-overlay">
              <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" rel="noopener noreferrer" className="play-btn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
              </a>
              <span>Xem video hành trình<br/>của chúng tôi</span>
            </div>
          </div>
          
          {/* Right Side: Content */}
          <div className="story-content">
            <span className="section-label">CÂU CHUYỆN CỦA CHÚNG TÔI</span>
            <h2 className="story-title">Từ một ý tưởng –<br/>Đến nền tảng tiên phong</h2>
            <p className="story-desc">
              Xuất phát từ niềm đam mê kiến trúc và mong muốn mang đến trải nghiệm
              tốt nhất cho người tìm kiếm nhà ở và thiết kế, HomeMatch không ngừng đổi mới,
              ứng dụng công nghệ AI và dữ liệu lớn để cá nhân hóa hành trình của từng khách hàng.
            </p>
            
            <div className="story-values-grid">
              <div className="value-card">
                <div className="value-icon">
                  <IconVision size={24} />
                </div>
                <h3>TẦM NHÌN</h3>
                <p>Trở thành nền tảng bất động sản và thiết kế hàng đầu Đông Nam Á.</p>
              </div>
              
              <div className="value-card">
                <div className="value-icon">
                  <IconMission size={24} />
                </div>
                <h3>SỨ MỆNH</h3>
                <p>Giúp mọi người tìm thấy, thiết kế và sở hữu không gian sống hoàn hảo.</p>
              </div>
              
              <div className="value-card">
                <div className="value-icon">
                  <IconValues size={24} />
                </div>
                <h3>GIÁ TRỊ CỐT LÕI</h3>
                <p>Khách hàng là trung tâm<br/>Minh bạch – Chính xác<br/>Đổi mới – Bền vững</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutStory;
