import React from 'react';
import { Star, CheckCircle2, Heart, Share2 } from 'lucide-react';
import './ArchitectHero.css';
import { useArchitects } from '../../../context/ArchitectsContext';

const ArchitectHero = ({ architect }) => {
  const { favorites, toggleFavorite } = useArchitects();
  if (!architect) return null;

  const isFav = favorites.includes(architect.id);

  return (
    <div className="architect-hero">
      <div className="ah-bg-image">
        <img src={architect.coverImage} alt="Background" />
        <div className="ah-bg-overlay"></div>
      </div>
      
      <div className="ah-content">
        <div className="ah-left">
          <div className="ah-avatar-wrap">
            <img src={architect.avatar} alt={architect.name} className="ah-avatar" />
            {architect.verified && (
              <div className="ah-verified-badge"><CheckCircle2 size={16} fill="#3B82F6" color="#FFFFFF" /></div>
            )}
          </div>
          
          <div className="ah-info">
            <h1 className="ah-name">
              {architect.name}
              {architect.verified && <CheckCircle2 size={20} fill="#3B82F6" color="#FFFFFF" className="ah-name-verified" />}
            </h1>
            <p className="ah-title">{architect.title}</p>
            
            <div className="ah-stats">
              <div className="ah-rating">
                <div className="ah-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < Math.round(architect.rating) ? "#FDE047" : "transparent"} color={i < Math.round(architect.rating) ? "#FDE047" : "#FFFFFF"} />
                  ))}
                </div>
                <span className="ah-score">{architect.rating}</span>
                <span className="ah-reviews">({architect.reviewCount} đánh giá)</span>
              </div>
              <span className="ah-divider">|</span>
              <span className="ah-projects-done">Đã thực hiện {architect.projectsCount}+ dự án</span>
            </div>
            
            <div className="ah-tags">
              {architect.availability === 'Available' ? (
                <span className="ah-tag" style={{ background: '#dcfce7', color: '#166534', borderColor: '#bbf7d0' }}>● Đang nhận dự án</span>
              ) : architect.availability === 'Busy' ? (
                <span className="ah-tag" style={{ background: '#fee2e2', color: '#991b1b', borderColor: '#fecaca' }}>● Lịch bận</span>
              ) : null}
              {architect.styles.map(style => (
                <span key={style} className="ah-tag" style={{ textTransform: 'capitalize' }}>{style}</span>
              ))}
            </div>
          </div>
        </div>
        
        <div className="ah-right">
          <div className="ah-actions">
            <button 
              className={`ah-action-btn ${isFav ? 'primary' : ''}`} 
              onClick={(e) => { 
                e.preventDefault(); 
                const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
                toggleFavorite(architect.id);
              }}
            >
              <Heart size={16} fill={isFav ? "#FFFFFF" : "none"} /> {isFav ? 'Đã theo dõi' : 'Theo dõi'}
            </button>
            <button 
              className="ah-action-btn" 
              onClick={(e) => { 
                e.preventDefault(); 
                const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); 
                if (navigator.share) {
                  navigator.share({
                    title: `${architect.name} - Hồ sơ kiến trúc sư`,
                    url: window.location.href
                  }).catch(console.error);
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Đã copy đường dẫn vào clipboard!');
                }
              }}
            >
              <Share2 size={16} /> Chia sẻ
            </button>
          </div>
          <div className="ah-quote">
            <p className="ah-quote-text">"Kiến trúc không chỉ là xây dựng<br/>mà là tạo nên giá trị sống."</p>
            <p className="ah-quote-author">{architect.name}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArchitectHero;
