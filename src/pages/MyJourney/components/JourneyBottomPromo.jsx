import React from 'react';
import { Flag, ArrowRight } from 'lucide-react';
import './JourneyBottomPromo.css';
import { useNavigate } from 'react-router-dom';

const JourneyBottomPromo = () => {
  const navigate = useNavigate();
  return (
    <div className="mj-bottom-promo">
      <div className="mj-bp-bg">
        <img src="/images/mua-nha/biet-thu-1.jpg" alt="Mansion" />
        <div className="mj-bp-overlay"></div>
      </div>
      
      <div className="mj-bp-content">
        <div className="mj-bp-icon-wrap">
          <Flag size={24} className="text-white" />
        </div>
        
        <div className="mj-bp-text">
          <h2 className="mj-bp-title">Bạn đang ở bước quan trọng nhất!</h2>
          <p className="mj-bp-desc">Hãy tiếp tục hành trình của mình, HomeMatch luôn đồng hành cùng bạn<br/>trên con đường kiến tạo tổ ấm.</p>
        </div>
        
        <button className="mj-bp-btn" onClick={() => navigate('/kien-truc-su')}>
          Tiếp tục hành trình <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default JourneyBottomPromo;
