import React from 'react';
import { Compass, CheckCircle2 } from 'lucide-react';
import './JourneyHero.css';
import JourneyStepper from './JourneyStepper';

const JourneyHero = ({ summary, loading }) => {
  return (
    <div className="mj-hero-wrapper">
      <div className="mj-hero">
        <div className="mj-hero-bg">
          <img src="/images/mua-nha/biet-thu-1.jpg" alt="Background" />
          <div className="mj-hero-overlay"></div>
        </div>
        
        <div className="mj-hero-content">
          <div className="mj-hero-badge">
            <Compass size={14} className="text-blue" />
            <span>HÀNH TRÌNH SỞ HỮU NGÔI NHÀ</span>
          </div>
          
          <h1 className="mj-hero-title">
            Hành trình của bạn<br/>đến ngôi nhà mơ ước
          </h1>
          
          <p className="mj-hero-subtitle">
            HomeMatch đồng hành cùng bạn từ những bước đầu tiên<br/>đến khi hoàn thiện tổ ấm. Mọi thứ được cá nhân hóa<br/>và sắp xếp theo đúng nhu cầu, ngân sách của bạn.
          </p>
          
          <div className="mj-hero-quote">
            <p className="mj-quote-text">"Ngôi nhà không chỉ là nơi ở,<br/>mà là nơi bắt đầu<br/>của những giấc mơ lớn."</p>
            <p className="mj-quote-author">- HomeMatch</p>
          </div>
        </div>
      </div>
      
      <div className="mj-stepper-container">
        <JourneyStepper summary={summary} loading={loading} />
      </div>
    </div>
  );
};

export default JourneyHero;
