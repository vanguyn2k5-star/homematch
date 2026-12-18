import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';
import { useArchitects } from '../../../context/ArchitectsContext';

const ArchitectSuggestionWidget = ({ architects = [] }) => {
  const navigate = useNavigate();

  const { architects: allArchitects } = useArchitects();
  const displayArchitects = architects.length > 0 ? architects : allArchitects.slice(0, 3);

  return (
    <div className="architect-widget">
      <div className="cost-widget-header">
        <h4 className="cost-widget-title">Kiến trúc sư phù hợp</h4>
        <a
          href="/kien-truc-su"
          className="sidebar-view-all"
          style={{ display: 'flex', alignItems: 'center', gap: 4, textDecoration: 'none' }}
          onClick={(e) => { e.preventDefault(); navigate('/kien-truc-su'); }}
        >
          Xem tất cả <ArrowRight size={12} />
        </a>
      </div>

      {displayArchitects.slice(0, 3).map((arch, index) => (
        <div
          key={arch.id || index}
          className="architect-item"
          style={{ cursor: 'pointer' }}
          onClick={() => navigate(`/kien-truc-su/${arch.id}`)}
        >
          <div className="architect-avatar">
            <img src={arch.avatar || arch.logoUrl} alt={arch.name} />
          </div>
          <div className="architect-info">
            <h5 className="architect-name">{arch.name}</h5>
            <div className="architect-rating">
              <Star size={12} fill="#F59E0B" color="#F59E0B" />
              {arch.rating} <span style={{ color: '#94A3B8', fontWeight: 400 }}>({arch.projects || arch.reviews} dự án)</span>
            </div>
            <p className="architect-specialty">{arch.specialty || (arch.tags && `Chuyên: ${arch.tags.join(', ')}`)}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ArchitectSuggestionWidget;
