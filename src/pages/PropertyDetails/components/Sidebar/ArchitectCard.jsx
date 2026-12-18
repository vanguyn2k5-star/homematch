import React from 'react';
import { MessageSquare, Star, Briefcase, Clock, ShieldCheck, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useArchitects } from '../../../../context/ArchitectsContext';
import './ArchitectCard.css';

const ArchitectCard = ({ property }) => {
  const navigate = useNavigate();
  const { architects } = useArchitects();
  const archId = property?.architectId || 'architect-001';
  const architect = architects.find(a => a.id === archId);

  if (!architect) return null;
  return (
    <div className="pd-block">
      <h3 className="pd-block-title">
        Kiến trúc sư thiết kế
        <span className="pd-link-action" onClick={() => navigate(`/kien-truc-su/${archId}`)}>Xem chi tiết</span>
      </h3>

      <div className="pd-arch-profile">
        <img src={architect.avatar} alt={architect.name} className="pd-arch-avatar" style={{ objectFit: 'cover' }} />
        <div className="pd-arch-info">
          <h4 className="pd-arch-name">{architect.name}</h4>
          <div className="pd-arch-rating">
            <Star size={14} color="#F59E0B" fill="#F59E0B" />
            <span className="pd-arch-score">{architect.rating}</span>
            <span className="pd-arch-reviews">({architect.reviewCount} đánh giá)</span>
          </div>
          <div className="pd-arch-exp">{architect.experienceYears} năm kinh nghiệm</div>
          <div className="pd-arch-company">{architect.title}</div>
        </div>
      </div>

      <button className="pd-btn-chat" onClick={() => navigate('/dashboard/tin-nhan')}>
        <MessageSquare size={16} /> Chat với kiến trúc sư
      </button>

      <div className="pd-arch-stats">
        <div className="pd-arch-stat-row">
          <div className="pd-arch-stat-label">
            <Briefcase size={14} /> Dự án đã thực hiện
          </div>
          <div className="pd-arch-stat-val">{architect.projectsCount}+</div>
        </div>
        <div className="pd-arch-stat-row">
          <div className="pd-arch-stat-label">
            <Heart size={14} /> Tỷ lệ hài lòng
          </div>
          <div className="pd-arch-stat-val">98%</div>
        </div>
        <div className="pd-arch-stat-row">
          <div className="pd-arch-stat-label">
            <Clock size={14} /> Thời gian phản hồi
          </div>
          <div className="pd-arch-stat-val">30 phút</div>
        </div>
        <div className="pd-arch-stat-row">
          <div className="pd-arch-stat-label">
            <ShieldCheck size={14} /> Bảo hành thiết kế
          </div>
          <div className="pd-arch-stat-val">12 tháng</div>
        </div>
      </div>

      <div className="pd-arch-footer-link" onClick={() => navigate(`/kien-truc-su/${archId}`)}>
        Xem chi tiết dự án của KTS
      </div>
    </div>
  );
};

export default ArchitectCard;
