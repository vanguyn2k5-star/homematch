import React from 'react';
import { Home, ArrowRight } from 'lucide-react';
import './ActionPromo.css';

const ActionPromo = () => {
  return (
    <div className="action-promo-card">
      <div className="ap-icon-wrap">
        <Home size={24} className="text-white" />
      </div>
      
      <h3 className="ap-title">
        Tạo lộ trình<br />
        sở hữu nhà cho tôi
      </h3>
      
      <p className="ap-desc">
        Để HomeMatch AI lên kế hoạch chi tiết từ A → Z, giúp bạn hiện thực hóa ước mơ sở hữu ngôi nhà mơ ước.
      </p>
      
      <button className="ap-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
        Bắt đầu ngay <ArrowRight size={14} />
      </button>
      
      <img src="/images/mua-nha/nha-pho-1.jpg" alt="Background" className="ap-bg-img" />
      <div className="ap-bg-overlay"></div>
    </div>
  );
};

export default ActionPromo;
