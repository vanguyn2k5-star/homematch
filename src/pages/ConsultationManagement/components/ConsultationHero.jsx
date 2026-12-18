import React from 'react';
import { Calendar, Bell, Video, CalendarCheck, CheckCircle2 } from 'lucide-react';
import './ConsultationHero.css';

const ConsultationHero = () => {
  return (
    <div className="cm-hero">
      <div className="cm-hero-bg">
        <img src="/images/mua-nha/biet-thu-1.jpg" alt="Background" />
        <div className="cm-hero-overlay"></div>
      </div>
      
      <div className="cm-hero-content">
        <div className="cm-hero-badge">
          <CalendarCheck size={14} className="text-blue" />
          <span>LỊCH HẸN & QUẢN LÝ TƯ VẤN</span>
        </div>
        
        <h1 className="cm-hero-title">
          Kết nối với chuyên gia<br/>Kiến tạo ngôi nhà mơ ước
        </h1>
        
        <p className="cm-hero-subtitle">
          Đặt lịch tư vấn, theo dõi tiến trình và quản lý tất cả các cuộc hẹn<br/>với kiến trúc sư, chuyên gia của HomeMatch.
        </p>
        
        <div className="cm-hero-quote">
          <p className="cm-quote-text">"Một cuộc tư vấn tốt<br/>có thể thay đổi cả<br/>hành trình của bạn"</p>
          <p className="cm-quote-author">HomeMatch</p>
        </div>
      </div>
      
      <div className="cm-hero-features">
        <div className="cm-feature-card">
          <div className="cm-feature-icon">
            <Calendar size={20} className="text-blue" />
          </div>
          <div className="cm-feature-text">
            <h4>Đặt lịch dễ dàng</h4>
            <p>Chọn ngày giờ phù hợp</p>
          </div>
        </div>
        
        <div className="cm-feature-card">
          <div className="cm-feature-icon">
            <Bell size={20} className="text-blue" />
          </div>
          <div className="cm-feature-text">
            <h4>Nhắc nhở tự động</h4>
            <p>Trước 1 ngày, 1 giờ</p>
          </div>
        </div>
        
        <div className="cm-feature-card">
          <div className="cm-feature-icon">
            <Video size={20} className="text-blue" />
          </div>
          <div className="cm-feature-text">
            <h4>Tư vấn trực tuyến</h4>
            <p>Qua video call, chat, file</p>
          </div>
        </div>
        
        <div className="cm-feature-card">
          <div className="cm-feature-icon">
            <CalendarCheck size={20} className="text-blue" />
          </div>
          <div className="cm-feature-text">
            <h4>Quản lý lịch hẹn</h4>
            <p>Đổi lịch, hủy lịch nhanh chóng</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsultationHero;
