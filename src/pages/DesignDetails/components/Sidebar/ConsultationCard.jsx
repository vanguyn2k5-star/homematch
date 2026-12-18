import React from 'react';
import { MessageSquare, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ConsultationCard.css';

const ConsultationCard = ({ design }) => {
  return (
    <div className="dd-v2-block dd-v2-consultation-card">
      <h3 className="dd-v2-block-title">Bạn cần tư vấn thêm?</h3>
      <p className="consultation-desc">
        Đội ngũ kiến trúc sư sẵn sàng hỗ trợ bạn chọn mẫu nhà phù hợp nhất.
      </p>
      
      <Link to="/yeu-cau-tu-van" state={{ source: 'design_details', designId: design?.id }} style={{ textDecoration: 'none' }}>
        <button className="btn-chat-architect">
          <MessageSquare size={16} /> Gửi yêu cầu tư vấn
        </button>
      </Link>
      
      <Link 
        to="/ai-home-advisor" 
        state={{ 
          designContext: {
            designId: design?.id,
            designTitle: design?.title,
            style: design?.style,
            area: design?.area,
            floors: design?.floors,
            rooms: design?.rooms,
            architectId: design?.architectId
          },
          initialMessage: `Thiết kế ${design?.title} này có phù hợp với mảnh đất của tôi không?`
        }} 
        style={{ textDecoration: 'none' }}
      >
        <button className="btn-ask-ai">
          <Sparkles size={16} /> Hỏi AI về thiết kế này
        </button>
      </Link>

      <div className="consultation-social-proof">
        <div className="avatar-group">
          <img src="/images/trang-chu/avatar.jpg" alt="User" />
          <img src="/images/trang-chu/avatar.jpg" alt="User" />
          <img src="/images/trang-chu/avatar.jpg" alt="User" />
        </div>
        <span className="proof-text">+12K khách hàng đã được tư vấn</span>
      </div>
    </div>
  );
};

export default ConsultationCard;
