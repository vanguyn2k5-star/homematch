import React from 'react';
import { ArrowRight } from 'lucide-react';
import './JourneyAIAssistant.css';
import { useNavigate } from 'react-router-dom';

const JourneyAIAssistant = () => {
  const navigate = useNavigate();
  return (
    <div className="mj-ai-promo">
      <div className="mj-ai-content">
        <h4 className="mj-ai-title">Cần hỗ trợ trên hành trình?</h4>
        <p className="mj-ai-desc">Trò chuyện với trợ lý AI để được tư vấn nhanh chóng và chính xác nhất.</p>
        <button className="mj-ai-btn" onClick={() => navigate('/ai-home-advisor')}>Trò chuyện ngay <ArrowRight size={12} /></button>
      </div>
      <img src="/images/kham-pha/ai-robot.png" alt="AI Robot" className="mj-ai-robot" />
    </div>
  );
};

export default JourneyAIAssistant;
