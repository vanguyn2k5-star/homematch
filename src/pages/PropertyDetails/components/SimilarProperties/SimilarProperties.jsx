import React from 'react';
import { MapPin, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { properties as allProperties } from '../../../../data/mockProperties';
import { useAppContext } from '../../../../context/AppContext';
import './SimilarProperties.css';

const SimilarProperties = ({ property }) => {
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useAppContext();

  // Find similar properties (same category, excluding current)
  const similarProps = allProperties
    .filter(p => p.id !== property?.id && p.category === property?.category)
    .slice(0, 4);

  if (similarProps.length === 0) {
    return null; // Don't show section if no similar properties
  }

  return (
    <div className="pd-similar-section">
      <h3 className="pd-block-title" style={{ marginTop: '40px', marginBottom: '24px' }}>
        Nhà tương tự bạn có thể thích
      </h3>

      <div className="pd-similar-carousel-wrap">
        <button className="pd-carousel-btn left" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
          <ChevronLeft size={20} />
        </button>

        <div className="pd-similar-grid">
          {similarProps.map((prop) => {
            const favorited = isFavorite(prop.id);
            return (
              <div 
                key={prop.id} 
                className="pd-prop-card" 
                onClick={() => {
                  window.scrollTo(0,0);
                  navigate(`/chi-tiet-nha/${prop.id}`);
                }}
                style={{ cursor: 'pointer' }}
              >
                <div className="pd-prop-img-wrap">
                  <img src={prop.img} alt={prop.title} />
                  <div className="pd-prop-badge">⭐ 95% phù hợp</div>
                  <button 
                    className={`pd-prop-heart ${favorited ? 'active' : ''}`} 
                    onClick={(e) => { 
                      e.stopPropagation(); 
                      toggleFavorite(prop); 
                    }}
                    style={{ color: favorited ? '#ef4444' : '' }}
                  >
                    <Heart size={16} fill={favorited ? '#ef4444' : 'none'} />
                  </button>
                </div>
                <div className="pd-prop-info">
                  <h4 className="pd-prop-title" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{prop.title}</h4>
                  <div className="pd-prop-specs">{prop.area}m² • {prop.floors || 2} tầng</div>
                  <div className="pd-prop-footer">
                    <span className="pd-prop-price">{prop.price}</span>
                    <div className="pd-prop-loc">
                      <MapPin size={12} /> {prop.location.split(',')[0]}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button className="pd-carousel-btn right" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default SimilarProperties;
