import React from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './MapAIBanner.css';

const MapAIBanner = () => {
  const navigate = useNavigate();

  const handleAIClick = (e) => {
    e.preventDefault(); 
    const t = e.currentTarget; 
    t.style.transform = 'scale(0.95)'; 
    setTimeout(() => { 
      if(t) t.style.transform = ''; 
      navigate('/ai-home-advisor');
    }, 150);
  };

  return (
    <div className="pm-ai">
      <div className="pm-ai-icon-wrap">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 8V4H8" />
          <rect width="16" height="12" x="4" y="8" rx="2" />
          <path d="m2 14 6 6" />
          <path d="m16 14 6 6" />
        </svg>
      </div>
      
      <div className="pm-ai-content">
        <h4>Không tìm thấy bất động sản phù hợp?</h4>
        <p>AI Advisor sẽ giúp bạn tìm kiếm và gợi ý bất động sản phù hợp nhất với nhu cầu của bạn.</p>
      </div>

      <button className="pm-ai-btn" onClick={handleAIClick}>
        <Search size={16} /> Nhờ AI Advisor tìm giúp
      </button>
    </div>
  );
};

export default MapAIBanner;
