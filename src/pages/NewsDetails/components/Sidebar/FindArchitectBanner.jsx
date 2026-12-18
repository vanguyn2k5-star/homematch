import React from 'react';
import { ArrowRight, MessageSquareText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './SidebarWidgets.css';

const FindArchitectBanner = ({ article }) => {
  const navigate = useNavigate();

  return (
    <div className="nd-widget nd-find-banner">
      <h3 className="nd-find-title">Hỏi AI Home Advisor về bài viết này</h3>
      <ul className="nd-find-list">
        <li>Giải đáp thắc mắc chi tiết</li>
        <li>Tư vấn áp dụng cho nhà bạn</li>
        <li>Tìm kiếm thông tin liên quan nhanh chóng</li>
      </ul>
      <button 
        className="nd-find-btn" 
        onClick={(e) => { 
          e.preventDefault(); 
          const t = e.currentTarget;
          t.style.transform = 'scale(0.95)'; 
          setTimeout(() => {
            if (t) t.style.transform = '';
            if (article) {
              navigate(`/ai-home-advisor?articleId=${article.id}`);
            } else {
              navigate('/ai-home-advisor');
            }
          }, 150); 
        }}
      >
        Hỏi AI Advisor ngay <MessageSquareText size={16} />
      </button>
      
      <img src="/images/AIHomeAdvisor/banner.png" alt="AI Advisor" className="nd-find-img" style={{ opacity: 0.8 }} />
    </div>
  );
};

export default FindArchitectBanner;
