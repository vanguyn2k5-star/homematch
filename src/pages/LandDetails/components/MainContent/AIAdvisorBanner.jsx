import React from 'react';
import { Bot, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './AIAdvisorBanner.css';

const AIAdvisorBanner = ({ land }) => {
  const navigate = useNavigate();
  return (
    <div className="ld-ai-banner">
      <div className="ld-ai-icon">
        <Bot size={24} color="#FFFFFF" />
      </div>
      
      <div className="ld-ai-content">
        <h4 className="ld-ai-title">Không chắc chọn lô đất này?</h4>
        <p className="ld-ai-desc">AI Advisor sẽ phân tích và gợi ý lô đất phù hợp nhất với nhu cầu của bạn.</p>
      </div>

      <div className="ld-ai-actions">
        <button className="ld-btn-outline" onClick={() => navigate('/dashboard/tin-nhan')}>
          <Bot size={16} /> Chat với AI Advisor
        </button>
        <button className="ld-btn-orange" onClick={() => navigate('/find-my-home')}>
          <Search size={16} /> Tìm lô đất phù hợp
        </button>
      </div>
    </div>
  );
};

export default AIAdvisorBanner;
