import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ArchitectPreview.css';

const ArchitectPreview = ({ architect }) => {
  const navigate = useNavigate();

  if (!architect) {
    return (
      <div className="dc-sidebar-block">
        <h3 className="dc-sb-title">Kiến trúc sư dự kiến tư vấn</h3>
        <p style={{ color: '#64748B', fontSize: '14px', marginBottom: '16px' }}>Hệ thống sẽ gợi ý kiến trúc sư phù hợp nhất sau khi bạn hoàn tất yêu cầu.</p>
      </div>
    );
  }

  return (
    <div className="dc-sidebar-block">
      <h3 className="dc-sb-title">Kiến trúc sư dự kiến tư vấn</h3>
      
      <div className="dc-ap-profile">
        <div className="dc-ap-avatar">
          <img src={architect.avatar} alt={architect.name} />
        </div>
        <div className="dc-ap-info">
          <h4>{architect.name}</h4>
          
          <div className="dc-ap-rating">
            <div className="dc-ap-stars">
              {[...Array(5)].map((_, i) => (
                <svg key={i} viewBox="0 0 24 24" width="12" height="12" fill={i < Math.round(architect.rating) ? "#F97316" : "#E2E8F0"}>
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
              ))}
            </div>
            {architect.verified && (
              <span className="dc-ap-badge">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="#F97316"><path d="M22.7 13.5l-2.4-2.8 1.1-3.6-3.6-.5-2.2-2.9-3.6 1.6-3.6-1.6-2.2 2.9-3.6.5 1.1 3.6-2.4 2.8 2.4 2.8-1.1 3.6 3.6.5 2.2 2.9 3.6-1.6 3.6 1.6 2.2-2.9 3.6-.5-1.1-3.6zM9.8 17.2l-4.2-4.2 1.4-1.4 2.8 2.8 6.4-6.4 1.4 1.4-7.8 7.8z" fill="#FFF"/><path d="M22.7 13.5l-2.4-2.8 1.1-3.6-3.6-.5-2.2-2.9-3.6 1.6-3.6-1.6-2.2 2.9-3.6.5 1.1 3.6-2.4 2.8 2.4 2.8-1.1 3.6 3.6.5 2.2 2.9 3.6-1.6 3.6 1.6 2.2-2.9 3.6-.5-1.1-3.6zm-12.9 3.7l-4.2-4.2 1.4-1.4 2.8 2.8 6.4-6.4 1.4 1.4-7.8 7.8z"/></svg>
              </span>
            )}
            <span>({architect.reviewCount} đánh giá)</span>
          </div>
          
          <div className="dc-ap-desc">{architect.experienceYears} năm kinh nghiệm</div>
          <div className="dc-ap-desc studio-name">{architect.title}</div>
        </div>
      </div>

      <button 
        className="dc-ap-btn" 
        onClick={(e) => { 
          e.preventDefault(); 
          const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
          navigate(`/kien-truc-su/${architect.id}`);
        }}
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg> Xem hồ sơ kiến trúc sư
      </button>
    </div>
  );
};

export default ArchitectPreview;
