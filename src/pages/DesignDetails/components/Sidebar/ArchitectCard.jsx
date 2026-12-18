import React from 'react';
import { Star, Briefcase, MapPin, BadgeCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useArchitects } from '../../../../context/ArchitectsContext';
import './ArchitectCard.css';

const ArchitectCard = ({ design }) => {
  const navigate = useNavigate();
  const context = useArchitects();
  const architects = context?.architects || [];

  // Tìm architect từ design.architectId hoặc design.architect hoặc fallback KTS đầu tiên
  const architect = (design?.architectId 
    ? architects.find(a => a.id === design.architectId || a.id === design.architectId.replace('architect-', 'arc_') || a.backendId === design.architectId) 
    : null)
    || (design?.architect?.name ? {
      id: 'arc_001',
      name: design.architect.name,
      avatar: design.architect.avatar || '/avatars/arch1.png',
      rating: 4.9,
      reviewsCount: 126,
      projectsCount: 120,
      location: 'TP. Hồ Chí Minh'
    } : architects[0]);

  // Fallback nếu hoàn toàn không có data
  if (!architect) {
    return null;
  }

  return (
    <div className="dd-v2-block dd-v2-architect-card">
      <h3 className="dd-v2-block-title">Kiến trúc sư thiết kế</h3>
      
      <div className="architect-info-row">
        <div className="architect-avatar">
          <img src={architect.avatar || architect.logo} alt={architect.name} />
        </div>
        
        <div className="architect-details">
          <h4 className="architect-name">{architect.name} <BadgeCheck size={16} color="#3B82F6" className="verified-badge" /></h4>
          
          <div className="architect-stat">
            <Star size={12} fill="#F59E0B" color="#F59E0B" />
            <span><strong style={{color: '#0F172A'}}>{architect.rating}</strong> ({architect.reviewsCount || architect.reviews || 0} đánh giá)</span>
          </div>
          
          <div className="architect-stat">
            <Briefcase size={12} color="#64748B" />
            <span>{architect.projectsCount || architect.completedProjects || 0} dự án đã thực hiện</span>
          </div>
          
          <div className="architect-stat">
            <MapPin size={12} color="#64748B" />
            <span>{typeof architect.location === 'object' ? `${architect.location?.district ? architect.location.district + ', ' : ''}${architect.location?.city || ''}` : (architect.location || 'TP. Hồ Chí Minh')}</span>
          </div>
        </div>
      </div>

      <button className="btn-view-architect" onClick={() => navigate(`/kien-truc-su/${architect.id}`)}>
        Xem hồ sơ kiến trúc sư
      </button>
    </div>
  );
};

export default ArchitectCard;
