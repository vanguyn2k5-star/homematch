import React from 'react';
import { ArrowRight, GraduationCap, Cross, ShoppingBag, TreePine, Train, ShoppingCart, Star } from 'lucide-react';
import './ExploreBottomSection.css';

const ExploreBottomSection = () => {
  return (
    <div className="explore-bottom-section">
      
      {/* Tiện ích nổi bật */}
      <div className="bottom-widget">
        <h3 className="bottom-widget-title">Tiện ích nổi bật</h3>
        <div className="amenities-tabs">
          <button className="amenity-tab active" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}>Tất cả</button>
          <button className="amenity-tab" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}>Giáo dục</button>
          <button className="amenity-tab" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}>Y tế</button>
          <button className="amenity-tab" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}>Mua sắm</button>
          <button className="amenity-tab" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}>Giải trí</button>
          <button className="amenity-tab" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}>Giao thông</button>
        </div>
        
        <div className="amenities-grid">
          <div className="amenity-card">
            <div className="amenity-icon bg-blue-light text-blue"><GraduationCap size={20} /></div>
            <span className="amenity-name">Trường học</span>
            <span className="amenity-count">(120+ trường)</span>
          </div>
          <div className="amenity-card">
            <div className="amenity-icon bg-red-light text-red"><Cross size={20} /></div>
            <span className="amenity-name">Bệnh viện</span>
            <span className="amenity-count">(45+ bệnh viện)</span>
          </div>
          <div className="amenity-card">
            <div className="amenity-icon bg-orange-light text-orange"><ShoppingBag size={20} /></div>
            <span className="amenity-name">Trung tâm thương mại</span>
            <span className="amenity-count">(80+ TTTM)</span>
          </div>
          <div className="amenity-card">
            <div className="amenity-icon bg-green-light text-green"><TreePine size={20} /></div>
            <span className="amenity-name">Công viên</span>
            <span className="amenity-count">(30+ công viên)</span>
          </div>
          <div className="amenity-card">
            <div className="amenity-icon bg-blue-light text-blue"><Train size={20} /></div>
            <span className="amenity-name">Ga metro</span>
            <span className="amenity-count">(15+ ga metro)</span>
          </div>
          <div className="amenity-card">
            <div className="amenity-icon bg-yellow-light text-yellow"><ShoppingCart size={20} /></div>
            <span className="amenity-name">Siêu thị</span>
            <span className="amenity-count">(100+ siêu thị)</span>
          </div>
        </div>
      </div>

      {/* Đánh giá từ người dùng */}
      <div className="bottom-widget">
        <div className="widget-header">
          <h3 className="bottom-widget-title">Đánh giá từ người dùng</h3>
          <a href="#" onClick={(e) => e.preventDefault()} className="view-more-link">Xem thêm</a>
        </div>
        
        <div className="testimonial-card">
          <div className="testimonial-header">
            <img src="/images/kien-truc-su/avatar-1.png" alt="Avatar" className="testimonial-avatar" />
            <div className="testimonial-user">
              <h4 className="testimonial-name">Trần Thị Mai</h4>
              <p className="testimonial-role">Đã mua nhà tại Quận 2</p>
              <div className="testimonial-stars">
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
              </div>
            </div>
          </div>
          <p className="testimonial-text">
            "HomeMatch giúp mình tìm được khu vực phù hợp với nhu cầu và ngân sách. Thông tin rất chi tiết và chính xác, đặc biệt là phần đánh giá tiềm năng."
          </p>
          <span className="testimonial-date">12/05/2026</span>
        </div>
      </div>

      {/* Đầu tư thông minh */}
      <div className="bottom-widget promo-widget">
        <img src="/images/city-skyline.png" alt="City" className="promo-widget-bg" />
        <div className="promo-widget-overlay"></div>
        <div className="promo-widget-content">
          <h3 className="promo-widget-title">Đầu tư thông minh<br/>Chọn đúng khu vực</h3>
          <p className="promo-widget-desc">HomeMatch đồng hành cùng bạn trên hành trình tìm kiếm tổ ấm lý tưởng và gia tăng giá trị tài sản.</p>
          <button className="promo-widget-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Khám phá ngay <ArrowRight size={14} /></button>
        </div>
      </div>

    </div>
  );
};

export default ExploreBottomSection;
