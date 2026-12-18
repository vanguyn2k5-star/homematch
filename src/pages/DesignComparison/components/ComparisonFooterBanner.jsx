import React from 'react';
import { MessageSquare, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ComparisonFooterBanner.css';

const ComparisonFooterBanner = ({ designs = [] }) => {
  const designIds = designs.map(d => d.id).join(',');
  return (
    <div className="dc-footer-banner">
      <div className="container banner-inner">
        <div className="banner-left">
          <div className="banner-icon-shield">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
          </div>
          <div className="banner-text">
            <h4>Chưa chắc chắn? Hãy để chuyên gia tư vấn cho bạn</h4>
            <p>Kiến trúc sư sẽ giúp bạn phân tích kỹ hơn và đưa ra lựa chọn tốt nhất.</p>
          </div>
        </div>
        
        <div className="banner-actions">
          <Link to={`/ai-home-advisor?intent=COMPARE_DESIGNS&designs=${designIds}`} style={{ textDecoration: 'none' }}>
            <button className="btn-chat">
              <MessageSquare size={16} /> Hỏi AI Home Advisor
            </button>
          </Link>
          <Link to={`/yeu-cau-tu-van?designs=${designIds}`} style={{ textDecoration: 'none' }}>
            <button className="btn-submit">
              <Send size={16} /> Gửi yêu cầu tư vấn
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ComparisonFooterBanner;
