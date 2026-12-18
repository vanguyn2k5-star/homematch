import React from 'react';
import { Settings, Users, ShieldCheck } from 'lucide-react';
import './SidePromo.css';

const SidePromo = () => {
  return (
    <div className="side-promo-card">
      <div className="sp-bg-image">
        <img src="/images/mua-nha/nha-pho-2.jpg" alt="House" />
        <div className="sp-overlay"></div>
      </div>
      
      <div className="sp-content">
        <div className="sp-quote">
          "HomeMatch không chỉ giúp bạn tìm bất động sản, mà còn đồng hành cùng bạn trên hành trình kiến tạo tổ ấm và tương lai."
        </div>
        
        <div className="sp-features">
          <div className="sp-feature-item">
            <Settings size={20} className="text-blue" />
            <span className="sp-f-title">AI thông minh</span>
            <span className="sp-f-desc">Cá nhân hóa theo nhu cầu</span>
          </div>
          
          <div className="sp-feature-item">
            <Users size={20} className="text-blue" />
            <span className="sp-f-title">Đội ngũ chuyên gia</span>
            <span className="sp-f-desc">Hỗ trợ 24/7</span>
          </div>
          
          <div className="sp-feature-item">
            <ShieldCheck size={20} className="text-blue" />
            <span className="sp-f-title">Đối tác uy tín</span>
            <span className="sp-f-desc">Minh bạch, rõ ràng</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SidePromo;
