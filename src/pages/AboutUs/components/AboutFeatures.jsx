import React from 'react';
import { Link } from 'react-router-dom';
import './AboutFeatures.css';

const AboutFeatures = () => {
  return (
    <section className="about-features">
      <div className="container">
        <div className="about-features-header">
          <span className="section-label">— VÌ SAO CHỌN HOMEMATCH</span>
          <h2 className="features-title">Chúng tôi khác biệt</h2>
        </div>
        
        <div className="features-cards-grid">
          <Link to="/ai-home-advisor" className="feature-card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="feature-card-img">
              <img src="/images/AboutUs/feature-ai.png" alt="Công nghệ AI" />
            </div>
            <div className="feature-card-content">
              <h3>Công nghệ AI tiên tiến</h3>
              <p>Đề xuất bất động sản và thiết kế phù hợp nhất với nhu cầu của bạn.</p>
            </div>
          </Link>
          
          <Link to="/mua-nha" className="feature-card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="feature-card-img">
              <img src="/images/AboutUs/feature-data.png" alt="Dữ liệu minh bạch" />
            </div>
            <div className="feature-card-content">
              <h3>Dữ liệu minh bạch</h3>
              <p>Nguồn dữ liệu lớn, cập nhật liên tục, đáng tin cậy.</p>
            </div>
          </Link>
          
          <Link to="/thiet-ke" className="feature-card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="feature-card-img">
              <img src="/images/AboutUs/feature-design.png" alt="Thiết kế độc quyền" />
            </div>
            <div className="feature-card-content">
              <h3>Thiết kế độc quyền</h3>
              <p>Bộ sưu tập thiết kế đa dạng, hiện đại, được chọn lọc kỹ lưỡng.</p>
            </div>
          </Link>
          
          <Link to="/kien-truc-su" className="feature-card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="feature-card-img">
              <img src="/images/AboutUs/feature-experts.png" alt="Đội ngũ chuyên gia" />
            </div>
            <div className="feature-card-content">
              <h3>Đội ngũ chuyên gia</h3>
              <p>Kiến trúc sư, chuyên viên giàu kinh nghiệm đồng hành cùng bạn.</p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutFeatures;
