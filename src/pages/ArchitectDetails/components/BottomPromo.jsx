import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import './BottomPromo.css';

const BottomPromo = () => {
  return (
    <div className="ad-bottom-promo">
      <div className="abp-bg">
        <img src="/images/thiet-ke/design-4.jpg" alt="House at night" />
        <div className="abp-overlay"></div>
      </div>
      
      <div className="abp-content">
        <div className="abp-text">
          <div className="abp-icon-wrap">
            <Calendar size={24} color="#FFFFFF" />
          </div>
          <div>
            <h2 className="abp-title">Bạn đang có dự án trong mơ?</h2>
            <p className="abp-desc">Hãy để tôi đồng hành cùng bạn từ ý tưởng đến thực tế!</p>
          </div>
        </div>
        
        <button 
          className="abp-btn" 
          onClick={(e) => { 
            e.preventDefault(); 
            const t = e.currentTarget; 
            t.style.transform = 'scale(0.95)'; 
            setTimeout(() => { if(t) t.style.transform = ''; }, 150); 
            document.getElementById('schedule-section')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Đặt lịch tư vấn ngay <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default BottomPromo;
