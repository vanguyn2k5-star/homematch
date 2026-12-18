import React from 'react';
import { Target, Users, MapPin, BadgeCheck, PencilLine } from 'lucide-react';
import './ResultHero.css';

const ResultHero = () => {
  return (
    <div className="result-hero-container">
      <div className="rh-content">
        <div className="rh-badge">
          <BadgeCheck size={16} className="text-blue" />
          <span>KẾT QUẢ GỢI Ý CÁ NHÂN</span>
        </div>
        
        <h1 className="rh-title">
          Đây là những lựa chọn phù hợp nhất<br />
          với nhu cầu của bạn!
        </h1>
        
        <p className="rh-subtitle">
          Dựa trên thông tin bạn cung cấp, HomeMatch AI đã phân tích và đề xuất<br />
          các bất động sản, khu vực và phương án phù hợp nhất.
        </p>

        <div className="rh-requirements">
          <div className="rh-req-item">
            <div className="rh-req-icon"><Target size={18} /></div>
            <div className="rh-req-text">
              <span className="rh-req-label">Ngân sách</span>
              <span className="rh-req-value">3 tỷ</span>
            </div>
          </div>
          
          <div className="rh-req-item">
            <div className="rh-req-icon"><Target size={18} /></div>
            <div className="rh-req-text">
              <span className="rh-req-label">Mục tiêu</span>
              <span className="rh-req-value">Mua để ở</span>
            </div>
          </div>
          
          <div className="rh-req-item">
            <div className="rh-req-icon"><Users size={18} /></div>
            <div className="rh-req-text">
              <span className="rh-req-label">Gia đình</span>
              <span className="rh-req-value">4 người</span>
            </div>
          </div>
          
          <div className="rh-req-item">
            <div className="rh-req-icon"><MapPin size={18} /></div>
            <div className="rh-req-text">
              <span className="rh-req-label">Ưu tiên</span>
              <span className="rh-req-value">Yên tĩnh • Gần trung tâm<br/>Có tiềm năng tăng giá</span>
            </div>
          </div>

          <button className="rh-edit-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
            <PencilLine size={16} /> Chỉnh sửa nhu cầu
          </button>
        </div>
      </div>

      <div className="rh-illustration">
        <div className="rh-robot-wrapper">
          <img src="/images/ai-bot.png" alt="AI Robot" className="rh-robot-img" />
          <div className="rh-speech-bubble">
            HomeMatch AI<br/>
            đã tìm thấy <strong>12+</strong> lựa chọn phù hợp<br/>với bạn!
          </div>
        </div>
      </div>
      
      <div className="rh-background">
        <img src="/images/mua-nha/nha-pho-1.jpg" alt="Background" />
        <div className="rh-bg-overlay"></div>
      </div>
    </div>
  );
};

export default ResultHero;
