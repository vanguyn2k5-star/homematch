import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './AIAssistantPromo.css';

const AIAssistantPromo = () => {
  const navigate = useNavigate();
  return (
    <div className="cm-ai-promo">
      <div className="cm-ai-content">
        <h4 className="cm-ai-title">Chưa tìm được thời gian phù hợp?</h4>
        <p className="cm-ai-desc">Để AI hỗ trợ sắp xếp lịch tư vấn phù hợp nhất cho bạn.</p>
        <button className="cm-ai-btn" onClick={() => navigate('/ai-home-advisor')}>Tư vấn ngay <ArrowRight size={12} /></button>
      </div>
      <img src="https://cdn-icons-png.flaticon.com/512/8649/8649603.png" alt="AI Robot" className="cm-ai-robot" />
    </div>
  );
};

export default AIAssistantPromo;
