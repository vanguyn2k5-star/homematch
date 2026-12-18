import React from 'react';
import { ArrowRight } from 'lucide-react';
import './BottomPromo.css';

const BottomPromo = () => {
  return (
    <div className="pr-bottom-promo">
      <div className="pr-bp-bg">
        <img src="/images/city-skyline.png" alt="City Skyline" />
        <div className="pr-bp-overlay"></div>
      </div>
      
      <div className="pr-bp-content">
        <div className="pr-bp-text">
          <h2 className="pr-bp-title">Sẵn sàng tìm thấy ngôi nhà hoàn hảo của bạn?</h2>
          <p className="pr-bp-desc">Để HomeMatch AI tiếp tục phân tích sâu hơn và đưa ra những đề xuất chính xác nhất.</p>
        </div>
        
        <button className="pr-bp-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
          Khám phá thêm <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default BottomPromo;
