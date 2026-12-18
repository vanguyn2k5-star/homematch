import React from 'react';
import { PhoneCall, Headset } from 'lucide-react';
import './SupportCard.css';

const SupportCard = () => {
  return (
    <div className="dc-sc-card">
      {/* Background decoration */}
      <div className="dc-sc-bg-shape"></div>
      
      <div className="dc-sc-content">
        <div className="dc-sc-profile">
          <div className="dc-sc-avatar-premium">
            <div className="dc-sc-avatar-inner">
              <Headset size={24} color="#FFF" />
            </div>
            {/* Pulsing rings */}
            <div className="dc-sc-ring ring-1"></div>
            <div className="dc-sc-ring ring-2"></div>
          </div>
          <div className="dc-sc-info">
            <h4>Bạn cần hỗ trợ?</h4>
            <p>Đội ngũ chuyên gia luôn sẵn sàng giải đáp.</p>
          </div>
        </div>
        
        <button className="dc-sc-btn-premium" onClick={(e) => { 
          e.preventDefault(); 
          const t = e.currentTarget; 
          t.style.transform = 'scale(0.95)'; 
          setTimeout(() => { if(t) t.style.transform = ''; }, 150); 
        }}>
          <PhoneCall size={18} className="dc-sc-btn-icon" /> 
          <span>Hotline: <strong>1900 1234</strong></span>
        </button>
        
        <div className="dc-sc-time">
          Thời gian hoạt động: 8:00 - 20:00 (T2 - CN)
        </div>
      </div>
    </div>
  );
};

export default SupportCard;
