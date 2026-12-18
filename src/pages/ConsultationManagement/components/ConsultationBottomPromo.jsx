import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './ConsultationBottomPromo.css';

const ConsultationBottomPromo = () => {
  const navigate = useNavigate();
  return (
    <div className="cm-bottom-promo">
      <div className="cm-bp-bg">
        <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop" alt="Mansion at night" />
        <div className="cm-bp-overlay"></div>
      </div>
      
      <div className="cm-bp-content">
        <div className="cm-bp-text">
          <h2 className="cm-bp-title">Đồng hành cùng bạn trên hành trình kiến tạo tổ ấm</h2>
          <p className="cm-bp-desc">HomeMatch không chỉ là nền tảng tìm kiếm, mà còn là người bạn đồng hành<br/>trên hành trình biến ước mơ thành hiện thực.</p>
        </div>
        
        <button className="cm-bp-btn" onClick={() => navigate('/thiet-ke')}>
          Khám phá các dịch vụ khác <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default ConsultationBottomPromo;
