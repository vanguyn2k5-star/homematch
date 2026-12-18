import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './AskQuestionPromo.css';

const AskQuestionPromo = ({ architect }) => {
  const navigate = useNavigate();

  return (
    <div className="aq-promo" style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', border: '1px solid #bae6fd' }}>
      <h4 className="aq-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#0369a1' }}>
        <Sparkles size={18} /> Bạn có câu hỏi?
      </h4>
      <p className="aq-desc" style={{ color: '#0c4a6e' }}>
        Hỏi AI Advisor về năng lực, phong cách và các dự án của {architect ? architect.name : 'kiến trúc sư này'}.
      </p>
      <button 
        className="aq-btn" 
        style={{ background: '#0284c7', color: 'white' }}
        onClick={(e) => { 
          e.preventDefault(); 
          const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
          if (architect) {
            navigate(`/ai-home-advisor?architectId=${architect.id}`);
          }
        }}
      >
        Hỏi AI Advisor <ArrowRight size={14} />
      </button>
    </div>
  );
};

export default AskQuestionPromo;
