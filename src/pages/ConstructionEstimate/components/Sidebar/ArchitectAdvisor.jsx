import React from 'react';
import { Star, MessageCircle, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useArchitects } from '../../../../context/ArchitectsContext';
import './ArchitectAdvisor.css';

const ArchitectAdvisor = () => {
  const navigate = useNavigate();
  const { architects } = useArchitects();
  const architect = architects.find(a => a.id === 'architect-001');

  if (!architect) return null;

  return (
    <div className="ce-block" style={{ padding: '24px' }}>
      <div className="ce-aa-header">
        <h3 className="ce-block-title" style={{ margin: 0 }}>Kiến trúc sư tư vấn</h3>
        <button 
          className="ce-aa-change" 
          onClick={() => navigate('/kien-truc-su')}
        >
          Thay đổi
        </button>
      </div>
      
      <div className="ce-aa-profile">
        <div className="ce-aa-avatar">
          <img src={architect.avatar} alt={architect.name} />
        </div>
        <div className="ce-aa-info">
          <h4>{architect.name}</h4>
          <div className="ce-aa-rating">
            <Star size={12} fill="#F59E0B" color="#F59E0B" />
            <span className="ce-aa-score">{architect.rating}</span>
            <span className="ce-aa-reviews">({architect.reviewCount} đánh giá)</span>
          </div>
          <div className="ce-aa-desc">{architect.experienceYears} năm kinh nghiệm</div>
          <div className="ce-aa-desc">{architect.title}</div>
        </div>
      </div>

      <div className="ce-aa-actions">
        <button 
          className="ce-aa-btn-chat" 
          onClick={() => navigate('/dashboard/tin-nhan')}
        >
          <MessageCircle size={16} /> Chat với KTS
        </button>
        <button 
          className="ce-aa-btn-profile" 
          onClick={() => navigate(`/kien-truc-su/${architect.id}`)}
        >
          <FileText size={16} /> Xem hồ sơ
        </button>
      </div>
    </div>
  );
};

export default ArchitectAdvisor;
