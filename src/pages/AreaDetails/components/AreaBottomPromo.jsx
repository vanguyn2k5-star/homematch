import React from 'react';
import { ArrowRight } from 'lucide-react';
import './AreaBottomPromo.css';

const AreaBottomPromo = () => {
  return (
    <div className="area-bottom-promo">
      <img src="/images/city-skyline.png" alt="City Skyline" className="promo-bg-img" />
      <div className="promo-overlay"></div>
      
      <div className="promo-content">
        <div className="promo-left">
          <h2 className="promo-title">Bạn đang tìm kiếm khu vực phù hợp?</h2>
          <p className="promo-desc">Để HomeMatch giúp bạn phân tích và đề xuất khu vực lý tưởng nhất dựa trên nhu cầu của bạn.</p>
          <button className="promo-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Khám phá với AI <ArrowRight size={16} /></button>
        </div>
        
        <div className="promo-right">
          <div className="promo-brand">HomeMatch</div>
          <div className="promo-slogan">Kiến tạo không gian sống lý tưởng</div>
        </div>
      </div>
    </div>
  );
};

export default AreaBottomPromo;
