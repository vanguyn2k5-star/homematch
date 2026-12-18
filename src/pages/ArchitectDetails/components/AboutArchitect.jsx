import React from 'react';
import { Clock, FolderCheck, Heart, ArrowRight } from 'lucide-react';
import './AboutArchitect.css';

const AboutArchitect = ({ architect }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  
  if (!architect) return null;

  return (
    <div className="ad-card">
      <h3 className="ad-card-title">Giới thiệu về tôi</h3>
      <p className="about-text" style={{ 
        display: isExpanded ? 'block' : '-webkit-box', 
        WebkitLineClamp: isExpanded ? 'unset' : 3, 
        WebkitBoxOrient: 'vertical', 
        overflow: 'hidden' 
      }}>
        {architect.bio}
      </p>
      {architect.bio.length > 150 && (
        <button 
          className="read-more-btn" 
          onClick={(e) => { 
            e.preventDefault(); 
            const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); 
            setIsExpanded(!isExpanded);
          }}
        >
          {isExpanded ? 'Thu gọn' : 'Xem thêm'} <ArrowRight size={14} style={{ transform: isExpanded ? 'rotate(-90deg)' : 'none', transition: 'transform 0.2s' }} />
        </button>
      )}

      {architect.specialties && architect.specialties.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#0F172A', marginBottom: '12px' }}>Chuyên môn</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {architect.specialties.map(spec => (
              <span key={spec} style={{ padding: '6px 12px', background: '#F1F5F9', borderRadius: '100px', fontSize: '13px', color: '#475569', fontWeight: '500' }}>
                {spec}
              </span>
            ))}
          </div>
        </div>
      )}
      
      <div className="about-stats-grid">
        <div className="about-stat-item">
          <div className="about-stat-icon-wrap">
            <Clock size={20} />
          </div>
          <div className="about-stat-info">
            <h4 className="about-stat-val">{architect.experienceYears}+</h4>
            <p className="about-stat-label">Năm kinh nghiệm</p>
          </div>
        </div>
        
        <div className="about-stat-item">
          <div className="about-stat-icon-wrap">
            <FolderCheck size={20} />
          </div>
          <div className="about-stat-info">
            <h4 className="about-stat-val">{architect.projectsCount}+</h4>
            <p className="about-stat-label">Dự án đã thực hiện</p>
          </div>
        </div>
        
        <div className="about-stat-item">
          <div className="about-stat-icon-wrap">
            <Heart size={20} />
          </div>
          <div className="about-stat-info">
            <h4 className="about-stat-val">100%</h4>
            <p className="about-stat-label">Khách hàng hài lòng</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutArchitect;
